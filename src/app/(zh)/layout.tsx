import type { Metadata } from "next";

import { ogImage } from "@/lib/og";
import "../globals.css";
import "katex/dist/katex.min.css";

import { SiteShell } from "@/components/layout/site-shell";
import { SITE_URL } from "@/i18n/config";

const title = "郭昕育 Xinyu Guo — AI 研究者与 AI 原生开发者";
const description = "郭昕育，耶鲁大学博士后研究员，研究 AI 与基因组学。这里收录了我的论文、开源工具和创意项目。";
const preview = ogImage({ title: "郭昕育 Xinyu Guo", kicker: "xinyuguo.com", sub: "耶鲁大学 · AI 与基因组学 · 创意开发" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: "%s | 郭昕育 Xinyu Guo",
  },
  description,
  keywords: [
    "郭昕育",
    "Xinyu Guo",
    "计算生物学",
    "生物信息学",
    "基因组学",
    "机器学习",
    "单细胞",
    "空间转录组",
    "耶鲁大学",
    "基础模型",
    "AI 智能体",
    "大语言模型",
    "AI for Science",
    "RallyAI",
    "Doover",
  ],
  authors: [{ name: "郭昕育 Xinyu Guo" }],
  creator: "郭昕育 Xinyu Guo",
  alternates: {
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    alternateLocale: ["en_US"],
    url: `${SITE_URL}/zh`,
    title,
    description,
    siteName: "郭昕育 Xinyu Guo",
    images: [
      {
        url: preview,
        width: 1200,
        height: 630,
        alt: "郭昕育 Xinyu Guo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [preview],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function ChineseRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteShell locale="zh">{children}</SiteShell>;
}
