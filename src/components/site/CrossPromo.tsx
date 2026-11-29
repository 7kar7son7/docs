import { ArrowUpRight } from "lucide-react";
import { sisterApps, sisterBlurb, type SisterAppId } from "@/config/site";
import type { Locale } from "@/i18n/locales";
import { getUi } from "@/i18n";

/** Mutual ads between DevStudio apps. Hides the current product. */
export function CrossPromo({ locale, current }: { locale: Locale; current: SisterAppId }) {
  const t = getUi(locale);
  const others = sisterApps.filter((a) => a.id !== current);

  return (
    <section className="container-x my-16" aria-labelledby="network">
      <div className="mb-6">
        <h2 id="network" className="text-2xl font-black tracking-tight sm:text-3xl">
          {t.network.title}
        </h2>
        <p className="mt-1.5 muted">{t.network.subtitle}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {others.map((app) => (
          <a key={app.id} href={app.url} target="_blank" rel="noopener noreferrer" className="card group flex flex-col gap-3 rounded-3xl p-6 transition hover:-translate-y-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-extrabold tracking-tight">{app.name}</h3>
              <ArrowUpRight className="size-5 shrink-0 text-brand-600 opacity-60 transition group-hover:opacity-100 dark:text-brand-300" />
            </div>
            <p className="text-sm leading-relaxed muted">{sisterBlurb(app, locale)}</p>
            <span className="text-xs font-semibold text-brand-600 dark:text-brand-300">{app.url.replace(/^https:\/\//, "")}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
