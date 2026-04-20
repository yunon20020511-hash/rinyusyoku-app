import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "離乳食メニュー提案ツール",
  description: "手持ちの食材からAIが離乳食メニューを提案します",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
