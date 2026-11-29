import type { Locale } from "@/i18n/locales";

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://docs.devstudioit.app").replace(/\/$/, ""),
  name: "DevStudioIT",
  company: "DevStudioIT",
  companyUrl: "https://devstudioit.app",
  themeColor: "#7c3aed",
};

/**
 * Adsterra units for docs.devstudioit.app - wire after publisher approval.
 * Disable with NEXT_PUBLIC_ADSTERRA=0.
 */
export const adsterra = {
  enabled: process.env.NEXT_PUBLIC_ADSTERRA === "1",
  zoneId: "",
  banners: {
    leaderboard: { key: "", width: 728, height: 90, src: "" },
    rectangle: { key: "", width: 300, height: 250, src: "" },
    mobile: { key: "", width: 320, height: 50, src: "" },
  },
  native: { key: "", src: "", containerId: "" },
  socialBar: { src: "" },
  popunder: { src: "" },
} as const;

export type AdPlacement = "top" | "inContent" | "midContent" | "bottom" | "footer";

type Blurb = Partial<Record<Locale, string>> & { en: string };

export const sisterApps = [
  {
    id: "tools",
    name: "Tools",
    url: "https://tools.devstudioit.app",
    blurb: { en: "85 free browser tools for PDF, images, video and more.", pl: "85 darmowych narzedzi online: PDF, zdjecia, wideo i nie tylko." } satisfies Blurb,
  },
  {
    id: "test",
    name: "Test",
    url: "https://test.devstudioit.app",
    blurb: { en: "Free online hardware tests: keyboard, mouse, mic, camera and more.", pl: "Darmowe testy sprzetu online: klawiatura, mysz, mikrofon, kamera i wiecej." } satisfies Blurb,
  },
  {
    id: "cv",
    name: "CV",
    url: "https://cv.devstudioit.app",
    blurb: { en: "Free online CV / resume builder with templates and PDF export.", pl: "Darmowy kreator CV / resume online ze szablonami i eksportem PDF." } satisfies Blurb,
  },
  {
    id: "docs",
    name: "Docs",
    url: "https://docs.devstudioit.app",
    blurb: { en: "Free invoices, quotes, contracts and receipts with PDF export.", pl: "Darmowe faktury, oferty, umowy i rachunki z eksportem PDF." } satisfies Blurb,
  },
  {
    id: "lektor",
    name: "Lektor",
    url: "https://lektor.devstudioit.app",
    blurb: { en: "Practice listening and language skills online.", pl: "Cwiczenia sluchowe i jezykowe online." } satisfies Blurb,
  },
] as const;

export type SisterAppId = (typeof sisterApps)[number]["id"];

export function sisterBlurb(app: (typeof sisterApps)[number], locale: Locale): string {
  const blurb = app.blurb as Blurb;
  return blurb[locale] || blurb.en;
}
