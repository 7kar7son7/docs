export const locales = [
  "en",
  "de",
  "es",
  "fr",
  "it",
  "pt",
  "pl",
  "nl",
  "tr",
  "id",
  "vi",
  "ru",
  "uk",
  "ar",
  "hi",
  "ja",
  "ko",
  "zh",
] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

type LocaleMeta = {
  native: string;
  english: string;
  dir: "ltr" | "rtl";
  tag: string;
  flagCode: string;
};

export const localeMeta: Record<Locale, LocaleMeta> = {
  en: { native: "English", english: "English", dir: "ltr", tag: "en-US", flagCode: "gb" },
  de: { native: "Deutsch", english: "German", dir: "ltr", tag: "de-DE", flagCode: "de" },
  es: { native: "Español", english: "Spanish", dir: "ltr", tag: "es-ES", flagCode: "es" },
  fr: { native: "Français", english: "French", dir: "ltr", tag: "fr-FR", flagCode: "fr" },
  it: { native: "Italiano", english: "Italian", dir: "ltr", tag: "it-IT", flagCode: "it" },
  pt: { native: "Português", english: "Portuguese", dir: "ltr", tag: "pt-BR", flagCode: "br" },
  pl: { native: "Polski", english: "Polish", dir: "ltr", tag: "pl-PL", flagCode: "pl" },
  nl: { native: "Nederlands", english: "Dutch", dir: "ltr", tag: "nl-NL", flagCode: "nl" },
  tr: { native: "Türkçe", english: "Turkish", dir: "ltr", tag: "tr-TR", flagCode: "tr" },
  id: { native: "Bahasa Indonesia", english: "Indonesian", dir: "ltr", tag: "id-ID", flagCode: "id" },
  vi: { native: "Tiếng Việt", english: "Vietnamese", dir: "ltr", tag: "vi-VN", flagCode: "vn" },
  ru: { native: "Русский", english: "Russian", dir: "ltr", tag: "ru-RU", flagCode: "ru" },
  uk: { native: "Українська", english: "Ukrainian", dir: "ltr", tag: "uk-UA", flagCode: "ua" },
  ar: { native: "العربية", english: "Arabic", dir: "rtl", tag: "ar", flagCode: "sa" },
  hi: { native: "हिन्दी", english: "Hindi", dir: "ltr", tag: "hi-IN", flagCode: "in" },
  ja: { native: "日本語", english: "Japanese", dir: "ltr", tag: "ja-JP", flagCode: "jp" },
  ko: { native: "한국어", english: "Korean", dir: "ltr", tag: "ko-KR", flagCode: "kr" },
  zh: { native: "简体中文", english: "Chinese (Simplified)", dir: "ltr", tag: "zh-CN", flagCode: "cn" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
