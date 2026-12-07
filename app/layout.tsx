import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Minseo Kim | Portfolio",
  description: "Minseo Kim, MES Administrator at Hyundai MOBIS MNAe. Selected projects in manufacturing systems, web development, and computer vision.",
};

export const viewport: Viewport = {
  themeColor: "#0d101a",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}

