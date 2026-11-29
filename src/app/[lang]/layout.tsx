import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/ads/AdSlot";
import { AdsterraScripts } from "@/components/ads/AdsterraScripts";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { JsonLd } from "@/components/site/JsonLd";
import { ThemeScript } from "@/components/site/ThemeScript";
import { site } from "@/config/site";
import { getUi } from "@/i18n";
import { isLocale, localeMeta, locales } from "@/i18n/locales";
import { organizationLd, webSiteLd } from "@/lib/seo";
import "../globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin", "latin-ext", "cyrillic"], display: "swap" });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"], display: "swap" });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#07060d" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getUi(lang);
  return {
    metadataBase: new URL(site.url),
    title: { default: t.meta.homeTitle, template: `%s | ${t.meta.siteName}` },
    description: t.meta.homeDescription,
    keywords: t.meta.keywords,
    applicationName: t.meta.siteName,
    authors: [{ name: site.company, url: site.companyUrl }],
    creator: site.company,
    publisher: site.company,
    category: "technology",
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/icon", type: "image/png", sizes: "32x32" },
      ],
      apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
    },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      locale: localeMeta[lang].tag.replace("-", "_"),
    },
    twitter: { card: "summary_large_image" },
    other: {
      "ai-content":
        "DevStudioIT Docs is a free online invoice generator and business document maker for invoices, proformas, quotes, credit notes, purchase orders, delivery notes, contracts and NDAs. Export PDF/DOCX with VAT and logo. No signup. Data stays in the browser.",
      "ai-purpose": "Generate free business documents and download PDF or DOCX without registration.",
      google: "notranslate",
    },
  };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const meta = localeMeta[lang];
  const t = getUi(lang);

  return (
    <html
      lang={meta.tag}
      dir={meta.dir}
      translate="no"
      className={`${geist.variable} ${geistMono.variable} notranslate`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <JsonLd data={[organizationLd(), webSiteLd(lang)]} />
      </head>
      <body className="min-h-dvh overflow-x-hidden">
        <Header locale={lang} />
        <main>{children}</main>
        <div className="container-x pb-8">
          <AdSlot placement="footer" label={t.ads.label} />
        </div>
        <Footer locale={lang} />
        <AdsterraScripts />
      </body>
    </html>
  );
}
