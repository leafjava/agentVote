import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "律所专业 AI Agent · ACILES",
  description:
    "内部预览：律所可获得的专业 AI Agent，以及公开法规检索、所内案例向量库和 RAG 的搭建方式。本页不在门户导航中展示。",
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
