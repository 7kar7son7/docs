import type { MetadataRoute } from "next";
import { defaultLocale, localeMeta, locales, type Locale } from "@/i18n/locales";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

function languagesFor(slugPath: string) {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[localeMeta[l].tag] = abs(`/${l}${slugPath}`);
  languages["x-default"] = abs(`/${defaultLocale}${slugPath}`);
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return (locales as readonly Locale[]).map((lang) => ({
    url: abs(`/${lang}/`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 1,
    alternates: { languages: languagesFor("/") },
  }));
}
