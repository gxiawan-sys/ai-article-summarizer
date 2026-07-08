import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI 文章摘要工具",
  description: "输入文章 URL、粘贴正文或上传截图，生成不同长度的摘要。"
};

type RootLayoutProps = Readonly<{
  children: React.ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
