import type { Metadata } from "next";
import { ThemeScript } from "@/components/site/ThemeScript";
import { site } from "@/config/site";
import { getUi } from "@/i18n";
import { defaultLocale } from "@/i18n/locales";
import "../globals.css";

const t = getUi(defaultLocale);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.meta.homeTitle,
  description: t.meta.homeDescription,
  keywords: t.meta.keywords,
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
