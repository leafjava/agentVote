import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "企业知识库怎么建 · ACILES",
  description:
    "内部预览：Wiki、RAG 与企业智能体如何让 AI 找得到、看得懂、答得准。本页不在门户导航中展示。",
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
