import type { Metadata, Viewport } from "next";
import { inter } from "@/lib/fonts";
import { DICTS } from "@/lib/i18n";
import "../globals.css";

const t = DICTS.ru;

export const metadata: Metadata = {
  title: t.meta.title,
  description: t.meta.description,
  alternates: { languages: { ro: "/", ru: "/ru" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4f46e5",
};

export default function RuLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">{children}</body>
    </html>
  );
}
