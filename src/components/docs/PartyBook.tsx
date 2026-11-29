"use client";

import { BookmarkPlus, Trash2, UserRound } from "lucide-react";
import { useEffect, useState } from "react";
import type { Party } from "@/config/docs";
import type { Dict } from "@/i18n";
import {
  contactLabel,
  contactsFor,
  partyFromContact,
  removeContact,
  upsertContact,
  type Contact,
} from "@/lib/addressBook";

const selectClass =
  "w-full rounded-xl border border-soft bg-[var(--input)] px-3 py-2 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20";

export function PartyBook({
  kind,
  party,
  labels,
  bank,
  onApply,
  onStatus,
}: {
  kind: "seller" | "buyer";
  party: Party;
  labels: Dict["builder"];
  bank?: { bankName: string; iban: string; swift: string; paymentMethod: string };
  onApply: (party: Party, bank?: { bankName: string; iban: string; swift: string; paymentMethod: string }) => void;
  onStatus?: (msg: string) => void;
}) {
  const [list, setList] = useState<Contact[]>([]);
  const [selected, setSelected] = useState("");

  function refresh() {
    setList(contactsFor(kind));
  }

  useEffect(() => {
    refresh();
  }, [kind]);

  function onPick(id: string) {
    setSelected(id);
    const contact = list.find((c) => c.id === id);
    if (!contact) return;
    onApply(partyFromContact(contact), {
      bankName: contact.bankName || "",
      iban: contact.iban || "",
      swift: contact.swift || "",
      paymentMethod: contact.paymentMethod || "",
    });
    onStatus?.(labels.contactApplied);
  }

  function onSave() {
    if (!party.company && !party.name && !party.taxId) {
      onStatus?.(labels.contactEmpty);
      return;
    }
    upsertContact({
      ...party,
      kind,
      bankName: bank?.bankName,
      iban: bank?.iban,
      swift: bank?.swift,
      paymentMethod: bank?.paymentMethod,
    });
    refresh();
    onStatus?.(labels.contactSaved);
  }

  function onDelete() {
    if (!selected) return;
    removeContact(selected);
    setSelected("");
    refresh();
    onStatus?.(labels.contactRemoved);
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="relative min-w-[180px] flex-1">
        <UserRound className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 muted" />
        <select className={`${selectClass} ps-9`} value={selected} onChange={(e) => onPick(e.target.value)} aria-label={labels.addressBook}>
          <option value="">{labels.pickContact}</option>
          {list.map((c) => (
            <option key={c.id} value={c.id}>
              {contactLabel(c)}
            </option>
          ))}
        </select>
      </div>
      <button type="button" className="btn-ghost h-10 px-3 text-xs" onClick={onSave}>
        <BookmarkPlus className="size-3.5" />
        {labels.saveContact}
      </button>
      {selected ? (
        <button type="button" className="btn-ghost h-10 px-3 text-xs" onClick={onDelete}>
          <Trash2 className="size-3.5" />
          {labels.removeContact}
        </button>
      ) : null}
    </div>
  );
}
