import { Plus } from "lucide-react";

/** Visible FAQ block (answer-first AEO). First item is open so crawlers and users see an answer immediately. */
export function Faq({ items, title }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="mt-12" aria-labelledby={title ? "faq-heading" : undefined}>
      {title && (
        <h2 id="faq-heading" className="mb-5 text-2xl font-black tracking-tight sm:text-3xl">
          {title}
        </h2>
      )}
      <div className="space-y-3" itemScope itemType="https://schema.org/FAQPage">
        {items.map((f, i) => (
          <details
            key={i}
            className="group card rounded-2xl p-0 open:shadow-lg"
            open={i === 0}
            itemScope
            itemProp="mainEntity"
            itemType="https://schema.org/Question"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-start font-semibold">
              <h3 className="text-[15px]" itemProp="name">
                {f.q}
              </h3>
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-500/10 text-brand-600 transition group-open:rotate-45 dark:text-brand-300">
                <Plus className="size-4" />
              </span>
            </summary>
            <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
              <p className="px-5 pb-5 text-[15px] leading-relaxed muted" itemProp="text">
                {f.a}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
