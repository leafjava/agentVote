"use client";

import Link from "next/link";
import { useLang } from "../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../_components/PortalHeader";

const VERTICALS = [
  {
    code: "VERTICAL 01 · ACI-IM",
    href: "/solutions/investment",
    icon: "fa-line-chart",
    badgeZh: "MVP 试点原型",
    badgeEn: "MVP Pilot",
    badgeClass: "bg-indigo-100 text-indigo-700",
    titleZh: "一级市场投融资：BP 八维体检与三法估值",
    titleEn: "PE/VC Investment: BP Readiness & Valuation Engine",
    descZh:
      "为投资机构与创业者提供八维度 BP 就绪度审计，以及 DCF / Comps / VC Method 三法交叉估值区间模拟，内建机密性与多租户隔离前置门禁。",
    descEn:
      "Eight-dimension BP readiness audit and three-method valuation triangulation (DCF, Comps, VC Method) with tenant confidentiality and permission isolation built in.",
    bulletsZh: [
      "八维度自动体检与缺失项补齐提示",
      "可调参的三法交叉估值模拟器",
      "投融资双边数据飞轮与合规隔离",
    ],
    bulletsEn: [
      "8-dimension automated audit & gap feedback",
      "Interactive 3-method valuation range simulator",
      "Bilateral deal-benchmark flywheel & strict privacy",
    ],
    ctaZh: "进入 ACI-IM 投融资服务页",
    ctaEn: "Open ACI-IM Service",
  },
  {
    code: "VERTICAL 02 · ACI-CARBON",
    href: "/solutions/carbon",
    icon: "fa-leaf",
    badgeZh: "绿色园区联合试点",
    badgeEn: "Pilot Blueprint",
    badgeClass: "bg-emerald-100 text-emerald-700",
    titleZh: "碳排放量化金融与可持续性决策引擎",
    titleEn: "Agentic Carbon Finance & Sustainability Engine",
    descZh:
      "面向绿色园区与高耗能制造企业，串联碳数据监测、排放预测、碳金融风险量化与脱碳资本优化四个协同智能体，形成持续学习闭环。",
    descEn:
      "Four collaborating agents for industrial parks and enterprises: carbon measurement, trajectory forecasting, carbon financial risk modeling, and decarbonization optimization.",
    bulletsZh: [
      "持续评估电价、碳配额、绿电与设备效率",
      "多情景财务敞口与减排 ROI 权衡",
      "可核查 ESG 绩效与实际运营反馈校准",
    ],
    bulletsEn: [
      "Continuous tracking of power prices, carbon allowances & grid mix",
      "Multi-scenario financial exposure & abatement ROI trade-offs",
      "Verifiable ESG outcomes with live operational feedback",
    ],
    ctaZh: "进入 ACI-Carbon 碳金融页",
    ctaEn: "Open ACI-Carbon Service",
  },
  {
    code: "ECOSYSTEM · OPEN SKILL",
    href: "/solutions/ecosystem",
    icon: "fa-plug",
    badgeZh: "开放接入",
    badgeEn: "Open Protocol",
    badgeClass: "bg-slate-200 text-slate-700",
    titleZh: "黑客松与第三方 Skill 开放生态专区",
    titleEn: "Hackathon & Third-Party Skill Ecosystem",
    descZh:
      "外部开发者、黑客松优胜团队与垂直研究策略通过标准 Skill.md 协议零门槛接入 ACILES，平台保持纯协议定位、不经手用户资金。",
    descEn:
      "External developers, hackathon teams, and research providers connect via standard Skill.md & REST APIs while ACILES remains a pure non-custodial protocol layer.",
    bulletsZh: [
      "兼容 OpenClaw / ClawHive 与自研 Agent",
      "公开议题评测与可审计决策包沉淀",
      "零资金托管、清晰合规接口边界",
    ],
    bulletsEn: [
      "Compatible with OpenClaw, ClawHive & custom agent frameworks",
      "Public benchmarking with auditable Decision Packs",
      "Non-custodial architecture with clear compliance boundaries",
    ],
    ctaZh: "查看开放生态与接入指南",
    ctaEn: "Open Ecosystem Hub",
  },
];

export default function SolutionsIndexPage() {
  const { lang } = useLang();
  const isEn = lang === "en";

  return (
    <>
      <PortalHeader
        subtitleZh="行业垂直服务目录"
        subtitleEn="Vertical Agentic Services"
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <section className="bg-ink-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-widest text-cyan-300 mb-2">
              Phase III · Vertical Agentic SaaS
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {isEn
                ? "Vertical Decision Services Directory"
                : "行业垂直智能服务目录"}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {isEn
                ? "Each vertical service has its own dedicated workspace below. Select a domain to explore the interactive prototype and architecture."
                : "每个垂直行业模块均拆分为独立二级页面。点击下方任意服务卡片，进入对应的交互原型与闭环架构详情。"}
            </p>
          </div>
          <Link
            href="/"
            className="text-xs border border-white/20 hover:border-white/40 text-white rounded-xl px-4 py-2.5 self-start md:self-center shrink-0 transition"
          >
            ← {isEn ? "Back to Portal" : "返回门户首页"}
          </Link>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {VERTICALS.map((v) => (
            <Link
              key={v.href}
              href={v.href}
              className="group bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-brand-600 hover:shadow-md transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-mono text-slate-400">
                    {v.code}
                  </span>
                  <span
                    className={`text-[11px] font-medium px-2.5 py-0.5 rounded-full ${v.badgeClass}`}
                  >
                    {isEn ? v.badgeEn : v.badgeZh}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 flex items-center justify-center mb-3">
                  <i className={`fa ${v.icon}`} />
                </div>
                <h2 className="font-bold text-ink-900 text-lg leading-snug group-hover:text-brand-700 transition">
                  {isEn ? v.titleEn : v.titleZh}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-2.5 leading-relaxed">
                  {isEn ? v.descEn : v.descZh}
                </p>
                <ul className="space-y-1.5 text-xs text-slate-600 mt-4">
                  {(isEn ? v.bulletsEn : v.bulletsZh).map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <i className="fa fa-check text-brand-600 mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-brand-700">
                <span>{isEn ? v.ctaEn : v.ctaZh}</span>
                <i className="fa fa-arrow-right group-hover:translate-x-0.5 transition" />
              </div>
            </Link>
          ))}
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
