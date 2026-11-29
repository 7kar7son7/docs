"use client";

import { Plus, Trash2 } from "lucide-react";
import { emptyItem, type DocData, type DocType } from "@/config/docs";
import type { Dict } from "@/i18n";

const inputClass =
  "w-full rounded-xl border border-soft bg-[var(--input)] px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5 text-sm">
      <span className="font-semibold">{label}</span>
      {children}
    </label>
  );
}

function PartyFields({
  title,
  party,
  labels,
  onChange,
}: {
  title: string;
  party: DocData["seller"];
  labels: Dict["builder"];
  onChange: (next: DocData["seller"]) => void;
}) {
  const set = (key: keyof DocData["seller"], value: string) => onChange({ ...party, [key]: value });
  return (
    <section className="grid gap-3">
      <h2 className="text-sm font-bold tracking-widest uppercase muted">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={labels.company}>
          <input className={inputClass} value={party.company} onChange={(e) => set("company", e.target.value)} />
        </Field>
        <Field label={labels.contactName}>
          <input className={inputClass} value={party.name} onChange={(e) => set("name", e.target.value)} />
        </Field>
        <Field label={labels.taxId}>
          <input className={inputClass} value={party.taxId} onChange={(e) => set("taxId", e.target.value)} />
        </Field>
        <Field label={labels.email}>
          <input className={inputClass} value={party.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field label={labels.phone}>
          <input className={inputClass} value={party.phone} onChange={(e) => set("phone", e.target.value)} />
        </Field>
        <Field label={labels.address}>
          <input className={inputClass} value={party.address} onChange={(e) => set("address", e.target.value)} />
        </Field>
      </div>
    </section>
  );
}

export function DocForm({ data, labels, onChange }: { data: DocData; labels: Dict["builder"]; onChange: (next: DocData) => void }) {
  const types = Object.keys(labels.types) as DocType[];

  return (
    <div className="grid gap-8">
      <section className="grid gap-3">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.documentType}</h2>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => onChange({ ...data, type: t })}
              className={`rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                data.type === t
                  ? "border-brand-500 bg-brand-500/10 text-brand-700 dark:text-brand-300"
                  : "border-soft hover:border-brand-400/50"
              }`}
            >
              {labels.types[t]}
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label={labels.number}>
          <input className={inputClass} value={data.number} onChange={(e) => onChange({ ...data, number: e.target.value })} />
        </Field>
        <Field label={labels.issueDate}>
          <input className={inputClass} type="date" value={data.issueDate} onChange={(e) => onChange({ ...data, issueDate: e.target.value })} />
        </Field>
        {data.type !== "contract" ? (
          <Field label={labels.dueDate}>
            <input className={inputClass} type="date" value={data.dueDate} onChange={(e) => onChange({ ...data, dueDate: e.target.value })} />
          </Field>
        ) : null}
        {data.type !== "contract" ? (
          <Field label={labels.currency}>
            <input className={inputClass} value={data.currency} onChange={(e) => onChange({ ...data, currency: e.target.value.toUpperCase() })} />
          </Field>
        ) : null}
      </section>

      <PartyFields title={labels.seller} party={data.seller} labels={labels} onChange={(seller) => onChange({ ...data, seller })} />
      <PartyFields title={labels.buyer} party={data.buyer} labels={labels} onChange={(buyer) => onChange({ ...data, buyer })} />

      {data.type === "contract" ? (
        <section className="grid gap-3">
          <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.contract}</h2>
          <Field label={labels.contractTitle}>
            <input
              className={inputClass}
              value={data.contractTitle}
              placeholder={labels.placeholders.contractTitle}
              onChange={(e) => onChange({ ...data, contractTitle: e.target.value })}
            />
          </Field>
          <Field label={labels.contractBody}>
            <textarea
              className={`${inputClass} min-h-[180px] resize-y`}
              value={data.contractBody}
              placeholder={labels.placeholders.contractBody}
              onChange={(e) => onChange({ ...data, contractBody: e.target.value })}
            />
          </Field>
        </section>
      ) : (
        <section className="grid gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.items}</h2>
            <button type="button" className="btn-ghost h-9 px-2.5 text-xs" onClick={() => onChange({ ...data, items: [...data.items, emptyItem()] })}>
              <Plus className="size-4" />
              {labels.addItem}
            </button>
          </div>
          {data.items.map((item, idx) => (
            <div key={item.id} className="card-solid grid gap-3 p-4">
              <div className="flex justify-end">
                <button
                  type="button"
                  className="btn-ghost h-8 px-2 text-xs"
                  aria-label={labels.remove}
                  disabled={data.items.length === 1}
                  onClick={() => onChange({ ...data, items: data.items.filter((x) => x.id !== item.id) })}
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
              <Field label={labels.description}>
                <input
                  className={inputClass}
                  value={item.description}
                  placeholder={labels.placeholders.item}
                  onChange={(e) => {
                    const items = [...data.items];
                    items[idx] = { ...item, description: e.target.value };
                    onChange({ ...data, items });
                  }}
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label={labels.qty}>
                  <input
                    className={inputClass}
                    type="number"
                    min={0}
                    step="1"
                    value={item.qty}
                    onChange={(e) => {
                      const items = [...data.items];
                      items[idx] = { ...item, qty: Number(e.target.value) };
                      onChange({ ...data, items });
                    }}
                  />
                </Field>
                <Field label={labels.price}>
                  <input
                    className={inputClass}
                    type="number"
                    min={0}
                    step="0.01"
                    value={item.price}
                    onChange={(e) => {
                      const items = [...data.items];
                      items[idx] = { ...item, price: Number(e.target.value) };
                      onChange({ ...data, items });
                    }}
                  />
                </Field>
              </div>
            </div>
          ))}
        </section>
      )}

      <Field label={labels.notes}>
        <textarea className={`${inputClass} min-h-[88px] resize-y`} value={data.notes} onChange={(e) => onChange({ ...data, notes: e.target.value })} />
      </Field>
    </div>
  );
}
