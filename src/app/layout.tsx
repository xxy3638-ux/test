import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "恒筑工程 | 工程建设与项目管理",
  description: "恒筑工程提供设计深化、施工总承包、项目管理和交付运维服务。",
  keywords: ["恒筑工程", "工程总承包", "项目管理", "工程建设", "运维改造"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
