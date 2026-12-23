import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "协助律所搭建智能体服务 · ACILES",
  description:
    "内部预览：如何帮法律服务公司搭建 Agent，接入公开资料，把内部案例做成向量库，并支持 RAG。本页不在门户导航中展示。",
  robots: {
    index: false,
    follow: false,
  },
};

export default function DvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
