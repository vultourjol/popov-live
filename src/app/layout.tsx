import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin", "cyrillic"],
  variable: "--font-oswald",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000"),
  ),
  title: "Макс Попов — Режиссёр / Продюсер",
  description:
    "Персональный сайт режиссёра и продюсера Макса Попова. Кино, реклама, документальные проекты, продюсирование.",
  openGraph: {
    title: "Макс Попов — Режиссёр / Продюсер",
    description: "Кино, реклама, документальные проекты, продюсирование.",
    images: ["/images/portrait.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${oswald.variable}`}>
      <body className="grain">{children}</body>
    </html>
  );
}
