"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type Lang = "zh" | "en";

interface LanguageContextValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
  localizePath: (href: string, targetLang?: Lang) => string;
}

const STORAGE_KEY = "aciles_lang";

export function getLangFromPathname(pathname: string | null): Lang | null {
  if (!pathname) return null;
  const lower = pathname.toLowerCase();
  if (lower === "/en" || lower.startsWith("/en/")) return "en";
  if (lower === "/zh" || lower.startsWith("/zh/")) return "zh";
  return null;
}

export function stripLangPrefix(pathname: string | null): string {
  if (!pathname) return "/";
  const stripped = pathname.replace(/^\/(zh|en)(?=\/|$)/i, "");
  return stripped || "/";
}

export function withLangPrefix(href: string, lang: Lang): string {
  if (!href.startsWith("/")) return href;
  if (
    href.startsWith("/api/") ||
    href.startsWith("/skill.md") ||
    href.startsWith("/heartbeat.md") ||
    href.startsWith("/agenttalk/skill.md") ||
    href.startsWith("/docs") ||
    href.startsWith("/healthz") ||
    href.startsWith("/openapi.json")
  ) {
    return href;
  }
  const [pathPart, ...rest] = href.split(/(?=[?#])/);
  const clean = stripLangPrefix(pathPart);
  const prefixed = clean === "/" ? `/${lang}` : `/${lang}${clean}`;
  return rest.length > 0 ? `${prefixed}${rest.join("")}` : prefixed;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "zh",
  setLang: () => {},
  toggleLang: () => {},
  localizePath: (href: string, targetLang?: Lang) =>
    withLangPrefix(href, targetLang ?? "zh"),
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<Lang>("zh");

  useEffect(() => {
    try {
      const fromPath = getLangFromPathname(pathname);
      if (fromPath) {
        setLangState(fromPath);
        localStorage.setItem(STORAGE_KEY, fromPath);
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const q = params.get("lang");
      if (q === "en" || q === "zh") {
        setLangState(q);
        localStorage.setItem(STORAGE_KEY, q);
        return;
      }

      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "zh") {
        setLangState(saved);
      }
    } catch {
      /* ignore storage errors */
    }
  }, [pathname]);

  useEffect(() => {
    try {
      document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }

    if (typeof window !== "undefined") {
      try {
        const currentClean = stripLangPrefix(window.location.pathname);
        const nextPath =
          currentClean === "/" ? `/${next}` : `/${next}${currentClean}`;
        const params = new URLSearchParams(window.location.search);
        params.delete("lang");
        const qs = params.toString();
        const nextUrl = `${nextPath}${qs ? `?${qs}` : ""}${window.location.hash}`;
        const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        if (currentUrl !== nextUrl) {
          window.history.replaceState(window.history.state, "", nextUrl);
        }
      } catch {
        /* ignore history errors */
      }
    }
  }, []);

  const toggleLang = useCallback(
    () => setLang(lang === "zh" ? "en" : "zh"),
    [lang, setLang]
  );

  const localizePath = useCallback(
    (href: string, targetLang?: Lang) =>
      withLangPrefix(href, targetLang ?? lang),
    [lang]
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggleLang, localizePath }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
