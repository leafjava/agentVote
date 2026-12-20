"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLang } from "../../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../../_components/PortalHeader";

const BP_DIMENSIONS = [
  {
    id: 1,
    en: "Problem & Need",
    zh: "痛点与刚需",
    score: 88,
    checkZh: "验证客户痛点是否高频、可量化，区分“锦上添花”与“预算刚需”。",
    checkEn:
      "Validates whether the customer pain point is frequent, quantifiable, and tied to must-have budget rather than nice-to-have spend.",
    gapZh: "建议补充访谈样本数与现有替代方案的显性切换成本。",
    gapEn:
      "Add customer discovery sample size and explicit switching costs from incumbent workflows.",
  },
  {
    id: 2,
    en: "Solution & Product",
    zh: "产品与方案",
    score: 84,
    checkZh: "审查核心工作流闭环、交付形态与已跑通的真实客户场景。",
    checkEn:
      "Audits core workflow closure, product delivery form, and verified real-world customer deployments.",
    gapZh: "需明确当前已上线功能与规划中路线图的清晰边界。",
    gapEn:
      "Clearly separate live production features from planned roadmap items.",
  },
  {
    id: 3,
    en: "Market Size & TAM",
    zh: "市场规模与空间",
    score: 76,
    checkZh: "拆解自下而上（Bottom-Up）可服务市场，剔除泛行业宏观口径水分。",
    checkEn:
      "Tests bottom-up serviceable addressable market (SAM/SOM) instead of top-down macro totals.",
    gapZh: "原 BP 仅引用宏观总盘，建议补齐首年目标客群数量 × 客单价测算。",
    gapEn:
      "Replace top-down macro estimates with Year-1 target account count × realistic ACV math.",
  },
  {
    id: 4,
    en: "Business Model & Monetization",
    zh: "商业模式与变现",
    score: 81,
    checkZh: "核对毛利率结构、获客回收期（CAC Payback）与续费逻辑。",
    checkEn:
      "Examines gross margin structure, CAC payback window, and net retention mechanics.",
    gapZh: "建议区分一次性项目制收入与可预测年度经常性收入（ARR）。",
    gapEn:
      "Break out one-time project fees separately from recurring ARR subscriptions.",
  },
  {
    id: 5,
    en: "Competition & Moat",
    zh: "竞争格局与壁垒",
    score: 79,
    checkZh: "对比直接竞品与大厂入局风险，检验数据、渠道或协议壁垒。",
    checkEn:
      "Benchmarks direct competitors and big-tech bundling risks against data, distribution, or protocol moats.",
    gapZh: "需正面回应垂直大厂免费自带同类功能时的差异化防线。",
    gapEn:
      "Address directly how the product defends against bundled offerings from incumbent platforms.",
  },
  {
    id: 6,
    en: "Team & Governance",
    zh: "核心团队与治理",
    score: 86,
    checkZh: "评估创始人行业积淀、技术/商业互补度及核心股权治理清晰度。",
    checkEn:
      "Evaluates founder-market fit, technical/commercial complementarity, and cap-table governance clarity.",
    gapZh: "建议明确全职核心研发配置及关键岗位到位时间表。",
    gapEn:
      "Clarify full-time core engineering commitment and key hiring milestones.",
  },
  {
    id: 7,
    en: "Traction & Execution",
    zh: "进展与执行数据",
    score: 72,
    checkZh: "交叉核验已签约客户、POC 转化率、留存曲线与交付周期。",
    checkEn:
      "Cross-checks signed contracts, POC conversion rates, retention curves, and delivery timelines.",
    gapZh: "优先补充 2–3 个可核查付费试点案例及回款节点。",
    gapEn:
      "Prioritize adding 2–3 verifiable paid pilot case studies with collection milestones.",
  },
  {
    id: 8,
    en: "Fundraising & Use of Funds",
    zh: "融资与资金用途",
    score: 83,
    checkZh: "检验本轮估值预期、18 个月现金跑道与下一轮里程碑匹配度。",
    checkEn:
      "Checks target round valuation, 18-month runway discipline, and alignment with next-round milestones.",
    gapZh: "建议将资金分配直接映射到可量化的 ARR / 客户里程碑。",
    gapEn:
      "Tie each budget bucket directly to measurable ARR and customer acquisition milestones.",
  },
];

const FLYWHEEL = [
  {
    n: "01",
    zh: "创业者一次提交 BP",
    en: "Founders fill the BP once",
  },
  {
    n: "02",
    zh: "机构直接调阅与结构化评估",
    en: "Investors consume it directly",
  },
  {
    n: "03",
    zh: "更精准行业基准吸引双方",
    en: "Better benchmarks attract both sides",
  },
  {
    n: "04",
    zh: "交割结果持续校准估值库",
    en: "Deal outcomes refine valuation benchmarks",
  },
];

export default function InvestmentSolutionPage() {
  const { lang, localizePath } = useLang();
  const isEn = lang === "en";

  const [activeDimId, setActiveDimId] = useState<number>(BP_DIMENSIONS[0].id);
  const activeDim =
    BP_DIMENSIONS.find((d) => d.id === activeDimId) || BP_DIMENSIONS[0];

  const [arrMillion, setArrMillion] = useState<number>(12);
  const [growthPct, setGrowthPct] = useState<number>(85);
  const [compsMultiple, setCompsMultiple] = useState<number>(9);

  const valuation = useMemo(() => {
    const dcf = Math.round(arrMillion * (4.5 + growthPct / 22));
    const comps = Math.round(arrMillion * compsMultiple);
    const vcMethod = Math.round(
      arrMillion * (1 + growthPct / 100) * 3.8 + arrMillion * 2.2,
    );
    const values = [dcf, comps, vcMethod];
    const low = Math.round(Math.min(...values) * 0.95);
    const high = Math.round(Math.max(...values) * 1.05);
    const mid = Math.round((dcf + comps + vcMethod) / 3);
    return { dcf, comps, vcMethod, low, high, mid };
  }, [arrMillion, growthPct, compsMultiple]);

  const avgBpScore = Math.round(
    BP_DIMENSIONS.reduce((acc, d) => acc + d.score, 0) / BP_DIMENSIONS.length,
  );
  const currency = isEn ? "$" : "¥";

  return (
    <>
      <PortalHeader
        subtitleZh="ACI-IM · 投融资 BP 体检与估值引擎"
        subtitleEn="ACI-IM · PE/VC BP Audit & Valuation"
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-7">
        {/* 面包屑 */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link href={localizePath("/")} className="hover:text-ink-900">
              {isEn ? "Portal" : "总览"}
            </Link>
            <span>/</span>
            <Link href={localizePath("/solutions")} className="hover:text-ink-900">
              {isEn ? "Services" : "行业服务"}
            </Link>
            <span>/</span>
            <span className="text-ink-900 font-medium">ACI-IM</span>
          </div>
          <Link
            href={localizePath("/solutions")}
            className="text-brand-700 hover:underline font-medium"
          >
            ← {isEn ? "All Services" : "返回服务目录"}
          </Link>
        </div>

        {/* 顶部标题卡 */}
        <section className="bg-ink-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
              VERTICAL 01 · ACI-IM · MVP TWO HIGHEST-VALUE MODULES
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1.5">
              {isEn
                ? "Agentic Investment SaaS: BP Readiness & Valuation Range"
                : "一级市场投融资：BP 八维体检与三法估值引擎"}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {isEn
                ? "Ship two highest-value modules first: turn a rough pitch deck into an investor-ready document via 8-dimension auditing, and triangulate a defensible valuation range before IC review."
                : "先落两个最高价值 MVP 模块：通过八维度自动体检帮项目方补齐 BP 缺失项，并通过 DCF / Comps / VC Method 三法交叉测算可辩护估值区间，降低投委会初筛成本。"}
            </p>
          </div>
          <span className="text-xs bg-white/10 border border-white/20 text-cyan-200 px-3.5 py-2 rounded-xl self-start lg:self-center shrink-0">
            {isEn ? "Interactive Pilot Prototype" : "可交互试点原型"}
          </span>
        </section>

        {/* 数据飞轮条 */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {FLYWHEEL.map((step) => (
            <div
              key={step.n}
              className="bg-white rounded-xl border border-slate-200 p-4"
            >
              <div className="font-mono text-xs text-brand-700 font-bold">
                STEP {step.n}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-ink-900 mt-1">
                {isEn ? step.en : step.zh}
              </div>
            </div>
          ))}
        </section>

        {/* 核心双模块 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* 左：Module 1 BP 8维度 */}
          <section className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-mono text-slate-400">
                  MODULE 1 · BP READINESS CHECK
                </div>
                <h2 className="font-bold text-ink-900">
                  {isEn
                    ? "Eight-Dimension Audit (Click to Inspect)"
                    : "八维度投前就绪度审计（点击查看审查细项）"}
                </h2>
              </div>
              <div className="text-right">
                <div className="text-[10px] text-slate-400">
                  {isEn ? "Sample Score" : "示例综合分"}
                </div>
                <div className="text-xl font-bold text-brand-700 font-mono">
                  {avgBpScore}/100
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BP_DIMENSIONS.map((d) => {
                const active = d.id === activeDim.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setActiveDimId(d.id)}
                    className={`text-left rounded-xl border p-3 transition flex items-center justify-between gap-2 ${
                      active
                        ? "border-brand-600 bg-brand-50/70"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-ink-900 truncate">
                        {d.id}. {isEn ? d.en : d.zh}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {isEn ? d.zh : d.en}
                      </div>
                    </div>
                    <span
                      className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                        d.score >= 82
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {d.score}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <div className="text-xs font-bold text-ink-900">
                {isEn
                  ? `Dimension ${activeDim.id}: ${activeDim.en}`
                  : `维度 ${activeDim.id}：${activeDim.zh}（${activeDim.en}）`}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <b>{isEn ? "Agent Audit Criteria: " : "Agent 审查标准："}</b>
                {isEn ? activeDim.checkEn : activeDim.checkZh}
              </p>
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                <b>
                  {isEn ? "Automated Gap Feedback: " : "自动反馈补齐建议："}
                </b>
                {isEn ? activeDim.gapEn : activeDim.gapZh}
              </p>
            </div>
          </section>

          {/* 右：Module 2 三法估值 + 合规门禁 */}
          <aside className="lg:col-span-5 space-y-5">
            <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div>
                <div className="text-[11px] font-mono text-slate-400">
                  MODULE 2 · VALUATION RANGE ESTIMATION
                </div>
                <h2 className="font-bold text-ink-900">
                  {isEn
                    ? "Three-Method Valuation Triangulation"
                    : "三法交叉估值区间模拟器"}
                </h2>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-600">
                      {isEn ? "Annual Revenue / ARR" : "当前年营收 / ARR"}
                    </span>
                    <span className="font-mono font-semibold text-ink-900">
                      {currency}
                      {arrMillion}M
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2}
                    max={50}
                    value={arrMillion}
                    onChange={(e) => setArrMillion(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-600">
                      {isEn ? "YoY Growth Rate" : "年化增长率"}
                    </span>
                    <span className="font-mono font-semibold text-ink-900">
                      {growthPct}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={200}
                    step={5}
                    value={growthPct}
                    onChange={(e) => setGrowthPct(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-slate-600">
                      {isEn ? "Comparable PS Multiple" : "可比公司 PS 倍数"}
                    </span>
                    <span className="font-mono font-semibold text-ink-900">
                      {compsMultiple}x
                    </span>
                  </div>
                  <input
                    type="range"
                    min={4}
                    max={18}
                    value={compsMultiple}
                    onChange={(e) => setCompsMultiple(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <div className="text-[10px] text-slate-500">DCF</div>
                  <div className="font-mono font-bold text-sm text-ink-900 mt-0.5">
                    {currency}
                    {valuation.dcf}M
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <div className="text-[10px] text-slate-500">Comps</div>
                  <div className="font-mono font-bold text-sm text-ink-900 mt-0.5">
                    {currency}
                    {valuation.comps}M
                  </div>
                </div>
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-2.5">
                  <div className="text-[10px] text-slate-500">VC Method</div>
                  <div className="font-mono font-bold text-sm text-ink-900 mt-0.5">
                    {currency}
                    {valuation.vcMethod}M
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-ink-900 text-white p-4">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>
                    {isEn ? "Defensible Range" : "可辩护估值区间"}
                  </span>
                  <span className="font-mono text-cyan-300">
                    {isEn ? "Mid" : "中枢"} {currency}
                    {valuation.mid}M
                  </span>
                </div>
                <div className="text-xl font-bold font-mono mt-1">
                  {currency}
                  {valuation.low}M – {currency}
                  {valuation.high}M
                </div>
              </div>
            </section>

            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 flex gap-3 items-start">
              <i className="fa fa-lock text-rose-600 mt-0.5" />
              <div className="text-xs text-rose-900 leading-relaxed">
                <b>
                  {isEn ? "Compliance Precondition: " : "上线前置合规门禁："}
                </b>
                {isEn
                  ? "BP confidentiality, strict multi-tenant permission isolation, and access audit logs must be designed in before production launch."
                  : "商业计划书机密性保护、机构多租户数据隔离与访问审计日志必须在正式上线前内建完成，严禁跨基金泄露项目资料。"}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <PortalFooter />
    </>
  );
}
