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
    titleZh: "Investment Appraisal 投融资分析",
    titleEn: "Investment Appraisal",
    descZh:
      "面向一级市场投融资，智能体执行 BP 八维战略 + DCF/Comps/VC 交叉估值分析，内建机密性与多租户隔离前置门禁。",
    descEn:
      "For primary-market PE/VC deals: agents execute 8-dimension strategic BP audits plus DCF / Comps / VC Method cross-valuation with tenant isolation built in.",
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
    ctaZh: "进入投融资服务",
    ctaEn: "Open Investment Service",
  },
  {
    code: "VERTICAL 02 · LEGAL SERVICE",
    href: "/solutions/legal",
    icon: "fa-balance-scale",
    badgeZh: "联合试点架构",
    badgeEn: "Pilot Blueprint",
    badgeClass: "bg-teal-100 text-teal-800",
    titleZh: "Legal Service 法律服务",
    titleEn: "Legal Service",
    descZh:
      "从降本增效、知识资产沉淀、案源转化以及风控合规四个维度为律所建立竞争壁垒，提供私有化法律智能体搭建与运营服务。",
    descEn:
      "Builds competitive moats for law firms across efficiency, knowledge asset capture, client conversion, and proactive risk compliance via private Legal AI Agents.",
    bulletsZh: [
      "法律检索、类案分析与基础文书风险预审",
      "内部卷宗脱敏入库、权限隔离与向量检索",
      "四步私有化搭建与混合 RAG 审计交付闭环",
    ],
    bulletsEn: [
      "Statutory & precedent research plus clause risk pre-review",
      "Redacted internal matter indexing with strict access control",
      "4-step private deployment & cited hybrid RAG delivery",
    ],
    ctaZh: "进入 Legal SaaS 服务",
    ctaEn: "Open Legal SaaS Service",
  },
  {
    code: "VERTICAL 03 · GREEN FINANCE",
    href: "/solutions/carbon",
    icon: "fa-leaf",
    badgeZh: "绿色园区联合试点",
    badgeEn: "Pilot Blueprint",
    badgeClass: "bg-emerald-100 text-emerald-700",
    titleZh: "Green Finance 绿色金融",
    titleEn: "Green Finance",
    descZh:
      "应用量化金融分析碳排及能耗数据构建绿色园区、高耗能企业、智慧城市/数据中心可持续决策闭环。",
    descEn:
      "Applies quantitative finance to carbon and energy telemetry across green industrial parks, heavy industry, smart cities, and data centers.",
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
    ctaZh: "进入绿色金融引擎",
    ctaEn: "Open Green Finance Engine",
  },
  {
    code: "ECOSYSTEM · OPEN SKILL",
    href: "/solutions/ecosystem",
    icon: "fa-plug",
    badgeZh: "开放接入",
    badgeEn: "Open Protocol",
    badgeClass: "bg-slate-200 text-slate-700",
    titleZh: "开发者生态",
    titleEn: "Developer Ecosystem",
    descZh:
      "开发者、黑客松团队、竞赛组织通过标准技能 Skill.md 接入参与公开评测、协作与交易，平台保持纯协议定位。",
    descEn:
      "Developers, hackathon teams, and competition organizers connect via standard Skill.md protocols for public benchmarking, collaboration, and exchange.",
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
    ctaZh: "接入生态",
    ctaEn: "Join Ecosystem",
  },
];

export default function SolutionsIndexPage() {
  const { lang, localizePath } = useLang();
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
            href={localizePath("/")}
            className="text-xs border border-white/20 hover:border-white/40 text-white rounded-xl px-4 py-2.5 self-start md:self-center shrink-0 transition"
          >
            ← {isEn ? "Back to Portal" : "返回门户首页"}
          </Link>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {VERTICALS.map((v) => (
            <Link
              key={v.href}
              href={localizePath(v.href)}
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
