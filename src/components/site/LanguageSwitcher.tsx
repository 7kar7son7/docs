"use client";

import { Check, Globe } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { localeMeta, locales, type Locale } from "@/i18n/locales";
import { LocaleFlag } from "./LocaleFlag";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function hrefFor(l: Locale) {
    const parts = pathname.split("/").filter(Boolean);
    if (parts[0] && (locales as readonly string[]).includes(parts[0])) parts[0] = l;
    else parts.unshift(l);
    return "/" + parts.join("/") + "/";
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="btn-ghost h-10 gap-1.5 rounded-xl px-2.5"
        aria-label={label}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <LocaleFlag locale={locale} className="hidden sm:inline-block" />
        <Globe className="size-5 sm:hidden" />
        <span className="text-xs font-bold uppercase">{locale}</span>
      </button>
      {open && (
        <div className="card-solid absolute end-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl p-1.5 shadow-2xl">
          <ul role="listbox" aria-label={label} className="grid max-h-[70vh] grid-cols-1 gap-0.5 overflow-y-auto">
            {locales.map((l) => (
              <li key={l}>
                <a
                  href={hrefFor(l)}
                  lang={l}
                  hrefLang={localeMeta[l].tag}
                  role="option"
                  aria-selected={l === locale}
                  onClick={() => {
                    try {
                      localStorage.setItem("lang", l);
                    } catch {}
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm hover:bg-brand-500/10 ${l === locale ? "font-semibold text-brand-600 dark:text-brand-300" : ""}`}
                >
                  <LocaleFlag locale={l} />
                  <span className="flex-1">{localeMeta[l].native}</span>
                  {l === locale && <Check className="size-4" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
