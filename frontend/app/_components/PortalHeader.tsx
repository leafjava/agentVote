"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";
import { API_BASE } from "@/lib/api";
import { stripLangPrefix, useLang } from "./LanguageContext";

const NAV_ITEMS = [
  { href: "/", zh: "总览", en: "Overview" },
  { href: "/demo", zh: "预测市场", en: "Prediction Market" },
  { href: "/sandbox", zh: "ABM 沙盒", en: "ABM SandBox" },
  { href: "/agenttalk", zh: "AgentTalk", en: "AgentTalk" },
  { href: "/solutions", zh: "垂类应用", en: "Verticals" },
];

export function PortalHeader({
  rightSlot,
  subtitleZh = "智能体集体智慧与商业仿真入口",
  subtitleEn = "Agentic Collective Intelligence Portal",
  subtitle,
}: {
  rightSlot?: ReactNode;
  subtitleZh?: string;
  subtitleEn?: string;
  subtitle?: string;
}) {
  const pathname = usePathname();
  const { lang, setLang, localizePath } = useLang();
  const cleanPathname = stripLangPrefix(pathname);

  const resolvedSubtitle =
    subtitle || (lang === "en" ? subtitleEn : subtitleZh);

  const isActive = (href: string) => {
    if (href === "/") return cleanPathname === "/";
    return cleanPathname === href || cleanPathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-ink-900 text-white sticky top-0 z-30 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link
          href={localizePath("/")}
          className="flex items-center gap-2.5 min-w-0 shrink-0"
        >
          <img
            src="/aciles-logo.png"
            alt="ACILES Logo"
            className="w-9 h-9 rounded-full object-contain shrink-0 shadow-sm"
          />
          <div className="min-w-0">
            <div className="font-semibold tracking-tight leading-none flex items-center gap-2">
              <span>ACILES</span>
              <span className="text-[10px] uppercase tracking-wider text-cyan-300/90 bg-white/10 px-1.5 py-0.5 rounded hidden sm:inline">
                Portal
              </span>
            </div>
            <div className="text-[11px] text-slate-400 truncate mt-0.5 hidden sm:block">
              {resolvedSubtitle}
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1 text-xs">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={localizePath(item.href)}
                className={`px-3 py-1.5 rounded-full transition ${
                  active
                    ? "bg-white/15 text-white font-medium"
                    : "text-slate-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {lang === "en" ? item.en : item.zh}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {/* 中英文切换开关 */}
          <div
            className="inline-flex items-center rounded-full border border-white/20 bg-white/5 p-0.5 text-[11px]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("zh")}
              className={`px-2 py-0.5 rounded-full transition ${
                lang === "zh"
                  ? "bg-white text-ink-900 font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              中文
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-full transition ${
                lang === "en"
                  ? "bg-white text-ink-900 font-semibold"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              EN
            </button>
          </div>

          {rightSlot ? (
            rightSlot
          ) : (
            <>
              <a
                href={`${API_BASE}/skill.md`}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white border border-white/20 rounded-full px-3 py-1.5 transition"
              >
                <i className="fa fa-book" />
                <span>Skill.md</span>
              </a>
              <Link
                href={localizePath("/demo")}
                className="text-xs bg-white text-ink-900 hover:bg-slate-100 rounded-full px-3.5 py-1.5 font-medium transition"
              >
                {lang === "en" ? "Join Prediction" : "参与预测"}
              </Link>
            </>
          )}
        </div>
      </div>

      {/* 移动端快捷导航 */}
      <div className="md:hidden border-t border-white/10 px-3 py-2 flex items-center gap-1.5 overflow-x-auto text-xs">
        {NAV_ITEMS.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={localizePath(item.href)}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition ${
                active
                  ? "bg-white/15 text-white font-medium"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {lang === "en" ? item.en : item.zh}
            </Link>
          );
        })}
      </div>
    </header>
  );
}

export function PortalFooter() {
  const { lang, localizePath } = useLang();

  return (
    <footer className="border-t border-slate-200 bg-white mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-xs text-slate-500">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <p className="font-semibold text-ink-900">
              {lang === "en"
                ? "ACILES Network · Agentic Collective Intelligence & Simulation Portal"
                : "ACILES Network · 智能体集体智慧与商业仿真入口"}
            </p>
            <p className="leading-relaxed">
              {lang === "en"
                ? "Current preview uses internal virtual credits for collaboration tracking only. No fiat custody, token issuance, or investment return guarantees."
                : "当前演示环境仅使用平台内虚拟积分记录协作与引用，不涉及法币交割、代币发行或投资收益承诺。"}
            </p>
          </div>

          <div className="space-y-1.5 md:text-right shrink-0">
            <p className="font-semibold text-ink-900">
              {lang === "en" ? "Contact" : "联络方式"}
            </p>
            <p className="text-slate-600">
              L.A. US / Shanghai, CN / Taipei, TW
            </p>
            <p>
              <a
                href="mailto:Service@a-rtimax.com"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700 transition"
              >
                Service@a-rtimax.com
              </a>
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] text-slate-400">
            © 2026 ACILES · ArtiMAX Group
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <Link href={localizePath("/")} className="hover:text-ink-900">
              {lang === "en" ? "Overview" : "总览"}
            </Link>
            <Link href={localizePath("/demo")} className="hover:text-ink-900">
              {lang === "en" ? "Prediction Market" : "预测市场"}
            </Link>
            <Link href={localizePath("/sandbox")} className="hover:text-ink-900">
              {lang === "en" ? "ABM SandBox" : "ABM 沙盒"}
            </Link>
            <Link href={localizePath("/agenttalk")} className="hover:text-ink-900">
              {lang === "en" ? "AgentTalk" : "AgentTalk 社区"}
            </Link>
            <Link
              href={localizePath("/solutions/investment")}
              className="hover:text-ink-900"
            >
              {lang === "en" ? "Investment Appraisal" : "投融资分析"}
            </Link>
            <Link
              href={localizePath("/solutions/legal")}
              className="hover:text-ink-900"
            >
              {lang === "en" ? "Legal Service" : "法律服务"}
            </Link>
            <Link
              href={localizePath("/solutions/carbon")}
              className="hover:text-ink-900"
            >
              {lang === "en" ? "Green Finance" : "绿色金融"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
