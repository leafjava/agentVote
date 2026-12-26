import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal Service 法律服务 · 法律智能体 Legal AI Agent · ACILES",
  description:
    "法律智能体 Legal AI Agent 专业搭建与运营服务：覆盖法律检索、文书预审、知识沉淀、案源筛选及私有化 RAG 架构。",
};

export default function DvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
