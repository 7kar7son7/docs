import type { Metadata } from "next";
import { site } from "@/config/site";
import { getUi } from "@/i18n";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/locales";

export const abs = (path: string) => `${site.url}${path.startsWith("/") ? path : `/${path}`}`;

const ogImage = {
  url: abs("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: "DevStudioIT: free online invoice, quote, contract and NDA generator with PDF export",
};

export function pageMetadata({
  locale,
  title,
  description,
  keywords,
  path,
  absoluteTitle = false,
}: {
  locale: Locale;
  title: string;
  description: string;
  keywords?: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const t = getUi(locale);
  const languages: Record<string, string> = {};
  const slug = path.replace(/^\/[a-z]{2}(?=\/)/, "").replace(/\/$/, "") || "";
  for (const l of locales) {
    languages[localeMeta[l].tag] = abs(`/${l}${slug}/`);
  }
  languages["x-default"] = abs(`/${defaultLocale}${slug}/`);
  const fullTitle = absoluteTitle ? title : `${title} | ${t.meta.siteName}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords: keywords
      ? keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean)
      : undefined,
    alternates: { canonical: abs(path), languages },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: t.meta.siteName,
      title: fullTitle,
      description,
      url: abs(path),
      locale: localeMeta[locale].tag.replace("-", "_"),
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeMeta[l].tag.replace("-", "_")),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function organizationLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.companyUrl}/#organization`,
    name: site.company,
    url: site.companyUrl,
    logo: {
      "@type": "ImageObject",
      url: abs("/favicon.svg"),
      width: 64,
      height: 64,
    },
    sameAs: [
      site.companyUrl,
      "https://tools.devstudioit.app",
      "https://test.devstudioit.app",
      "https://cv.devstudioit.app",
      site.url,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: site.companyUrl,
      availableLanguage: locales.map((l) => localeMeta[l].tag),
    },
    brand: { "@type": "Brand", name: site.name },
  };
}

export function webSiteLd(locale: Locale) {
  const t = getUi(locale);
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: t.meta.siteName,
    url: site.url,
    description: t.meta.homeDescription,
    inLanguage: locales.map((l) => localeMeta[l].tag),
    publisher: { "@id": `${site.companyUrl}/#organization` },
    isAccessibleForFree: true,
  };
}

export function webApplicationLd({
  locale,
  name,
  description,
  path,
  featureList,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  featureList?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "SoftwareApplication"],
    "@id": `${abs(path)}#app`,
    name,
    alternateName: ["Free invoice generator", "Online contract generator", "NDA generator", "Quote PDF maker"],
    description,
    url: abs(path),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "DocumentGenerator",
    operatingSystem: "Web browser",
    browserRequirements: "Requires JavaScript and a modern web browser",
    inLanguage: localeMeta[locale].tag,
    isAccessibleForFree: true,
    isPartOf: { "@id": `${site.url}/#website` },
    featureList:
      featureList ||
      [
        "Free invoice generator",
        "Quote and proforma PDF",
        "Contract and NDA templates",
        "VAT and company logo",
        "No registration",
        "Private browser storage",
      ],
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      category: "Free",
    },
    publisher: { "@id": `${site.companyUrl}/#organization` },
    provider: { "@id": `${site.companyUrl}/#organization` },
    potentialAction: {
      "@type": "CreateAction",
      target: abs(`${path}#builder`),
      name: name,
    },
  };
}

export function speakableLd({ path, cssSelectors }: { path: string; cssSelectors: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${abs(path)}#webpage`,
    url: abs(path),
    isPartOf: { "@id": `${site.url}/#website` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: cssSelectors,
    },
  };
}

export function documentTypesItemListLd({
  path,
  name,
  description,
  items,
}: {
  path: string;
  name: string;
  description: string;
  items: { name: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    description,
    url: abs(`${path}#document-types`),
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      description: it.description,
      url: abs(`${path}#builder`),
    })),
  };
}

export function howToLd({
  locale,
  name,
  description,
  path,
  steps,
}: {
  locale: Locale;
  name: string;
  description: string;
  path: string;
  steps: { t: string; d: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    totalTime: "PT1M",
    inLanguage: localeMeta[locale].tag,
    tool: { "@type": "HowToTool", name },
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.t,
      text: s.d,
      url: `${abs(path)}#how`,
    })),
  };
}

export function itemListLd({
  name,
  description,
  path,
  items,
}: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name,
    description,
    url: abs(path),
    isPartOf: { "@id": `${site.url}/#website` },
    mainEntity: {
      "@type": "ItemList",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        url: abs(it.path),
      })),
    },
  };
}
