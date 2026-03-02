import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "성장발달 퀴즈 - 1단원",
  description: "성장발달 1단원 퀴즈 학습",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
