import { localeMeta, type Locale } from "@/i18n/locales";

/** Country flag image. Prefer over emoji: Windows often renders flag emoji as letters. */
export function LocaleFlag({ locale, className = "" }: { locale: Locale; className?: string }) {
  const code = localeMeta[locale].flagCode;
  return (
    <img
      src={`https://flagcdn.com/24x18/${code}.png`}
      srcSet={`https://flagcdn.com/48x36/${code}.png 2x`}
      width={24}
      height={18}
      alt=""
      loading="lazy"
      decoding="async"
      className={`inline-block shrink-0 rounded-[2px] object-cover shadow-sm ring-1 ring-black/10 dark:ring-white/15 ${className}`}
    />
  );
}
