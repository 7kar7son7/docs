"use client";

import { Hash, ImagePlus, Plus, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  DOC_STATUSES,
  DOC_TEMPLATES,
  DOC_TYPE_GROUPS,
  emptyItem,
  isAgreement,
  type DocData,
  type DocStatus,
  type DocTemplate,
  type DocType,
} from "@/config/docs";
import type { Dict } from "@/i18n";
import { loadDefaultLogo, processLogoFile, saveDefaultLogo } from "@/lib/logo";
import { peekNextNumber, takeNextNumber } from "@/lib/numbering";
import { PartyBook } from "./PartyBook";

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

export function DocForm({
  data,
  labels,
  onChange,
  onStatus,
}: {
  data: DocData;
  labels: Dict["builder"];
  onChange: (next: DocData) => void;
  onStatus?: (msg: string) => void;
}) {
  const agreement = isAgreement(data.type);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const [logoBusy, setLogoBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [savedLogo, setSavedLogo] = useState("");

  useEffect(() => {
    setSavedLogo(loadDefaultLogo());
  }, [data.logoDataUrl]);

  async function onLogo(file: File | undefined) {
    if (!file) return;
    setLogoBusy(true);
    try {
      const processed = await processLogoFile(file);
      onChange({ ...data, logoDataUrl: processed.dataUrl });
      onStatus?.(labels.logoReady);
    } catch {
      onStatus?.(labels.logoError);
    } finally {
      setLogoBusy(false);
      if (logoInputRef.current) logoInputRef.current.value = "";
    }
  }

  function setType(type: DocType) {
    onChange({ ...data, type, number: peekNextNumber(type) });
  }

  function assignNumber() {
    const number = takeNextNumber(data.type);
    onChange({ ...data, number });
    onStatus?.(labels.numberAssigned.replace("{number}", number));
  }

  return (
    <div className="grid gap-8">
      <section className="grid gap-4">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.documentType}</h2>
        {DOC_TYPE_GROUPS.map((group) => (
          <div key={group.id} className="grid gap-2">
            <div className="text-xs font-semibold tracking-wide muted">{labels.groups[group.id]}</div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {group.types.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setType(t)}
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
          </div>
        ))}
      </section>

      <section className="grid gap-3 sm:grid-cols-2">
        <Field label={labels.status}>
          <select
            className={inputClass}
            value={data.status}
            onChange={(e) => onChange({ ...data, status: e.target.value as DocStatus })}
          >
            {DOC_STATUSES.map((s) => (
              <option key={s} value={s}>
                {labels.statuses[s]}
              </option>
            ))}
          </select>
        </Field>
        <Field label={labels.template}>
          <select
            className={inputClass}
            value={data.template}
            onChange={(e) => onChange({ ...data, template: e.target.value as DocTemplate })}
          >
            {DOC_TEMPLATES.map((t) => (
              <option key={t} value={t}>
                {labels.templates[t]}
              </option>
            ))}
          </select>
        </Field>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Field label={labels.number}>
          <div className="flex gap-2">
            <input className={inputClass} value={data.number} onChange={(e) => onChange({ ...data, number: e.target.value })} />
            <button type="button" className="btn-secondary shrink-0 px-3" title={labels.nextNumber} onClick={assignNumber}>
              <Hash className="size-4" />
            </button>
          </div>
        </Field>
        <Field label={labels.issueDate}>
          <input className={inputClass} type="date" value={data.issueDate} onChange={(e) => onChange({ ...data, issueDate: e.target.value })} />
        </Field>
        <Field label={labels.place}>
          <input className={inputClass} value={data.place} onChange={(e) => onChange({ ...data, place: e.target.value })} />
        </Field>
        {!agreement ? (
          <Field label={labels.dueDate}>
            <input className={inputClass} type="date" value={data.dueDate} onChange={(e) => onChange({ ...data, dueDate: e.target.value })} />
          </Field>
        ) : null}
        {data.type === "quote" ? (
          <Field label={labels.validUntil}>
            <input className={inputClass} type="date" value={data.validUntil} onChange={(e) => onChange({ ...data, validUntil: e.target.value })} />
          </Field>
        ) : null}
        {!agreement ? (
          <Field label={labels.currency}>
            <input className={inputClass} value={data.currency} onChange={(e) => onChange({ ...data, currency: e.target.value.toUpperCase() })} />
          </Field>
        ) : null}
      </section>

      <section className="grid gap-3">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.branding}</h2>
        <p className="text-sm muted">{labels.logoHint}</p>
        <div
          className={`rounded-2xl border border-dashed p-4 transition ${
            dragOver ? "border-brand-500 bg-brand-500/10" : "border-soft bg-[var(--input)]/40"
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOver(true);
          }}
          onDragLeave={() => setDragOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragOver(false);
            void onLogo(e.dataTransfer.files?.[0]);
          }}
        >
          <div className="flex flex-wrap items-center gap-3">
            {data.logoDataUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={data.logoDataUrl} alt="" className="h-16 w-auto max-w-[200px] rounded-lg border border-soft bg-white object-contain p-1.5" />
            ) : (
              <div className="grid size-16 place-items-center rounded-lg border border-soft bg-white/70 text-brand-600 dark:bg-white/10">
                <ImagePlus className="size-6" />
              </div>
            )}
            <div className="flex min-w-0 flex-1 flex-wrap gap-2">
              <button type="button" className="btn-secondary" disabled={logoBusy} onClick={() => logoInputRef.current?.click()}>
                <ImagePlus className="size-4" />
                {logoBusy ? "..." : labels.uploadLogo}
              </button>
              <input
                ref={logoInputRef}
                type="file"
                accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
                className="hidden"
                onChange={(e) => void onLogo(e.target.files?.[0])}
              />
              {savedLogo && !data.logoDataUrl ? (
                <button type="button" className="btn-ghost h-10 px-3 text-xs" onClick={() => onChange({ ...data, logoDataUrl: savedLogo })}>
                  {labels.logoUseDefault}
                </button>
              ) : null}
              {data.logoDataUrl ? (
                <>
                  <button
                    type="button"
                    className="btn-ghost h-10 px-3 text-xs"
                    onClick={() => {
                      saveDefaultLogo(data.logoDataUrl);
                      setSavedLogo(data.logoDataUrl);
                      onStatus?.(labels.logoReady);
                    }}
                  >
                    {labels.logoSaveDefault}
                  </button>
                  <button type="button" className="btn-ghost h-10 px-3 text-xs" onClick={() => onChange({ ...data, logoDataUrl: "" })}>
                    {labels.removeLogo}
                  </button>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.seller}</h2>
        <PartyBook
          kind="seller"
          party={data.seller}
          labels={labels}
          bank={{ bankName: data.bankName, iban: data.iban, swift: data.swift, paymentMethod: data.paymentMethod }}
          onStatus={onStatus}
          onApply={(seller, bank) =>
            onChange({
              ...data,
              seller,
              ...(bank
                ? {
                    bankName: bank.bankName || data.bankName,
                    iban: bank.iban || data.iban,
                    swift: bank.swift || data.swift,
                    paymentMethod: bank.paymentMethod || data.paymentMethod,
                  }
                : {}),
            })
          }
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={labels.company}>
            <input className={inputClass} value={data.seller.company} onChange={(e) => onChange({ ...data, seller: { ...data.seller, company: e.target.value } })} />
          </Field>
          <Field label={labels.contactName}>
            <input className={inputClass} value={data.seller.name} onChange={(e) => onChange({ ...data, seller: { ...data.seller, name: e.target.value } })} />
          </Field>
          <Field label={labels.taxId}>
            <input className={inputClass} value={data.seller.taxId} onChange={(e) => onChange({ ...data, seller: { ...data.seller, taxId: e.target.value } })} />
          </Field>
          <Field label={labels.email}>
            <input className={inputClass} value={data.seller.email} onChange={(e) => onChange({ ...data, seller: { ...data.seller, email: e.target.value } })} />
          </Field>
          <Field label={labels.phone}>
            <input className={inputClass} value={data.seller.phone} onChange={(e) => onChange({ ...data, seller: { ...data.seller, phone: e.target.value } })} />
          </Field>
          <Field label={labels.address}>
            <input className={inputClass} value={data.seller.address} onChange={(e) => onChange({ ...data, seller: { ...data.seller, address: e.target.value } })} />
          </Field>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.buyer}</h2>
        <PartyBook
          kind="buyer"
          party={data.buyer}
          labels={labels}
          onStatus={onStatus}
          onApply={(buyer) => onChange({ ...data, buyer })}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={labels.company}>
            <input className={inputClass} value={data.buyer.company} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, company: e.target.value } })} />
          </Field>
          <Field label={labels.contactName}>
            <input className={inputClass} value={data.buyer.name} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, name: e.target.value } })} />
          </Field>
          <Field label={labels.taxId}>
            <input className={inputClass} value={data.buyer.taxId} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, taxId: e.target.value } })} />
          </Field>
          <Field label={labels.email}>
            <input className={inputClass} value={data.buyer.email} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, email: e.target.value } })} />
          </Field>
          <Field label={labels.phone}>
            <input className={inputClass} value={data.buyer.phone} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, phone: e.target.value } })} />
          </Field>
          <Field label={labels.address}>
            <input className={inputClass} value={data.buyer.address} onChange={(e) => onChange({ ...data, buyer: { ...data.buyer, address: e.target.value } })} />
          </Field>
        </div>
      </section>

      {agreement ? (
        <section className="grid gap-3">
          <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.contract}</h2>
          <Field label={labels.contractTitle}>
            <input
              className={inputClass}
              value={data.contractTitle}
              placeholder={data.type === "nda" ? labels.placeholders.ndaTitle : labels.placeholders.contractTitle}
              onChange={(e) => onChange({ ...data, contractTitle: e.target.value })}
            />
          </Field>
          <Field label={labels.contractBody}>
            <textarea
              className={`${inputClass} min-h-[200px] resize-y`}
              value={data.contractBody}
              placeholder={data.type === "nda" ? labels.placeholders.ndaBody : labels.placeholders.contractBody}
              onChange={(e) => onChange({ ...data, contractBody: e.target.value })}
            />
          </Field>
        </section>
      ) : (
        <>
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
                    {labels.remove}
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
                <div className="grid gap-3 sm:grid-cols-3">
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
                  <Field label={labels.vatRate}>
                    <input
                      className={inputClass}
                      type="number"
                      min={0}
                      max={100}
                      step="1"
                      value={item.vatRate}
                      onChange={(e) => {
                        const items = [...data.items];
                        items[idx] = { ...item, vatRate: Number(e.target.value) };
                        onChange({ ...data, items });
                      }}
                    />
                  </Field>
                </div>
              </div>
            ))}
          </section>

          <section className="grid gap-3">
            <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.payment}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label={labels.discountPercent}>
                <input
                  className={inputClass}
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={data.discountPercent}
                  onChange={(e) => onChange({ ...data, discountPercent: Number(e.target.value) })}
                />
              </Field>
              <Field label={labels.paymentMethod}>
                <input className={inputClass} value={data.paymentMethod} onChange={(e) => onChange({ ...data, paymentMethod: e.target.value })} />
              </Field>
              <Field label={labels.bankName}>
                <input className={inputClass} value={data.bankName} onChange={(e) => onChange({ ...data, bankName: e.target.value })} />
              </Field>
              <Field label={labels.iban}>
                <input className={inputClass} value={data.iban} onChange={(e) => onChange({ ...data, iban: e.target.value })} />
              </Field>
              <Field label={labels.swift}>
                <input className={inputClass} value={data.swift} onChange={(e) => onChange({ ...data, swift: e.target.value })} />
              </Field>
            </div>
          </section>
        </>
      )}

      <section className="grid gap-3 sm:grid-cols-2">
        <h2 className="text-sm font-bold tracking-widest uppercase muted sm:col-span-2">{labels.signatures}</h2>
        <Field label={labels.signatureSeller}>
          <input className={inputClass} value={data.signatureSeller} onChange={(e) => onChange({ ...data, signatureSeller: e.target.value })} />
        </Field>
        <Field label={labels.signatureBuyer}>
          <input className={inputClass} value={data.signatureBuyer} onChange={(e) => onChange({ ...data, signatureBuyer: e.target.value })} />
        </Field>
      </section>

      <Field label={labels.notes}>
        <textarea className={`${inputClass} min-h-[88px] resize-y`} value={data.notes} onChange={(e) => onChange({ ...data, notes: e.target.value })} />
      </Field>
    </div>
  );
}
