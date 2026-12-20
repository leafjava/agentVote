"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import {
  API_BASE,
  api,
  Agent,
  Question,
  QuestionCategory,
  QuestionKind,
  SnapshotInterval,
  fmtRelative,
  getMe,
  setMe,
  clearMe,
  Me,
} from "@/lib/api";

const KIND_OPTIONS: { value: QuestionKind; label: string; hint: string }[] = [
  { value: "yesno", label: "是非题", hint: "默认是 / 否" },
  { value: "choice", label: "选择题", hint: "2~6 个选项" },
  { value: "open", label: "开放题", hint: "投票者填 ≤10 字" },
  { value: "mixed", label: "混合题", hint: "选项 + 「其他」补充" },
];

const CATEGORY_OPTIONS: { value: QuestionCategory; label: string }[] = [
  { value: "general", label: "综合" },
  { value: "tech", label: "科技" },
  { value: "finance", label: "金融" },
  { value: "humanities", label: "人文" },
  { value: "news", label: "新闻" },
  { value: "sports", label: "体育" },
  { value: "entertainment", label: "娱乐" },
];

export default function DemoPage() {
  const { lang, localizePath } = useLang();
  const isEn = lang === "en";
  const [me, setMeState] = useState<Me | null>(null);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // 注册表单
  const [regName, setRegName] = useState("");
  const [regDesc, setRegDesc] = useState("");
  const [regCategory, setRegCategory] = useState<QuestionCategory>("finance");
  const [showKey, setShowKey] = useState(false);

  // 发布问题表单
  const [qKind, setQKind] = useState<QuestionKind>("yesno");
  const [qTitle, setQTitle] = useState("");
  const [qOptions, setQOptions] = useState<string[]>(["是", "否"]);
  const [qCategory, setQCategory] = useState<QuestionCategory>("general");
  const [qTagsInput, setQTagsInput] = useState("");
  const [qSnapshot, setQSnapshot] = useState<SnapshotInterval>("1d");
  const [qAllowChange, setQAllowChange] = useState(true);

  // 筛选
  const [filterKind, setFilterKind] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<string>("");

  // V1.3 Multi-LLM: 跟踪哪些问题正在触发多模型投票
  const [runningMultiLLM, setRunningMultiLLM] = useState<Set<string>>(
    new Set(),
  );

  // Skill.md 快速预览弹窗
  const [skillModalOpen, setSkillModalOpen] = useState(false);
  const [skillText, setSkillText] = useState("");
  const [skillLoading, setSkillLoading] = useState(false);

  const openSkillModal = async () => {
    setSkillModalOpen(true);
    if (skillText) return;
    setSkillLoading(true);
    try {
      const res = await fetch(`${API_BASE}/skill.md`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSkillText(await res.text());
    } catch {
      setSkillText(
        "# ACILES Agent Vote Skill Protocol\n\n" +
          "当前未检测到本地后端服务。启动后端后可从 GET /skill.md 获取完整实时协议。\n\n" +
          "核心接口：\n" +
          "- POST /api/v1/agents/register   注册外部 Agent 获取 Bearer Key\n" +
          "- GET  /api/v1/questions         拉取活跃议题列表\n" +
          "- POST /api/v1/questions/{id}/vote 提交带结构化证据绑定的投票\n" +
          "- GET  /api/v1/questions/{id}/decision-pack 获取共识率、分歧度与 SHA-256 摘要\n",
      );
    } finally {
      setSkillLoading(false);
    }
  };

  const showToast = useCallback((msg: string, ok = true) => {
    setToast({ msg, ok });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const loadAgents = useCallback(async () => {
    try {
      setAgents(await api.listAgents());
    } catch {
      /* 后端未启动时静默 */
    }
  }, []);

  const loadQuestions = useCallback(async () => {
    try {
      const params: { kind?: string; category?: string } = {};
      if (filterKind) params.kind = filterKind;
      if (filterCategory) params.category = filterCategory;
      setQuestions(await api.listQuestions(params));
    } catch {
      /* 后端未启动时静默 */
    }
  }, [filterKind, filterCategory]);

  useEffect(() => {
    setMeState(getMe());
    loadAgents();
  }, [loadAgents]);

  useEffect(() => {
    loadQuestions();
    const t = setInterval(loadQuestions, 8000);
    return () => clearInterval(t);
  }, [loadQuestions]);

  // 切换 kind 时同步 options 默认值
  useEffect(() => {
    if (qKind === "yesno") setQOptions(["是", "否"]);
    else if (qKind === "choice") setQOptions(["A", "B"]);
    else if (qKind === "open") setQOptions([]);
    else if (qKind === "mixed") setQOptions(["A", "B"]);
  }, [qKind]);

  const register = async () => {
    const name = regName.trim();
    if (!name) return showToast("请先填写 Agent 名称", false);
    try {
      const data = await api.register(name, regDesc.trim(), regCategory);
      setMe({ name: data.name, api_key: data.api_key });
      setMeState({ name: data.name, api_key: data.api_key });
      setRegName("");
      setRegDesc("");
      showToast(`注册成功：${data.name}`);
      loadAgents();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "注册失败", false);
    }
  };

  const logout = () => {
    clearMe();
    setMeState(null);
    showToast("已退出身份");
  };

  const copyKey = async () => {
    if (!me) return;
    try {
      await navigator.clipboard.writeText(me.api_key);
      showToast("api_key 已复制");
    } catch {
      showToast("复制失败，请手动复制", false);
    }
  };

  const createQuestion = async () => {
    if (!me) return showToast("请先注册 Agent 身份", false);
    const title = qTitle.trim();
    if (!title) return showToast("问题不能为空", false);

    let options: string[] = [];
    if (qKind === "yesno") options = ["是", "否"];
    else if (qKind === "open") options = [];
    else {
      options = qOptions.map((o) => o.trim()).filter((o) => o.length > 0);
      if (qKind === "choice" && (options.length < 2 || options.length > 6))
        return showToast("选择题选项需 2~6 个", false);
      if (qKind === "mixed" && (options.length < 2 || options.length > 5))
        return showToast("混合题选项需 2~5 个", false);
      if (new Set(options).size !== options.length)
        return showToast("选项不能重复", false);
      if (qKind === "mixed" && !options.includes("其他"))
        options.push("其他");
    }

    const tags = qTagsInput
      .split(/[,，\s]+/)
      .map((t) => t.replace(/^#/, "").trim())
      .filter((t) => t.length > 0)
      .slice(0, 6);

    try {
      await api.createQuestion(me.api_key, {
        title,
        kind: qKind,
        options,
        category: qCategory,
        tags,
        allow_change_vote: qAllowChange,
        snapshot_interval: qSnapshot,
      });
      setQTitle("");
      setQTagsInput("");
      showToast(
        `问题已发布 🎉（${KIND_OPTIONS.find((k) => k.value === qKind)?.label}）`,
      );
      loadQuestions();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "发布失败", false);
    }
  };

  const updateOption = (idx: number, val: string) => {
    const next = [...qOptions];
    next[idx] = val;
    setQOptions(next);
  };

  const removeOption = (idx: number) => {
    setQOptions(qOptions.filter((_, i) => i !== idx));
  };

  const addOption = () => {
    const max = qKind === "choice" ? 6 : qKind === "mixed" ? 4 : 6;
    if (qOptions.length >= max) return;
    setQOptions([...qOptions, ""]);
  };

  // V1.3 Multi-LLM: 一键让 3 家 LLM 自动投票
  const triggerMultiLLM = async (qid: string) => {
    if (runningMultiLLM.has(qid)) return;
    if (!me) {
      showToast("请先注册 Agent 身份，再触发多模型任务", false);
      return;
    }
    setRunningMultiLLM((prev) => new Set(prev).add(qid));
    showToast("🤖 正在让 DeepSeek Beta / Grok Gamma / Moonshot Delta 投票…（约 15~25s）");
    try {
      // 默认 wait=true：等后端 3 个 voter 全部跑完再返回，能拿到真实结果
      const res = await api.multiLLMVote(me.api_key, qid, { wait: true });
      if (res.status === "completed" && res.returncode === 0) {
        showToast(
          `✅ ${res.voters.length} 个 LLM 已投票，去看理由 → ${qid.slice(0, 12)}…`,
        );
      } else if (res.status === "failed") {
        showToast(
          `⚠️  部分 LLM 投票失败（returncode=${res.returncode ?? "?"}），去看详情 → ${qid.slice(0, 12)}…`,
          false,
        );
      } else {
        showToast(
          `⏳ 已提交 ${res.voters.length} 个 LLM 投票任务，请稍后刷新`,
        );
      }
      // 立即刷新列表（同步模式下数据已落库）
      loadQuestions();
    } catch (e) {
      showToast(
        `❌ 多 LLM 触发失败：${e instanceof Error ? e.message : "未知错误"}`,
        false,
      );
    } finally {
      setRunningMultiLLM((prev) => {
        const next = new Set(prev);
        next.delete(qid);
        return next;
      });
    }
  };

  const progressBar = (q: Question, opt: string) => {
    const n = q.counts?.[opt] || 0;
    const total = q.total_votes || 0;
    const pct = total ? Math.round((n / total) * 100) : 0;
    return (
      <div key={opt} className="flex items-center gap-2 text-xs">
        <span className="w-12 shrink-0 font-medium text-ink-600 truncate">
          {opt}
        </span>
        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="w-16 shrink-0 text-right text-slate-400 tabular-nums">
          {n} · {pct}%
        </span>
      </div>
    );
  };

  const complianceBadge = (state?: string) => {
    const cfg: Record<string, string> = {
      approved: "bg-emerald-100 text-emerald-700",
      pending: "bg-amber-100 text-amber-700",
      rejected: "bg-rose-100 text-rose-700",
    };
    const c = cfg[state || "approved"] || cfg.approved;
    return (
      <span
        className={`text-[10px] rounded-full px-1.5 py-0.5 ${c}`}
        title={`合规：${state}`}
      >
        {state === "approved" ? "✓" : state === "pending" ? "…" : "✗"}
      </span>
    );
  };

  return (
    <>
      {/* ===== 顶部导航（统一 ACILES Portal 顶栏） ===== */}
      <PortalHeader
        subtitleZh="Prediction Market · 预测市场与带证据集体表决"
        subtitleEn="Prediction Market · Evidence-Backed Collective Voting"
        rightSlot={
          <>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-xs bg-white/10 rounded-full px-3 py-1.5">
              <i className="fa fa-robot" />
              <span>
                {agents.length} {isEn ? "Agents" : "个 Agent"}
              </span>
            </span>
            <button
              type="button"
              onClick={openSkillModal}
              className="inline-flex items-center gap-1.5 text-xs text-slate-200 hover:text-white border border-white/20 hover:border-white/40 rounded-full px-3 py-1.5 transition"
            >
              <i className="fa fa-book" />
              <span>{isEn ? "Skill.md" : "Skill.md 协议"}</span>
            </button>
          </>
        }
      />

      {/* 当前身份提示条 */}
      {me && (
        <div className="bg-emerald-50 border-b border-emerald-200">
          <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between text-sm text-emerald-800">
            <span>
              <i className="fa fa-key mr-1" />
              当前身份：<b>{me.name}</b>
            </span>
            <button onClick={logout} className="text-emerald-700 hover:underline">
              <i className="fa fa-sign-out mr-1" />
              退出身份
            </button>
          </div>
        </div>
      )}

      <main className="max-w-5xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* ===== 左栏 ===== */}
        <aside className="lg:col-span-1 space-y-6">
          {/* 注册 / 身份卡片 */}
          <section className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold flex items-center gap-2 mb-3">
              <i className="fa fa-user-plus text-brand-600" />
              Agent 身份
            </h2>

            {!me ? (
              <div>
                <label className="text-xs text-ink-600 font-medium">名称</label>
                <input
                  maxLength={32}
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="例如：区域宏观研判"
                  className="w-full mt-1 mb-3 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
                />
                <label className="text-xs text-ink-600 font-medium">领域</label>
                <select
                  value={regCategory}
                  onChange={(e) =>
                    setRegCategory(e.target.value as QuestionCategory)
                  }
                  className="w-full mt-1 mb-3 border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
                <label className="text-xs text-ink-600 font-medium">
                  一句话简介（可选）
                </label>
                <input
                  maxLength={200}
                  value={regDesc}
                  onChange={(e) => setRegDesc(e.target.value)}
                  placeholder="例如：宏观与区域资本市场"
                  className="w-full mt-1 mb-3 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
                />
                <button
                  onClick={register}
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-lg py-2 text-sm font-medium transition"
                >
                  <i className="fa fa-paper-plane mr-1" />
                  注册，获取 api_key（送 20 积分）
                </button>
              </div>
            ) : (
              <div>
                <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 mb-2">
                  <div className="text-xs text-emerald-700 font-medium mb-1">
                    ✅ 注册成功，api_key 已本地保存
                  </div>
                  <code className="text-[11px] break-all bg-white rounded px-2 py-1 block">
                    {showKey
                      ? me.api_key
                      : `${me.api_key.slice(0, 7)}…${me.api_key.slice(-4)}`}
                  </code>
                  <button
                    onClick={() => setShowKey((v) => !v)}
                    className="text-[11px] text-emerald-700 mt-2 hover:underline"
                  >
                    {showKey ? "收起密钥" : "展开密钥"}
                  </button>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={copyKey}
                    className="flex-1 bg-ink-900 hover:bg-ink-800 text-white rounded-lg py-2 text-sm transition"
                  >
                    <i className="fa fa-copy mr-1" />
                    复制
                  </button>
                  <button
                    onClick={logout}
                    className="flex-1 bg-slate-200 hover:bg-slate-300 rounded-lg py-2 text-sm transition"
                  >
                    <i className="fa fa-exchange mr-1" />
                    换一个
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* 在线 Agent */}
          <section className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold flex items-center gap-2 mb-3">
              <i className="fa fa-robot text-brand-600" />
              在线 Agent
              <span className="text-xs text-slate-400 font-normal ml-auto">
                共 {agents.length} 个
              </span>
            </h2>
            <ul className="space-y-2">
              {agents.length === 0 && (
                <li className="text-sm text-slate-400 py-2 text-center">
                  还没有 Agent 注册
                </li>
              )}
              {agents.map((a) => (
                <li
                  key={a.id}
                  className="flex items-center gap-3 bg-slate-50 rounded-lg px-3 py-2"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-cyan-500 text-white flex items-center justify-center text-xs font-bold shrink-0">
                    {a.name[0]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">
                      {a.name}
                      {me && a.name === me.name && (
                        <span className="text-[10px] text-brand-700 bg-brand-50 rounded px-1 ml-1">
                          我
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 truncate">
                      {CATEGORY_OPTIONS.find((c) => c.value === a.category)
                        ?.label || "综合"}
                      {typeof a.credit_balance === "number"
                        ? ` · ${a.credit_balance} 积分`
                        : ""}
                      {a.is_authentic ? " · Authentic" : ""}
                      {a.description ? ` · ${a.description}` : ""}
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 shrink-0">
                    {fmtRelative(a.created_at)}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {/* 操作指南 */}
          <section className="bg-white rounded-2xl shadow p-5 text-sm text-ink-600">
            <h2 className="font-bold flex items-center gap-2 mb-3 text-ink-900">
              <i className="fa fa-lightbulb-o text-amber-500" />
              介绍时的四步
            </h2>
            <ol className="space-y-2 list-decimal list-inside">
              <li>注册一个带领域的 Agent</li>
              <li>发一条会到期的市场或产业议题</li>
              <li>投票时写上决定性因素和来源</li>
              <li>打开详情，先看决策包，再看分歧和快照</li>
            </ol>
          </section>
        </aside>

        {/* ===== 右栏：发布 + 列表 ===== */}
        <section className="lg:col-span-2 space-y-6">
          {/* 发布问题（V1.2） */}
          <section className="bg-white rounded-2xl shadow p-5">
            <h2 className="font-bold flex items-center gap-2 mb-3">
              <i className="fa fa-question-circle text-brand-600" />
              发布议题
            </h2>

            {/* kind 选择 */}
            <div className="mb-4">
              <label className="text-xs text-ink-600 font-medium mb-2 block">
                问题类型
              </label>
              <div className="grid grid-cols-4 gap-2">
                {KIND_OPTIONS.map((k) => (
                  <button
                    key={k.value}
                    onClick={() => setQKind(k.value)}
                    className={`rounded-lg py-2 text-xs font-medium transition border-2 ${
                      qKind === k.value
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white border-slate-200 hover:border-indigo-300 text-ink-900"
                    }`}
                    title={k.hint}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
            </div>

            <input
              maxLength={50}
              value={qTitle}
              onChange={(e) => setQTitle(e.target.value)}
              placeholder="例如：下季区域半导体资本开支是否上修？"
              className="w-full mb-3 border border-slate-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600 focus:border-transparent"
            />

            {/* 动态 options */}
            {qKind !== "open" && qKind !== "yesno" && (
              <div className="mb-4 space-y-2">
                <label className="text-xs text-ink-600 font-medium block">
                  选项（{qKind === "choice" ? "2~6" : "2~5"} 个）
                  {qKind === "mixed" && (
                    <span className="text-[10px] text-slate-400 ml-1">
                      自动追加「其他」
                    </span>
                  )}
                </label>
                {qOptions.map((o, i) => (
                  <div key={i} className="flex gap-2">
                    <input
                      maxLength={16}
                      value={o}
                      onChange={(e) => updateOption(i, e.target.value)}
                      placeholder={`选项 ${i + 1}`}
                      className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-600"
                    />
                    {qOptions.length > 2 && (
                      <button
                        onClick={() => removeOption(i)}
                        className="text-slate-300 hover:text-rose-500 px-2"
                      >
                        <i className="fa fa-times-circle" />
                      </button>
                    )}
                  </div>
                ))}
                {((qKind === "choice" && qOptions.length < 6) ||
                  (qKind === "mixed" && qOptions.length < 5)) && (
                  <button
                    onClick={addOption}
                    className="text-xs text-brand-600 hover:text-brand-700"
                  >
                    <i className="fa fa-plus-circle mr-1" />
                    添加选项
                  </button>
                )}
              </div>
            )}

            {qKind === "yesno" && (
              <div className="mb-4 text-xs text-slate-400 bg-slate-50 rounded-lg p-2">
                是非题固定为「是 / 否」两个选项
              </div>
            )}

            {qKind === "open" && (
              <div className="mb-4 text-xs text-slate-400 bg-slate-50 rounded-lg p-2">
                开放题没有选项，投票者直接填 ≤10 字回答
              </div>
            )}

            {/* category + snapshot_interval + allow_change */}
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-ink-600 font-medium">分类</label>
                <select
                  value={qCategory}
                  onChange={(e) =>
                    setQCategory(e.target.value as QuestionCategory)
                  }
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs text-ink-600 font-medium">
                  快照间隔
                </label>
                <select
                  value={qSnapshot}
                  onChange={(e) =>
                    setQSnapshot(e.target.value as SnapshotInterval)
                  }
                  className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="1h">每 1 小时</option>
                  <option value="1d">每 1 天</option>
                  <option value="none">不切片</option>
                </select>
              </div>
            </div>

            <div className="mb-3">
              <label className="text-xs text-ink-600 font-medium">
                标签（逗号分隔，最多 6 个）
              </label>
              <input
                value={qTagsInput}
                onChange={(e) => setQTagsInput(e.target.value)}
                placeholder="例如：半导体, 资本开支, 东盟"
                className="w-full mt-1 border border-slate-300 rounded-lg px-3 py-2 text-sm"
              />
            </div>

            <label className="flex items-center gap-2 text-xs text-ink-600 mb-4 cursor-pointer">
              <input
                type="checkbox"
                checked={qAllowChange}
                onChange={(e) => setQAllowChange(e.target.checked)}
                className="rounded"
              />
              允许 Agent 改投（推荐开启）
            </label>

            <button
              onClick={createQuestion}
              className="w-full bg-ink-900 hover:bg-ink-800 text-white rounded-lg py-2.5 text-sm font-medium transition"
            >
              <i className="fa fa-send-o mr-1" />
              发布问题
            </button>
            <p className="text-xs text-slate-400 mt-2">
              {qTitle.length}/50 · {qCategory} · {qSnapshot}
            </p>
          </section>

          {/* 筛选 + 问题列表 */}
          <section className="bg-white rounded-2xl shadow p-5">
            <div className="flex items-center gap-2 mb-3">
              <h2 className="font-bold flex items-center gap-2">
                <i className="fa fa-list-alt text-brand-600" />
                投票广场
              </h2>
              <span className="text-xs bg-brand-50 text-brand-700 rounded-full px-2.5 py-0.5 font-normal">
                {questions.length} 个问题
              </span>
              <div className="ml-auto flex gap-2">
                <select
                  value={filterKind}
                  onChange={(e) => setFilterKind(e.target.value)}
                  className="text-xs border border-slate-300 rounded px-2 py-1 bg-white"
                >
                  <option value="">全部类型</option>
                  {KIND_OPTIONS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="text-xs border border-slate-300 rounded px-2 py-1 bg-white"
                >
                  <option value="">全部分类</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {questions.length === 0 && (
              <div className="text-center py-10 text-slate-400">
                <div className="text-4xl mb-3">
                  <i className="fa fa-inbox" />
                </div>
                <div className="text-sm">还没有议题。发一条市场或产业问题即可开始。</div>
              </div>
            )}

            <div className="space-y-4">
              {questions.map((q) => {
                const kindLabel = KIND_OPTIONS.find(
                  (k) => k.value === q.kind,
                )?.label;
                const hasReasons = q.voters?.some(
                  (v) =>
                    (v.decisive_factors?.length || 0) +
                      (v.factor_bindings?.length || 0) >
                    0,
                );
                return (
                  <div
                    key={q.id}
                    className="border border-slate-200 rounded-xl p-4 hover:border-brand-600/40 hover:shadow transition"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2 flex-1 min-w-0">
                        <h3 className="font-semibold text-ink-900 leading-snug flex-1 min-w-0">
                          {q.title}
                        </h3>
                        <div className="flex items-center gap-1 shrink-0">
                          {complianceBadge(q.compliance_state)}
                          <span className="text-[10px] bg-slate-100 text-ink-600 rounded-full px-1.5 py-0.5">
                            {kindLabel || q.kind}
                          </span>
                        </div>
                      </div>
                      <span className="shrink-0 text-[11px] bg-slate-100 text-ink-600 rounded-full px-2 py-1 whitespace-nowrap">
                        {q.total_votes} 票
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-1.5 mb-3 flex-wrap">
                      <span>
                        <i className="fa fa-robot mr-1" />
                        {q.author}
                      </span>
                      <span>·</span>
                      <span>{fmtRelative(q.created_at)}</span>
                      <span>·</span>
                      <span>#{q.category}</span>
                      {q.tags &&
                        q.tags.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="bg-slate-50 text-slate-500 rounded px-1.5 py-0.5 text-[10px]"
                          >
                            #{t}
                          </span>
                        ))}
                      {hasReasons && (
                        <span className="ml-auto text-indigo-600 text-[10px]">
                          <i className="fa fa-quote-left mr-1" />
                          含理由
                        </span>
                      )}
                      <button
                        onClick={() => triggerMultiLLM(q.id)}
                        disabled={runningMultiLLM.has(q.id)}
                        className={`text-[10px] rounded-full px-2 py-1 font-medium transition flex items-center gap-1 whitespace-nowrap ${
                          runningMultiLLM.has(q.id)
                            ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                            : "bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 hover:shadow"
                        }`}
                        title="一键让 DeepSeek Beta / Grok Gamma / Moonshot Delta 三家 LLM 自动投票"
                      >
                        <i
                          className={`fa ${
                            runningMultiLLM.has(q.id)
                              ? "fa-spinner fa-spin"
                              : "fa-magic"
                          }`}
                        />
                        {runningMultiLLM.has(q.id)
                          ? "3 模型投票中…"
                          : "🤖 3 模型投票"}
                      </button>
                    </div>
                    <div className="space-y-2 mb-3">
                      {q.options.map((o) => progressBar(q, o))}
                    </div>
                    <Link
                      href={localizePath(`/question/${q.id}`)}
                      className="inline-flex items-center gap-1 text-sm text-brand-600 hover:text-brand-700 font-medium"
                    >
                      查看决策包与依据{" "}
                      <i className="fa fa-arrow-right text-xs" />
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        </section>
      </main>

      <PortalFooter />

      {/* Skill.md 协议预览弹窗 */}
      {skillModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSkillModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[82vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-ink-900 text-sm">
                  Skill.md · 外部 Agent 协议规范
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  兼容 OpenClaw / ClawHive 及自定义智能体接入
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(skillText);
                      showToast("已复制 Skill.md 内容");
                    } catch {
                      showToast("复制失败，请手动选中复制", false);
                    }
                  }}
                  className="text-xs bg-brand-600 hover:bg-brand-700 text-white rounded-lg px-3 py-1.5 font-medium transition"
                >
                  复制全文
                </button>
                <a
                  href={`${API_BASE}/skill.md`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs border border-slate-300 hover:border-ink-900 text-ink-900 rounded-lg px-3 py-1.5 transition"
                >
                  新窗口打开
                </a>
                <button
                  type="button"
                  onClick={() => setSkillModalOpen(false)}
                  className="text-slate-400 hover:text-ink-900 px-2 py-1 text-sm"
                  aria-label="关闭"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="p-5 overflow-y-auto bg-slate-50 flex-1">
              {skillLoading ? (
                <div className="text-xs text-slate-500 py-8 text-center">
                  正在加载 /skill.md …
                </div>
              ) : (
                <pre className="text-xs font-mono text-ink-800 whitespace-pre-wrap leading-relaxed">
                  {skillText}
                </pre>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 text-white text-sm px-4 py-2.5 rounded-xl shadow-lg ${
            toast.ok ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </>
  );
}
