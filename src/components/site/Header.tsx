import Link from "next/link";
import { getUi } from "@/i18n";
import type { Locale } from "@/i18n/locales";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { LogoMark } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  return (
    <header className="sticky top-0 z-[100] border-b border-soft bg-[var(--bg)]/75 backdrop-blur-xl print:hidden">
      <div className="container-x flex h-16 items-center gap-2">
        <Link href={`/${locale}/`} className="me-2 flex items-center gap-2.5" aria-label={t.meta.siteName}>
          <LogoMark />
          <span className="text-[15px] leading-tight font-extrabold tracking-tight">
            DevStudio<span className="text-gradient">IT</span>
          </span>
        </Link>
        <Link href={`/${locale}/#builder`} className="btn-ghost hidden h-10 rounded-xl px-3 sm:inline-flex">
          {t.nav.builder}
        </Link>
        <div className="ms-auto flex items-center gap-1">
          <LanguageSwitcher locale={locale} label={t.nav.language} />
          <ThemeToggle label={t.nav.theme} />
        </div>
      </div>
    </header>
  );
}
