import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FriendClaw - 抽礼物，遇知己",
  description: "大学生专属交友平台。抽取神秘礼物，遇见抽到相同礼物的TA，线下碰面免费领取精美包装礼物。",
  keywords: ["大学生交友", "盲盒", "社交", "礼物", "校园"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased animated-gradient`}
      >
        {children}
      </body>
    </html>
  );
}
