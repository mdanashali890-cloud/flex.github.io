import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FLEX AI",
  description: "One AI workspace for answers, writing, planning, and images.",
  icons: {
    icon: `${process.env.GITHUB_ACTIONS === "true" ? "/flexai.github.io" : ""}/icon.svg`,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
