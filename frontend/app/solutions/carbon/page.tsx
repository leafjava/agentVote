"use client";

import Link from "next/link";
import { useLang } from "../../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../../_components/PortalHeader";

const CARBON_AGENTS = [
  {
    step: "01",
    en: "Carbon Data Agents",
    zh: "碳数据监测智能体",
    icon: "fa-database",
    descZh:
      "持续接入园区能耗、实时电价、绿电可用率、设备效率与供应链排放因子，自动核验碳排放基线。",
    descEn:
      "Continuously ingests electricity tariffs, carbon allowance prices, renewable availability, equipment efficiency, and supply-chain emissions to measure and verify baselines.",
  },
  {
    step: "02",
    en: "Forecasting Agents",
    zh: "排放轨迹预测智能体",
    icon: "fa-line-chart",
    descZh:
      "结合生产排程与负荷波动动态重算年度排放轨迹，提前识别超排风险窗口与合规缺口。",
    descEn:
      "Recalculates projected annual emissions trajectories dynamically as production schedules and grid carbon intensity shift.",
  },
  {
    step: "03",
    en: "Quant Finance Agents",
    zh: "碳金融量化智能体",
    icon: "fa-calculator",
    descZh:
      "在多组碳价情景下量化企业财务敞口，测算绿色信贷、碳资产收益与资本支出回报。",
    descEn:
      "Models potential financial exposure across carbon pricing scenarios and evaluates green financing and capital allocation opportunities.",
  },
  {
    step: "04",
    en: "Optimization Agents",
    zh: "脱碳优化决策智能体",
    icon: "fa-leaf",
    descZh:
      "在减排目标与资金回报间进行多目标优化，比较能效改造、储能与绿电采购方案并请求执行授权。",
    descEn:
      "Runs multi-objective optimization across energy efficiency, renewable procurement, and storage to recommend capital-efficient interventions.",
  },
];

const SIGNALS = [
  { zh: "实时电价波动", en: "Electricity Tariffs" },
  { zh: "碳配额市场价格", en: "Carbon Allowance Pricing" },
  { zh: "园区生产负荷需求", en: "Production Requirements" },
  { zh: "可再生能源可用率", en: "Renewable Availability" },
  { zh: "区域电网碳排强度", en: "Grid Carbon Intensity" },
  { zh: "关键设备能效指标", en: "Equipment Efficiency" },
  { zh: "供应链上下游排放", en: "Supply Chain Emissions" },
];

export default function CarbonSolutionPage() {
  const { lang, localizePath } = useLang();
  const isEn = lang === "en";

  return (
    <>
      <PortalHeader
        subtitleZh="Green Finance · 绿色金融与碳排放决策引擎"
        subtitleEn="Green Finance · Carbon & Sustainability Engine"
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
            <span className="text-ink-900 font-medium">ACI-Carbon</span>
          </div>
          <Link
            href={localizePath("/solutions")}
            className="text-brand-700 hover:underline font-medium"
          >
            ← {isEn ? "All Services" : "返回服务目录"}
          </Link>
        </div>

        {/* 顶部标题 */}
        <section className="bg-emerald-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-300">
              VERTICAL 03 · ACI-CARBON · CLOSED-LOOP ENGINE
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold mt-1.5">
              {isEn
                ? "Agentic Carbon Finance & Sustainability Engine"
                : "碳排放量化金融与可持续性决策引擎"}
            </h1>
            <p className="text-sm text-emerald-100/85 mt-2 leading-relaxed">
              {isEn
                ? "An AI-driven carbon intelligence and capital allocation loop that continuously measures emissions, forecasts carbon exposure, models financial trade-offs, and feeds verified outcomes back into the model."
                : "面向绿色园区与高耗能制造企业，持续测量排放、预测碳敞口、量化财务与运营权衡，并将实际减排监测结果回流校准预测模型。"}
            </p>
          </div>
          <span className="text-xs bg-white/10 border border-white/20 text-emerald-200 px-3.5 py-2 rounded-xl self-start lg:self-center shrink-0">
            {isEn
              ? "University & Green Park Pilot Architecture"
              : "高校与绿色园区联合试点架构"}
          </span>
        </section>

        {/* 持续评估变量 */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5">
          <div className="text-xs font-semibold text-ink-900 mb-3">
            {isEn
              ? "Continuous Telemetry & Market Signals Evaluated:"
              : "系统持续评估的 7 类实时信号："}
          </div>
          <div className="flex flex-wrap gap-2">
            {SIGNALS.map((s) => (
              <span
                key={s.en}
                className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full px-3 py-1"
              >
                {isEn ? s.en : s.zh}
              </span>
            ))}
          </div>
        </section>

        {/* 四个协同智能体 */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {CARBON_AGENTS.map((a) => (
            <article
              key={a.step}
              className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <i className={`fa ${a.icon}`} />
                </span>
                <span className="font-mono text-xs text-slate-400">
                  AGENT {a.step}
                </span>
              </div>
              <div>
                <h2 className="font-bold text-sm text-ink-900">
                  {isEn ? a.en : a.zh}
                </h2>
                <div className="text-[11px] text-slate-400">
                  {isEn ? a.zh : a.en}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isEn ? a.descEn : a.descZh}
              </p>
            </article>
          ))}
        </section>

        {/* 自主碳决策引擎 & 三大产出 */}
        <section className="bg-ink-900 text-white rounded-2xl p-6 space-y-5">
          <div className="text-center border-b border-white/10 pb-5">
            <div className="text-xs font-mono text-emerald-300 uppercase tracking-widest">
              Autonomous Carbon Decision Engine
            </div>
            <h2 className="text-xl font-bold mt-1">
              {isEn
                ? "Multi-Objective Optimization · Risk Management · Capital Allocation"
                : "自主碳决策引擎：多目标优化 · 风险管理 · 资本配置"}
            </h2>
            <p className="text-xs text-slate-400 mt-1.5">
              {isEn
                ? "A continuous feedback loop between measurement, prediction, financial decisions, and verified operational execution."
                : "衡量、预测、财务决策与运营执行之间形成持续校准的闭环反馈。"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <div className="text-xs text-emerald-300 font-mono">
                OUTCOME 01 · LOWER CO₂
              </div>
              <div className="font-bold text-base mt-1">
                {isEn ? "Measurable Emissions Reduction" : "降低 CO₂ 排放强度"}
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                {isEn
                  ? "Identify the highest-impact decarbonization levers per dollar deployed across equipment and grid procurement."
                  : "持续跟踪设备效率与绿电比例，定位单位资金减排效率最高的干预动作。"}
              </p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <div className="text-xs text-emerald-300 font-mono">
                OUTCOME 02 · HIGHER ROI
              </div>
              <div className="font-bold text-base mt-1">
                {isEn ? "Improved Capital Efficiency" : "提升脱碳资本回报率"}
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                {isEn
                  ? "Quantify financial exposure across carbon allowance and tariff volatility before committing capex."
                  : "在电价波动与碳配额价格变动中量化财务敞口，避免低效环保投入。"}
              </p>
            </div>
            <div className="rounded-xl bg-white/5 border border-white/10 p-4">
              <div className="text-xs text-emerald-300 font-mono">
                OUTCOME 03 · ESG IMPACT
              </div>
              <div className="font-bold text-base mt-1">
                {isEn ? "Verifiable ESG Performance" : "可核验 ESG 绩效与融资背书"}
              </div>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                {isEn
                  ? "Enable investors and lenders to evaluate green projects on both financial returns and verified environmental outcomes."
                  : "结合实际运营监测数据持续回流校准，辅助机构基于真实环境成果评估绿色项目融资资质。"}
              </p>
            </div>
          </div>
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
