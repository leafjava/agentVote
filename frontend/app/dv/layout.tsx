import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "律所法律服务 Agent 草稿 · ACILES",
  description:
    "内部预览：给律所的私有法律服务助手。资料留在客户环境，公开法规做检索，内部案例进 RAG。本页不在门户导航中展示。",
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
