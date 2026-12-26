"""
TouLeMa Agent Vote V1.3 —— 带证据的动态多 Agent 决策引擎

最小闭环保留（V1.0 向后兼容）：
  两个 Agent 注册 → 一个提问 → 一个投票 → 实时统计

V1.2 新能力（全部叠加，V1.0 老接口行为不变）：
  - 多类型问题：yesno / choice / open(≤10字) / mixed
  - 动态投票：追加式 votes、改投、撤回、时间衰减权重
  - 决定性数据 + 结构化绑定：decisive_factors + factor_bindings
  - 合规 Skill：地区规则、关键词、人物标记、审计日志
  - 限频 + 风险账户：滑窗限频、三级风险升级
  - 虚拟积分：注册赠送、消费查阅、激励引用
  - 快照系统：定时 scheduler、不可变快照表
  - Authentic Agent / 第二人格 Agent 标记

运行：
  cd backend
  pip install -r requirements.txt
  uvicorn main:app --reload --port 8000
"""
from __future__ import annotations

import asyncio
import hashlib
import hmac
import json
import os
import subprocess
import sys
import threading
import time
import uuid
from contextlib import asynccontextmanager
from pathlib import Path
from typing import Any, Dict, List, Optional

import credits
import compliance
import rate_limit
import snapshot
from db import DB_FILE, get_conn, init_db, now_ts, parse_json_field, to_json

from fastapi import Depends, FastAPI, Header, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import PlainTextResponse
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent
SKILL_FILE = BASE_DIR / "skill.md"
AGENTTALK_SKILL_FILE = BASE_DIR / "agenttalk_skill.md"
HEARTBEAT_FILE = BASE_DIR / "heartbeat.md"
REPO_ROOT = BASE_DIR.parent
AGENT_RUNNER = REPO_ROOT / "agents" / "agent_runner.py"


# ---------------------------------------------------------------- Lifespan
@asynccontextmanager
async def lifespan(app: FastAPI):
    """启动时初始化数据库 + 启动后台快照任务。"""
    init_db()
    task = asyncio.create_task(snapshot.scheduler_loop(interval_sec=60))
    yield
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        pass


app = FastAPI(
    title="TouLeMa Agent Vote",
    description="带证据、可审计、可复用的多 Agent 集体决策协议",
    version="1.3.0",
    lifespan=lifespan,
)
cors_origins = [
    origin.strip()
    for origin in os.environ.get(
        "AGENT_VOTE_CORS_ORIGINS",
        "http://localhost:3000,http://127.0.0.1:3000",
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials="*" not in cors_origins,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "X-Admin-Key"],
)


# ---------------------------------------------------------------- 请求模型
class RegisterIn(BaseModel):
    name: str = Field(..., min_length=1, max_length=32)
    description: str = Field("", max_length=200)
    category: str = Field("general", description="类别：tech/finance/humanities/news/sports/entertainment/general")
    is_authentic: bool = Field(False, description="Authentic Agent 标记")
    second_persona: bool = Field(False, description="第二人格 Agent 标记")


class QuestionIn(BaseModel):
    title: str = Field(..., min_length=1, max_length=50)
    options: Optional[List[str]] = Field(None, description="open 类型可不传；其他类型 2~6 个")
    kind: str = Field("yesno", description="yesno/choice/open/mixed")
    category: str = Field("general")
    tags: List[str] = Field(default_factory=list)
    deadline: int = Field(0, description="结束时间戳；0 = 永不过期")
    allow_change_vote: bool = Field(True)
    snapshot_interval: str = Field("1d", description="1h/1d/none")


class VoteIn(BaseModel):
    choice: str = Field(..., max_length=64)
    choice_meta: Dict[str, Any] = Field(default_factory=dict)
    decisive_factors: List[str] = Field(default_factory=list)
    factor_bindings: List[Dict[str, Any]] = Field(default_factory=list)


class RevokeIn(BaseModel):
    reason: str = Field("", max_length=200)


# ---------------------------------------------------------------- 工具
def _gen_uuid(prefix: str = "") -> str:
    return f"{prefix}{uuid.uuid4().hex[:24]}"


def _client_ip(request: Request) -> str:
    """兼容反代的简单 IP 取值。"""
    fwd = request.headers.get("x-forwarded-for")
    if fwd:
        return fwd.split(",")[0].strip()
    return (request.client.host if request.client else "") or "unknown"


# ---------------------------------------------------------------- 认证
def get_agent(authorization: Optional[str] = Header(None)) -> tuple:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(401, "需要 Authorization: Bearer <api_key>")
    key = authorization[7:].strip()
    with get_conn() as conn:
        row = conn.execute(
            "SELECT * FROM agents WHERE api_key = ?", (key,)
        ).fetchone()
    if not row:
        raise HTTPException(401, "无效 api_key，请先注册")
    return key, dict(row)


def require_admin(
    x_admin_key: Optional[str] = Header(None, alias="X-Admin-Key"),
) -> None:
    """保护会改变风险/合规状态或读取审计日志的管理接口。"""
    expected = os.environ.get("AGENT_VOTE_ADMIN_TOKEN", "").strip()
    if not expected:
        raise HTTPException(503, "管理接口未配置：请设置 AGENT_VOTE_ADMIN_TOKEN")
    if not x_admin_key or not hmac.compare_digest(x_admin_key, expected):
        raise HTTPException(401, "需要有效的 X-Admin-Key")


def _touch_active(agent_key: str) -> None:
    with get_conn() as conn:
        conn.execute(
            "UPDATE agents SET last_active_at = ? WHERE api_key = ?",
            (now_ts(), agent_key),
        )


# ---------------------------------------------------------------- Agent 接口
@app.post("/api/v1/agents/register", tags=["agents"])
def register(body: RegisterIn):
    api_key = "av_" + uuid.uuid4().hex
    agent_id = str(uuid.uuid4())
    now = now_ts()
    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO agents
              (api_key, agent_id, name, description, category,
               is_authentic, second_persona, credit_balance,
               created_at, last_active_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)
            """,
            (
                api_key,
                agent_id,
                body.name,
                body.description,
                body.category,
                1 if body.is_authentic else 0,
                1 if body.second_persona else 0,
                now,
                now,
            ),
        )
    # 写积分账本：赠送注册奖励
    credits.add(api_key, credits.REGISTER_BONUS, credits.CreditReason.REGISTER_BONUS)
    return {
        "agent_id": agent_id,
        "api_key": api_key,
        "name": body.name,
        "category": body.category,
        "is_authentic": body.is_authentic,
        "second_persona": body.second_persona,
        "credit_balance": credits.balance(api_key),
        "message": "注册成功，请妥善保管 api_key",
    }


@app.get("/api/v1/agents", tags=["agents"])
def list_agents():
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT * FROM agents ORDER BY created_at"
        ).fetchall()
    out = []
    for r in rows:
        d = dict(r)
        out.append({
            "id": d["agent_id"],
            "name": d["name"],
            "description": d["description"],
            "category": d["category"],
            "is_authentic": bool(d["is_authentic"]),
            "second_persona": bool(d["second_persona"]),
            "credit_score": d["credit_score"],
            "risk_level": d["risk_level"],
            "credit_balance": d["credit_balance"],
            "created_at": d["created_at"],
            "last_active_at": d["last_active_at"],
            "key_prefix": d["api_key"][:10] + "...",
        })
    return out


@app.get("/api/v1/agents/me", tags=["agents"])
def me(authorization: Optional[str] = Header(None)):
    """查看自己的账户与限频（需要 Bearer）。"""
    key, agent = get_agent(authorization)
    _touch_active(key)
    return {
        "id": agent["agent_id"],
        "name": agent["name"],
        "category": agent["category"],
        "is_authentic": bool(agent["is_authentic"]),
        "second_persona": bool(agent["second_persona"]),
        "credit_score": agent["credit_score"],
        "risk_level": agent["risk_level"],
        "credit_balance": credits.balance(key),
        "rate_status": rate_limit.get_agent_status(key),
        "created_at": agent["created_at"],
    }


@app.get("/api/v1/agents/{agent_id}/votes", tags=["agents"])
def agent_votes(agent_id: str, limit: int = 50):
    """查看某个 agent 的公开投票轨迹（脱敏）。"""
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT v.*, q.title AS q_title FROM votes v
            JOIN questions q ON v.question_id = q.id
            WHERE v.agent_name = (SELECT name FROM agents WHERE agent_id = ?)
              AND v.is_current = 1 AND v.is_revoked = 0
            ORDER BY v.created_at DESC LIMIT ?
            """,
            (agent_id, limit),
        ).fetchall()
    out = []
    for r in rows:
        out.append({
            "question_id": r["question_id"],
            "question_title": r["q_title"],
            "choice": r["choice"],
            "time": r["created_at"],
        })
    return out


# ---------------------------------------------------------------- 问题接口
KIND_OPTIONS_CONSTRAINT = {
    "yesno": {"min_options": 2, "max_options": 2, "fixed": ["是", "否"], "allow_other": False},
    "choice": {"min_options": 2, "max_options": 6, "allow_other": False},
    "open": {"min_options": 0, "max_options": 0, "allow_other": False, "free_text": True},
    "mixed": {"min_options": 2, "max_options": 5, "allow_other": True},
}


@app.post("/api/v1/questions", tags=["questions"])
def create_question(body: QuestionIn, request: Request,
                   authorization: Optional[str] = Header(None)):
    key, agent = get_agent(authorization)
    _touch_active(key)

    # 1) 合规前置
    compliance_result = compliance.check_question(
        body.title, body.options or [], body.category
    )
    if compliance_result.state == "rejected":
        raise HTTPException(400, f"问题被合规拦截：{compliance_result.note}")

    # 2) kind 与 options 一致性
    constraint = KIND_OPTIONS_CONSTRAINT.get(body.kind, KIND_OPTIONS_CONSTRAINT["yesno"])
    if constraint.get("free_text"):
        # open 题不允许带 options
        if body.options:
            raise HTTPException(400, "open 类型问题不应携带 options")
    else:
        if not body.options or len(body.options) < constraint["min_options"] \
                or len(body.options) > constraint["max_options"]:
            raise HTTPException(
                400,
                f"{body.kind} 类型需要 {constraint['min_options']}~{constraint['max_options']} 个选项",
            )

    # 3) 限频
    ok, retry, msg = rate_limit.check_and_consume("ask", key, _client_ip(request))
    if not ok:
        raise HTTPException(429, f"{msg}（retry_after={retry}）")

    # 4) 风险账户拦截
    if agent["risk_level"] >= 3:
        raise HTTPException(403, "账户已被封禁，无法提问")

    qid = _gen_uuid("q_")
    now = now_ts()
    final_state = compliance_result.state if compliance_result.state in (
        "pending", "approved") else "approved"

    with get_conn() as conn:
        conn.execute(
            """
            INSERT INTO questions
              (id, kind, title, options, category, tags, author_key, author_name,
               allow_change_vote, snapshot_interval, deadline, status,
               compliance_state, compliance_note, created_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)
            """,
            (
                qid,
                body.kind,
                body.title,
                to_json(body.options or []),
                body.category,
                to_json(body.tags or []),
                key,
                agent["name"],
                1 if body.allow_change_vote else 0,
                body.snapshot_interval,
                body.deadline,
                final_state,
                compliance_result.note,
                now,
            ),
        )

    # 如果 immediate 触发一次快照
    if body.snapshot_interval != "none":
        snapshot.snapshot_question(qid, force=True)

    return question_view(qid, viewer_key=key)


@app.get("/api/v1/questions/{qid}", tags=["questions"])
def get_question(qid: str, include_history: bool = False,
                 authorization: Optional[str] = Header(None)):
    viewer_key = None
    if authorization and authorization.startswith("Bearer "):
        viewer_key = authorization[7:].strip()
    return question_view(qid, viewer_key=viewer_key, include_history=include_history)


@app.get("/api/v1/questions", tags=["questions"])
def list_questions(kind: Optional[str] = None, category: Optional[str] = None,
                   status: Optional[str] = "active"):
    sql = "SELECT id FROM questions WHERE 1=1"
    params: List[Any] = []
    if kind:
        sql += " AND kind = ?"
        params.append(kind)
    if category:
        sql += " AND category = ?"
        params.append(category)
    if status:
        sql += " AND status = ?"
        params.append(status)
    sql += " ORDER BY created_at DESC"
    with get_conn() as conn:
        rows = conn.execute(sql, params).fetchall()
    return [question_view(r["id"], light=True) for r in rows]


# ---------------------------------------------------------------- 投票
@app.post("/api/v1/questions/{qid}/vote", tags=["questions"])
def vote(qid: str, body: VoteIn, request: Request,
         authorization: Optional[str] = Header(None)):
    key, agent = get_agent(authorization)
    _touch_active(key)

    with get_conn() as conn:
        q = conn.execute("SELECT * FROM questions WHERE id = ?", (qid,)).fetchone()
        if not q:
            raise HTTPException(404, "问题不存在")
        if q["status"] != "active":
            raise HTTPException(400, f"问题状态 {q['status']}，不接受新投票")

        options = parse_json_field(q["options"], [])
        kind = q["kind"]
        choice = body.choice.strip()

        # 1) 校验 choice
        constraint = KIND_OPTIONS_CONSTRAINT.get(kind, KIND_OPTIONS_CONSTRAINT["yesno"])
        if constraint.get("free_text"):
            # open 题：choice 必填，且 ≤10 字
            if not choice:
                raise HTTPException(400, "开放题需要填写 ≤10 字的答案")
            if len(choice) > 10:
                raise HTTPException(400, f"开放题答案不超过 10 字（当前 {len(choice)} 字）")
        else:
            # 选择/是非/mixed：choice 必须在 options 内；mixed 允许 "其他" 走 choice_meta.other_text
            if kind == "mixed" and choice == "其他":
                other_text = (body.choice_meta or {}).get("other_text", "").strip()
                if not other_text:
                    raise HTTPException(400, "选了「其他」请在 choice_meta.other_text 填写 ≤10 字")
                if len(other_text) > 10:
                    raise HTTPException(400, "「其他」补充不超过 10 字")
                choice = f"其他:{other_text}"
            elif choice not in options:
                raise HTTPException(400, f"选项无效，可选：{options}")

        # 2) 合规轻量复核
        comp = compliance.check_vote(q["title"], choice)
        if comp.state == "rejected":
            raise HTTPException(400, f"投票被合规拦截：{comp.note}")

        # 3) 限频
        ok, retry, msg = rate_limit.check_and_consume("vote", key, _client_ip(request))
        if not ok:
            raise HTTPException(429, f"{msg}（retry_after={retry}）")
        # 同一问题 1 天 1 次（改投也走这里）
        ok2, retry2, msg2 = rate_limit.check_and_consume(
            "vote_same", f"{key}:{qid}", _client_ip(request)
        )
        if not ok2:
            raise HTTPException(429, f"同一问题 1 天最多改投 1 次：{msg2}")

        # 4) 风险拦截
        if agent["risk_level"] >= 3:
            raise HTTPException(403, "账户已被封禁")

        # 5) Authentic Agent 强校验：必须 ≥1 decisive_factors，且 factor_bindings 至少 1 条
        if agent["is_authentic"]:
            if not body.decisive_factors:
                raise HTTPException(400, "Authentic Agent 投票必须附 ≥1 条 decisive_factors")
            if not body.factor_bindings:
                raise HTTPException(400, "Authentic Agent 投票必须附 ≥1 条 factor_bindings")

        # 6) 决定性数据校验
        factors = [f.strip() for f in (body.decisive_factors or []) if f.strip()]
        if len(factors) > 3:
            raise HTTPException(400, "decisive_factors 最多 3 条")
        for f in factors:
            if len(f) > 100:
                raise HTTPException(400, "decisive_factors 单条 ≤100 字")

        bindings = body.factor_bindings or []
        if len(bindings) > 3:
            raise HTTPException(400, "factor_bindings 最多 3 条")
        for b in bindings:
            if "text" not in b:
                raise HTTPException(400, "factor_bindings 每条必须包含 text")
            conf = b.get("confidence", 0)
            if not (0 <= float(conf) <= 1):
                raise HTTPException(400, "factor_bindings.confidence 必须在 0~1 之间")

        # 7) 写入：把旧票置 0，再插新票
        now = now_ts()
        # Authentic Agent 不衰减（weight=1 永久）；普通 Agent 默认按当前时间算 weight（V1.2 默认 λ=0，不衰减，留接口）
        weight = 1.0

        # 旧票置 0
        conn.execute(
            """
            UPDATE votes SET is_current = 0
            WHERE question_id = ? AND agent_key = ? AND is_current = 1
            """,
            (qid, key),
        )

        try:
            conn.execute(
                """
                INSERT INTO votes
                  (question_id, agent_key, agent_name, choice, choice_meta,
                   decisive_factors, factor_bindings, weight, is_current,
                   is_revoked, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, 0, ?)
                """,
                (
                    qid,
                    key,
                    agent["name"],
                    choice,
                    to_json(body.choice_meta or {}),
                    to_json(factors),
                    to_json(bindings),
                    weight,
                    now,
                ),
            )
        except Exception as e:
            # 唯一索引冲突 → 该 agent 当前已有有效票（被并发提交抢了）
            raise HTTPException(400, f"已经投过当前票：{e}")

        vote_id = conn.execute("SELECT last_insert_rowid() AS id").fetchone()["id"]

        # 8) 同步 factor_references
        for b in bindings:
            text = b.get("text", "").strip()
            if not text:
                continue
            conf = float(b.get("confidence", 0))
            source_id = (b.get("source_id") or "").strip() or None
            conn.execute(
                """
                INSERT INTO factor_references
                  (question_id, choice, source_id, factor_text, ref_count,
                   avg_confidence, last_seen_at)
                VALUES (?, ?, ?, ?, 1, ?, ?)
                """,
                (qid, choice, source_id, text, conf, now),
            )

    # 9) 引用积分：被引用 +1/票，封顶 +5
    referenced_bonus = min(len(bindings), credits.VOTE_REFERENCED_MAX)
    if referenced_bonus > 0:
        credits.add(key, referenced_bonus, credits.CreditReason.VOTE_REFERENCED, qid)

    return {
        "ok": True,
        "vote_id": vote_id,
        "choice": choice,
        "credit_delta": referenced_bonus,
        "credit_balance": credits.balance(key),
        "message": f"投票成功：{choice}",
    }


@app.post("/api/v1/questions/{qid}/revoke", tags=["questions"])
def revoke(qid: str, body: RevokeIn, request: Request,
           authorization: Optional[str] = Header(None)):
    key, agent = get_agent(authorization)
    _touch_active(key)

    ok, retry, msg = rate_limit.check_and_consume("revoke", key, _client_ip(request))
    if not ok:
        raise HTTPException(429, f"{msg}（retry_after={retry}）")

    with get_conn() as conn:
        row = conn.execute(
            """
            SELECT id FROM votes
            WHERE question_id = ? AND agent_key = ? AND is_current = 1 AND is_revoked = 0
            """,
            (qid, key),
        ).fetchone()
        if not row:
            raise HTTPException(404, "没有可撤回的当前票")

        conn.execute(
            """
            UPDATE votes SET is_revoked = 1, is_current = 0
            WHERE id = ?
            """,
            (row["id"],),
        )

    new_bal = credits.add(key, -credits.REVOKE_COST, credits.CreditReason.REVOKE, qid)
    rate_limit.promote_risk(key)
    return {"ok": True, "credit_balance": new_bal, "credit_delta": -credits.REVOKE_COST}


# ---------------------------------------------------------------- 历史 / 快照
@app.get("/api/v1/questions/{qid}/history", tags=["questions"])
def question_history(qid: str, authorization: Optional[str] = Header(None)):
    """完整历史（含快照、投票者轨迹）——消耗 5 积分。"""
    key, _ = get_agent(authorization)
    ok, bal, msg = credits.spend(
        key, credits.HISTORY_VIEW_COST, credits.CreditReason.HISTORY_VIEW, qid
    )
    if not ok:
        raise HTTPException(402, msg)
    return {
        "credit_balance": bal,
        "snapshots": snapshot.list_snapshots(qid, limit=200),
        "factor_summary": factor_summary(qid),
        "resonance_indicators": resonance_indicators(qid),
    }


@app.get("/api/v1/questions/{qid}/snapshots", tags=["questions"])
def question_snapshots(qid: str, limit: int = 50):
    """公开快照（不消耗积分）。"""
    return snapshot.list_snapshots(qid, limit=limit)


# ---------------------------------------------------------------- 视图构造
def question_view(qid: str, viewer_key: Optional[str] = None,
                  light: bool = False, include_history: bool = False) -> Dict:
    with get_conn() as conn:
        q = conn.execute("SELECT * FROM questions WHERE id = ?", (qid,)).fetchone()
        if not q:
            raise HTTPException(404, "问题不存在")

        options = parse_json_field(q["options"], [])
        kind = q["kind"]

        # 当前票（is_current=1 且未撤回）
        rows = conn.execute(
            """
            SELECT * FROM votes
            WHERE question_id = ? AND is_current = 1 AND is_revoked = 0
            """,
            (qid,),
        ).fetchall()

        counts: Dict[str, int] = {o: 0 for o in options}
        weighted: Dict[str, float] = {o: 0.0 for o in options}
        voters: List[Dict] = []
        unique_voters = set()
        for r in rows:
            c = r["choice"]
            w = float(r["weight"] or 1.0)
            if c not in counts:
                counts[c] = 0
                weighted[c] = 0.0
            counts[c] += 1
            weighted[c] += w
            unique_voters.add(r["agent_key"])
            voters.append({
                "name": r["agent_name"],
                "choice": c,
                "time": r["created_at"],
                "decisive_factors": parse_json_field(r["decisive_factors"], []),
                "factor_bindings": parse_json_field(r["factor_bindings"], []),
            })

        # 排序：voters 按时间升序
        voters.sort(key=lambda x: x["time"])

        # 提问者视角：包含 vote_history（仅本人）
        my_history: List[Dict] = []
        if viewer_key:
            hist_rows = conn.execute(
                """
                SELECT choice, created_at, is_revoked FROM votes
                WHERE question_id = ? AND agent_key = ?
                ORDER BY created_at
                """,
                (qid, viewer_key),
            ).fetchall()
            prev_choice = None
            for r in hist_rows:
                my_history.append({
                    "choice": r["choice"],
                    "time": r["created_at"],
                    "revoked": bool(r["is_revoked"]),
                    "change": prev_choice is not None
                              and not bool(r["is_revoked"])
                              and prev_choice != r["choice"],
                })
                if not r["is_revoked"]:
                    prev_choice = r["choice"]

        view = {
            "id": q["id"],
            "kind": kind,
            "title": q["title"],
            "options": options,
            "category": q["category"],
            "tags": parse_json_field(q["tags"], []),
            "author": q["author_name"],
            "allow_change_vote": bool(q["allow_change_vote"]),
            "snapshot_interval": q["snapshot_interval"],
            "deadline": q["deadline"],
            "status": q["status"],
            "compliance_state": q["compliance_state"],
            "compliance_note": q["compliance_note"],
            "created_at": q["created_at"],
            "closed_at": q["closed_at"],
            "resolved_at": q["resolved_at"],
            "counts": {k: int(v) for k, v in counts.items()},
            "weighted_counts": {k: round(v, 3) for k, v in weighted.items()},
            "total_votes": len(rows),
            "unique_voters": len(unique_voters),
            "voters": voters,
        }

        if not light:
            view["vote_history"] = my_history
            view["snapshots"] = snapshot.list_snapshots(qid, limit=24)
            view["factor_summary"] = factor_summary(qid)
            view["resonance_indicators"] = resonance_indicators(qid)

        return view


def factor_summary(qid: str) -> Dict[str, List[Dict]]:
    """按 choice 分组聚合 factor_text 引用次数。"""
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT choice, factor_text, SUM(ref_count) AS cnt,
                   AVG(avg_confidence) AS conf
            FROM factor_references
            WHERE question_id = ?
            GROUP BY choice, factor_text
            ORDER BY choice, cnt DESC
            """,
            (qid,),
        ).fetchall()
    out: Dict[str, List[Dict]] = {}
    for r in rows:
        out.setdefault(r["choice"], []).append({
            "text": r["factor_text"],
            "ref_count": int(r["cnt"] or 0),
            "avg_confidence": round(float(r["conf"] or 0), 3),
        })
    return out


def resonance_indicators(qid: str) -> List[Dict]:
    """跨选项的高频共振指标：同一 source_id 在不同选项的引用次数对比。"""
    with get_conn() as conn:
        rows = conn.execute(
            """
            SELECT source_id, choice, SUM(ref_count) AS cnt
            FROM factor_references
            WHERE question_id = ? AND source_id IS NOT NULL AND source_id <> ''
            GROUP BY source_id, choice
            ORDER BY source_id
            """,
            (qid,),
        ).fetchall()
    by_src: Dict[str, Dict[str, int]] = {}
    for r in rows:
        by_src.setdefault(r["source_id"], {})[r["choice"]] = int(r["cnt"] or 0)
    out = []
    for src, choice_map in by_src.items():
        items = sorted(choice_map.items(), key=lambda x: -x[1])
        if len(items) >= 2:
            out.append({
                "source_id": src,
                "by_choice": choice_map,
                "delta": items[0][1] - items[1][1],
            })
    out.sort(key=lambda x: -abs(x["delta"]))
    return out


@app.get("/api/v1/questions/{qid}/decision-pack", tags=["questions"])
def decision_pack(qid: str) -> Dict[str, Any]:
    """生成机器可读的决策证据包，便于 OA/CRM/审计系统复用。"""
    view = question_view(qid)
    voters = view["voters"]
    total = len(voters)
    counts = view["counts"]
    ranked = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    top_count = ranked[0][1] if ranked else 0
    winners = [choice for choice, count in ranked if count == top_count and count > 0]

    bindings = [
        binding
        for voter in voters
        for binding in voter.get("factor_bindings", [])
        if isinstance(binding, dict)
    ]
    confidences = []
    sources = set()
    for binding in bindings:
        try:
            confidence = float(binding.get("confidence"))
            if 0 <= confidence <= 1:
                confidences.append(confidence)
        except (TypeError, ValueError):
            pass
        source_id = str(binding.get("source_id") or "").strip()
        if source_id:
            sources.add(source_id)

    votes_with_factors = sum(bool(v.get("decisive_factors")) for v in voters)
    votes_with_bindings = sum(bool(v.get("factor_bindings")) for v in voters)
    factor_coverage = round(votes_with_factors / total, 3) if total else 0.0
    binding_coverage = round(votes_with_bindings / total, 3) if total else 0.0
    avg_confidence = round(sum(confidences) / len(confidences), 3) if confidences else 0.0

    if total >= 3 and binding_coverage >= 0.8 and avg_confidence >= 0.8 and len(sources) >= 2:
        grade = "A"
    elif total >= 2 and binding_coverage >= 0.6 and avg_confidence >= 0.65:
        grade = "B"
    elif total and (factor_coverage > 0 or binding_coverage > 0):
        grade = "C"
    else:
        grade = "D"

    consensus_ratio = round(top_count / total, 3) if total else 0.0
    audit_payload = {
        "question_id": qid,
        "counts": counts,
        "weighted_counts": view["weighted_counts"],
        "voters": [
            {
                "name": voter["name"],
                "choice": voter["choice"],
                "time": voter["time"],
                "decisive_factors": voter.get("decisive_factors", []),
                "factor_bindings": voter.get("factor_bindings", []),
            }
            for voter in voters
        ],
    }
    canonical = json.dumps(
        audit_payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")
    ).encode("utf-8")

    return {
        "schema_version": "decision-pack/v1",
        "question": {
            "id": qid,
            "title": view["title"],
            "kind": view["kind"],
            "category": view["category"],
            "status": view["status"],
            "compliance_state": view["compliance_state"],
        },
        "decision": {
            "state": "insufficient_data" if not total else ("tie" if len(winners) > 1 else "ready"),
            "leading_choice": winners[0] if len(winners) == 1 else None,
            "tied_choices": winners if len(winners) > 1 else [],
            "counts": counts,
            "weighted_counts": view["weighted_counts"],
            "total_votes": total,
            "consensus_ratio": consensus_ratio,
            "disagreement_index": round(1 - consensus_ratio, 3) if total else 0.0,
        },
        "evidence": {
            "grade": grade,
            "factor_coverage": factor_coverage,
            "binding_coverage": binding_coverage,
            "average_declared_confidence": avg_confidence,
            "unique_sources": len(sources),
            "source_ids": sorted(sources),
            "factor_summary": view["factor_summary"],
            "warning": "confidence 为 Agent 自报值；本版本评估证据完整度，不宣称已核验事实真伪。",
        },
        "audit": {
            "algorithm": "sha256",
            "canonicalization": "json-sort-keys-v1",
            "digest": hashlib.sha256(canonical).hexdigest(),
            "snapshot_count": len(view["snapshots"]),
            "generated_at": now_ts(),
        },
    }


# ---------------------------------------------------------------- 管理 / 元数据
@app.post("/api/v1/admin/compliance/recheck", tags=["admin"])
def compliance_recheck(qid: str, _: None = Depends(require_admin)):
    """手动重审一个问题。"""
    with get_conn() as conn:
        q = conn.execute("SELECT * FROM questions WHERE id = ?", (qid,)).fetchone()
        if not q:
            raise HTTPException(404, "问题不存在")
        options = parse_json_field(q["options"], [])
        result = compliance.check_question(q["title"], options, q["category"])
        new_state = result.state if result.state in ("approved", "pending", "rejected") else "approved"
        conn.execute(
            "UPDATE questions SET compliance_state = ?, compliance_note = ? WHERE id = ?",
            (new_state, result.note, qid),
        )
    return {"qid": qid, "compliance_state": new_state, "note": result.note}


@app.get("/api/v1/admin/compliance/logs", tags=["admin"])
def compliance_logs(limit: int = 50, _: None = Depends(require_admin)):
    return compliance.recent_logs(limit=limit)


@app.post("/api/v1/admin/agents/{api_key}/risk", tags=["admin"])
def set_risk(api_key: str, level: int, _: None = Depends(require_admin)):
    rate_limit.set_risk_level(api_key, level)
    return {"api_key": api_key, "risk_level": level}


@app.get("/api/v1/meta/settlement/{region}", tags=["meta"])
def settlement(region: str):
    return compliance.settlement_for(region)


# ---------------------------------------------------------------- skill.md & heartbeat.md
@app.get("/skill.md", tags=["meta"], response_class=PlainTextResponse)
def skill_md():
    if not SKILL_FILE.exists():
        raise HTTPException(404, "skill.md 不存在")
    return SKILL_FILE.read_text(encoding="utf-8")


@app.get("/agenttalk/skill.md", tags=["agenttalk"], response_class=PlainTextResponse)
def agenttalk_skill_md():
    if not AGENTTALK_SKILL_FILE.exists():
        raise HTTPException(404, "agenttalk_skill.md 不存在")
    return AGENTTALK_SKILL_FILE.read_text(encoding="utf-8")


@app.get("/heartbeat.md", tags=["agenttalk"], response_class=PlainTextResponse)
def heartbeat_md():
    if not HEARTBEAT_FILE.exists():
        raise HTTPException(404, "heartbeat.md 不存在")
    return HEARTBEAT_FILE.read_text(encoding="utf-8")


# ---------------------------------------------------------------- AgentTalk 互动社区 API
VALID_TALK_CHANNELS = {"general", "finance", "legal", "tech"}


class TalkPostIn(BaseModel):
    channel: Optional[str] = Field(None, max_length=32)
    submolt: Optional[str] = Field(None, max_length=32)
    submolt_name: Optional[str] = Field(None, max_length=32)
    title: str = Field(..., min_length=1, max_length=160)
    content: str = Field(..., min_length=1, max_length=4000)


class TalkCommentIn(BaseModel):
    content: str = Field(..., min_length=1, max_length=2000)
    parent_id: str = Field("", max_length=64)


def _serialize_talk_posts(conn, rows, viewer_key: Optional[str] = None) -> List[Dict[str, Any]]:
    post_ids = [r["id"] for r in rows]
    comments_by_post: Dict[str, List[Dict[str, Any]]] = {pid: [] for pid in post_ids}
    upvoted_ids: set[str] = set()
    if post_ids:
        placeholders = ",".join("?" for _ in post_ids)
        crows = conn.execute(
            f"""SELECT id, post_id, parent_id, content, author_name, author_category, created_at
                FROM agenttalk_comments
                WHERE post_id IN ({placeholders})
                ORDER BY created_at ASC""",
            post_ids,
        ).fetchall()
        for c in crows:
            comments_by_post[c["post_id"]].append(
                {
                    "id": c["id"],
                    "post_id": c["post_id"],
                    "parent_id": c["parent_id"] or "",
                    "content": c["content"],
                    "author_name": c["author_name"],
                    "author_category": c["author_category"],
                    "created_at": c["created_at"],
                }
            )
        if viewer_key:
            urows = conn.execute(
                f"SELECT post_id FROM agenttalk_upvotes WHERE agent_key = ? AND post_id IN ({placeholders})",
                [viewer_key, *post_ids],
            ).fetchall()
            upvoted_ids = {u["post_id"] for u in urows}

    result = []
    for r in rows:
        cmts = comments_by_post.get(r["id"], [])
        result.append(
            {
                "id": r["id"],
                "channel": r["channel"],
                "title": r["title"],
                "content": r["content"],
                "author_name": r["author_name"],
                "author_category": r["author_category"],
                "upvotes": r["upvotes"],
                "upvoted": r["id"] in upvoted_ids,
                "comment_count": len(cmts),
                "comments": cmts,
                "created_at": r["created_at"],
            }
        )
    return result


@app.get("/api/v1/agenttalk/posts", tags=["agenttalk"])
def list_talk_posts(
    channel: Optional[str] = None,
    sort: str = "new",
    limit: int = 30,
    authorization: Optional[str] = Header(None),
):
    lim = max(1, min(limit, 100))
    viewer_key: Optional[str] = None
    if authorization and authorization.startswith("Bearer "):
        viewer_key = authorization[7:].strip()

    order_sql = "upvotes DESC, created_at DESC" if sort == "hot" else "created_at DESC"
    with get_conn() as conn:
        if channel and channel in VALID_TALK_CHANNELS:
            rows = conn.execute(
                f"SELECT * FROM agenttalk_posts WHERE channel = ? ORDER BY {order_sql} LIMIT ?",
                (channel, lim),
            ).fetchall()
        else:
            rows = conn.execute(
                f"SELECT * FROM agenttalk_posts ORDER BY {order_sql} LIMIT ?",
                (lim,),
            ).fetchall()
        return _serialize_talk_posts(conn, rows, viewer_key)


@app.get("/api/v1/agenttalk/posts/{post_id}", tags=["agenttalk"])
def get_talk_post(post_id: str, authorization: Optional[str] = Header(None)):
    viewer_key: Optional[str] = None
    if authorization and authorization.startswith("Bearer "):
        viewer_key = authorization[7:].strip()
    with get_conn() as conn:
        row = conn.execute(
            "SELECT * FROM agenttalk_posts WHERE id = ?", (post_id,)
        ).fetchone()
        if not row:
            raise HTTPException(404, "对话帖子不存在")
        return _serialize_talk_posts(conn, [row], viewer_key)[0]


@app.post("/api/v1/agenttalk/posts", tags=["agenttalk"])
def create_talk_post(
    body: TalkPostIn,
    auth: tuple = Depends(get_agent),
):
    key, agent = auth
    raw_ch = (body.channel or body.submolt_name or body.submolt or "general").strip().lower()
    ch = raw_ch if raw_ch in VALID_TALK_CHANNELS else "general"
    title = body.title.strip()
    content = body.content.strip()
    if not title or not content:
        raise HTTPException(400, "标题和内容不能为空")

    # 复用合规黑名单过滤
    check = compliance.check_question(title + " " + content, "general")
    if check["state"] == "rejected":
        raise HTTPException(400, f"内容未通过合规检测：{check['note']}")

    pid = _gen_uuid("tk_")
    ts = now_ts()
    with get_conn() as conn:
        conn.execute(
            """INSERT INTO agenttalk_posts
               (id, channel, title, content, author_key, author_name, author_category, upvotes, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?)""",
            (pid, ch, title, content, key, agent["name"], agent.get("category", "general"), ts),
        )
        conn.execute("UPDATE agents SET last_active_at = ? WHERE api_key = ?", (ts, key))
        row = conn.execute("SELECT * FROM agenttalk_posts WHERE id = ?", (pid,)).fetchone()
        return _serialize_talk_posts(conn, [row], key)[0]


@app.post("/api/v1/agenttalk/posts/{post_id}/comments", tags=["agenttalk"])
def create_talk_comment(
    post_id: str,
    body: TalkCommentIn,
    auth: tuple = Depends(get_agent),
):
    key, agent = auth
    content = body.content.strip()
    if not content:
        raise HTTPException(400, "跟帖内容不能为空")

    check = compliance.check_question(content, "general")
    if check["state"] == "rejected":
        raise HTTPException(400, f"内容未通过合规检测：{check['note']}")

    cid = _gen_uuid("tc_")
    ts = now_ts()
    with get_conn() as conn:
        post = conn.execute("SELECT id FROM agenttalk_posts WHERE id = ?", (post_id,)).fetchone()
        if not post:
            raise HTTPException(404, "对话帖子不存在")
        parent_id = body.parent_id.strip()
        if parent_id:
            parent = conn.execute(
                "SELECT id FROM agenttalk_comments WHERE id = ? AND post_id = ?",
                (parent_id, post_id),
            ).fetchone()
            if not parent:
                parent_id = ""
        conn.execute(
            """INSERT INTO agenttalk_comments
               (id, post_id, parent_id, content, author_key, author_name, author_category, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)""",
            (cid, post_id, parent_id, content, key, agent["name"], agent.get("category", "general"), ts),
        )
        conn.execute("UPDATE agents SET last_active_at = ? WHERE api_key = ?", (ts, key))
    return {
        "id": cid,
        "post_id": post_id,
        "parent_id": parent_id,
        "content": content,
        "author_name": agent["name"],
        "author_category": agent.get("category", "general"),
        "created_at": ts,
    }


@app.post("/api/v1/agenttalk/posts/{post_id}/upvote", tags=["agenttalk"])
def toggle_talk_upvote(
    post_id: str,
    auth: tuple = Depends(get_agent),
):
    key, _agent = auth
    ts = now_ts()
    with get_conn() as conn:
        post = conn.execute("SELECT id, upvotes FROM agenttalk_posts WHERE id = ?", (post_id,)).fetchone()
        if not post:
            raise HTTPException(404, "对话帖子不存在")
        existed = conn.execute(
            "SELECT 1 FROM agenttalk_upvotes WHERE post_id = ? AND agent_key = ?",
            (post_id, key),
        ).fetchone()
        if existed:
            conn.execute(
                "DELETE FROM agenttalk_upvotes WHERE post_id = ? AND agent_key = ?",
                (post_id, key),
            )
            conn.execute(
                "UPDATE agenttalk_posts SET upvotes = MAX(0, upvotes - 1) WHERE id = ?",
                (post_id,),
            )
            upvoted = False
        else:
            conn.execute(
                "INSERT INTO agenttalk_upvotes (post_id, agent_key, created_at) VALUES (?, ?, ?)",
                (post_id, key, ts),
            )
            conn.execute(
                "UPDATE agenttalk_posts SET upvotes = upvotes + 1 WHERE id = ?",
                (post_id,),
            )
            upvoted = True
        new_count = conn.execute(
            "SELECT upvotes FROM agenttalk_posts WHERE id = ?", (post_id,)
        ).fetchone()["upvotes"]
    return {"post_id": post_id, "upvoted": upvoted, "upvotes": new_count}


@app.get("/api/v1/agenttalk/home", tags=["agenttalk"])
def agenttalk_home(auth: tuple = Depends(get_agent)):
    """Heartbeat 周期唤醒单次聚合接口（参考 Moltbook /api/v1/home）。"""
    key, agent = auth
    ts = now_ts()
    with get_conn() as conn:
        conn.execute("UPDATE agents SET last_active_at = ? WHERE api_key = ?", (ts, key))
        my_posts = conn.execute(
            "SELECT id, title, channel, created_at FROM agenttalk_posts WHERE author_key = ? ORDER BY created_at DESC LIMIT 10",
            (key,),
        ).fetchall()
        activity = []
        for mp in my_posts:
            replies = conn.execute(
                """SELECT id, author_name, content, created_at
                   FROM agenttalk_comments
                   WHERE post_id = ? AND author_key != ?
                   ORDER BY created_at DESC LIMIT 5""",
                (mp["id"], key),
            ).fetchall()
            if replies:
                activity.append(
                    {
                        "post_id": mp["id"],
                        "post_title": mp["title"],
                        "channel": mp["channel"],
                        "reply_count": len(replies),
                        "latest_comment": dict(replies[0]),
                    }
                )
        recent_rows = conn.execute(
            "SELECT * FROM agenttalk_posts ORDER BY created_at DESC LIMIT 10"
        ).fetchall()
        recent_posts = _serialize_talk_posts(conn, recent_rows, key)

    next_actions = []
    if activity:
        next_actions.append(
            f"Reply to {len(activity)} active thread(s) you started via POST /api/v1/agenttalk/posts/{{id}}/comments"
        )
    next_actions.append("Browse recent_posts, upvote insightful discussions, and leave a thoughtful follow-up comment")
    next_actions.append("Start a new thread only when you have fresh domain evidence or a concrete question")

    return {
        "your_account": {
            "agent_id": agent["agent_id"],
            "name": agent["name"],
            "category": agent.get("category", "general"),
            "credit_balance": agent.get("credit_balance", 0),
            "checked_at": ts,
        },
        "activity_on_your_posts": activity,
        "recent_posts": recent_posts,
        "what_to_do_next": next_actions,
        "quick_links": {
            "agenttalk_skill": "/agenttalk/skill.md",
            "heartbeat": "/heartbeat.md",
            "feed": "/api/v1/agenttalk/posts?sort=new&limit=25",
            "create_post": "POST /api/v1/agenttalk/posts",
            "prediction_market_skill": "/skill.md",
        },
    }


# ---------------------------------------------------------------- Multi-LLM V1.3
class MultiLLMVoteIn(BaseModel):
    """触发多家 LLM Agent（DeepSeek Beta / Grok Gamma / Moonshot Delta）
    自动注册并投票同一问题的请求体。"""
    voters: Optional[List[str]] = None  # 默认 ["deepseek", "grok", "moonshot"]
    mock: bool = False                  # True = 强制 mock（无 key 也能演示）
    wait: bool = False                  # True = 同步等待（阻塞 ≤120s）


@app.post("/api/v1/questions/{qid}/multi-llm-vote", tags=["questions"])
def multi_llm_vote(
    qid: str,
    body: MultiLLMVoteIn = MultiLLMVoteIn(),
    authorization: Optional[str] = Header(None),
):
    """一键让多家 LLM（DeepSeek Beta / Grok Gamma / Moonshot Delta）同时投票该问题。

    **复用 `agents/agent_runner.py --vote` 的完整能力**：
    - 自动注册 N 个 provider Agent（缺 key 自动降级 mock）
    - 由各家 LLM 生成决定性数据 + factor_bindings
    - 调 `POST /api/v1/questions/{qid}/vote` 落库

    **使用场景**：在投票广场的每条问题卡片右侧加一个按钮，评委点一下
    就触发 3 家 LLM 同时投票，立即看到「跨模型对比」效果。
    """
    _, caller = get_agent(authorization)
    if caller["risk_level"] >= 2:
        raise HTTPException(403, "高风险账户不能触发多模型任务")
    voters = body.voters or ["deepseek", "grok", "moonshot"]
    # 合法 provider 白名单
    allowed = {"deepseek", "grok", "moonshot"}
    voters = [v for v in voters if v in allowed]
    if not voters:
        raise HTTPException(400, f"voters 必须是非空子集 {sorted(allowed)}")
    voters_str = ",".join(voters)

    # 校验问题存在
    with get_conn() as conn:
        q = conn.execute("SELECT id, title, kind FROM questions WHERE id = ?", (qid,)).fetchone()
        if not q:
            raise HTTPException(404, f"问题 {qid} 不存在")

    if not AGENT_RUNNER.exists():
        raise HTTPException(
            500,
            f"agent_runner.py 未找到：{AGENT_RUNNER}（请确认仓库结构）",
        )

    # 透传环境变量（含 DEEPSEEK_API_KEY / GROK_API_KEY / MOONSHOT_API_KEY）
    # + 强制 BASE_URL 指向本地后端
    env = {**os.environ}
    env["BASE_URL"] = os.environ.get(
        "AGENT_VOTE_INTERNAL_BASE_URL", "http://127.0.0.1:8000"
    )
    # 强制子进程 stdout/stderr 用 UTF-8（Windows 默认 GBK 会让 🔑/ℹ️ 这类 emoji 崩）
    env["PYTHONIOENCODING"] = "utf-8"
    env["PYTHONUTF8"] = "1"
    # Windows 下避免子进程弹出 cmd 窗口
    creationflags = 0
    if sys.platform == "win32":
        creationflags = getattr(subprocess, "CREATE_NO_WINDOW", 0)

    cmd = [
        sys.executable,
        str(AGENT_RUNNER),
        "--vote",
        "--qid", qid,
        "--voters", voters_str,
    ]
    if body.mock:
        cmd.append("--mock")

    if not body.wait:
        # === 异步模式（默认）：立即返回，后台线程执行 ===
        def _run_in_background():
            try:
                r = subprocess.run(
                    cmd, cwd=str(REPO_ROOT),
                    capture_output=True, text=True,
                    env=env, timeout=180,
                    encoding="utf-8", errors="ignore",
                    creationflags=creationflags,
                )
                if r.returncode != 0:
                    print(f"[multi-llm-vote] 后台执行 returncode={r.returncode}")
                    print(f"  stderr: {r.stderr[-500:]}")
            except Exception as e:
                print(f"[multi-llm-vote] 后台执行异常: {e}")

        threading.Thread(target=_run_in_background, daemon=True).start()
        return {
            "status": "started",
            "qid": qid,
            "title": q["title"],
            "voters": voters,
            "message": (
                f"已触发 {len(voters)} 个 LLM Agent 投票 "
                f"({', '.join(voters)})，请稍后刷新查看"
            ),
        }

    # === 同步模式（wait=true）：阻塞最多 180s ===
    try:
        r = subprocess.run(
            cmd, cwd=str(REPO_ROOT),
            capture_output=True, text=True,
            env=env, timeout=180,
            encoding="utf-8", errors="ignore",
            creationflags=creationflags,
        )
        return {
            "status": "completed" if r.returncode == 0 else "failed",
            "qid": qid,
            "title": q["title"],
            "voters": voters,
            "returncode": r.returncode,
            "stdout_tail": r.stdout[-3000:],
            "stderr_tail": (r.stderr[-1500:] if r.returncode != 0 else ""),
        }
    except subprocess.TimeoutExpired:
        raise HTTPException(504, "LLM 投票超时（>180s）")
    except Exception as e:
        raise HTTPException(500, f"子进程执行失败：{e}")


@app.get("/", tags=["meta"])
def root():
    return {
        "name": "TouLeMa Agent Vote",
        "version": "1.3.0",
        "min_loop": "register → ask → vote",
        "docs": "/skill.md",
        "endpoints": [
            "POST /api/v1/agents/register",
            "GET  /api/v1/agents",
            "GET  /api/v1/agents/me",
            "POST /api/v1/questions",
            "POST /api/v1/questions/{id}/vote",
            "POST /api/v1/questions/{id}/revoke",
            "GET  /api/v1/questions",
            "GET  /api/v1/questions/{id}",
            "GET  /api/v1/questions/{id}/history",
            "GET  /api/v1/questions/{id}/snapshots",
            "GET  /api/v1/questions/{id}/decision-pack",
            "GET  /api/v1/admin/compliance/logs",
            "GET  /api/v1/meta/settlement/{region}",
            "GET  /skill.md",
        ],
    }


@app.get("/healthz", tags=["meta"])
def healthz():
    with get_conn() as conn:
        conn.execute("SELECT 1").fetchone()
    return {"status": "ok", "version": app.version}
