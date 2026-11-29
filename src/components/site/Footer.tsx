import Link from "next/link";
import { sisterApps } from "@/config/site";
import { getUi } from "@/i18n";
import type { Locale } from "@/i18n/locales";
import { LogoMark } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const t = getUi(locale);
  return (
    <footer className="mt-20 border-t border-soft print:hidden">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-8" />
            <span className="font-extrabold tracking-tight">
              DevStudio<span className="text-gradient">IT</span>
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm muted">{t.meta.homeDescription}</p>
          <p className="mt-2 text-xs muted">{t.meta.tagline}</p>
        </div>
        <div>
          <h2 className="text-xs font-bold tracking-widest uppercase muted">{t.nav.builder}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href={`/${locale}/#builder`} className="hover:text-brand-600 dark:hover:text-brand-300">
                {t.nav.builder}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/#document-types`} className="hover:text-brand-600 dark:hover:text-brand-300">
                {t.home.typesTitle}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/#use-cases`} className="hover:text-brand-600 dark:hover:text-brand-300">
                {t.home.useCasesTitle}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/#how`} className="hover:text-brand-600 dark:hover:text-brand-300">
                {t.home.stepsTitle}
              </Link>
            </li>
            <li>
              <Link href={`/${locale}/#faq`} className="hover:text-brand-600 dark:hover:text-brand-300">
                {t.home.faqTitle}
              </Link>
            </li>
            <li>
              <a href="/llms.txt" className="hover:text-brand-600 dark:hover:text-brand-300">
                llms.txt
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-bold tracking-widest uppercase muted">{t.nav.network}</h2>
          <ul className="mt-3 space-y-2 text-sm">
            {sisterApps.map((a) => (
              <li key={a.id}>
                <a href={a.url} className="hover:text-brand-600 dark:hover:text-brand-300" target="_blank" rel="noopener noreferrer">
                  {a.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-x border-t border-soft py-6 text-xs muted">
        © {new Date().getFullYear()} DevStudioIT · {t.meta.siteName}
      </div>
    </footer>
  );
}
