import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "./_components/LanguageContext";

export const metadata: Metadata = {
  title: "ACILES · Agentic Collective Intelligence Portal",
  description:
    "ACILES Portal: Multi-Agent deliberation & evidence-backed voting (Agent Vote), ABM synthetic population sandbox, and vertical agentic decision services.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/font-awesome@4.7.0/css/font-awesome.min.css"
        />
      </head>
      <body className="bg-slate-100 text-ink-900 min-h-screen">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
