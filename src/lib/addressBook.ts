import type { Party } from "@/config/docs";

export type ContactKind = "seller" | "buyer" | "both";

export type Contact = Party & {
  id: string;
  kind: ContactKind;
  bankName?: string;
  iban?: string;
  swift?: string;
  paymentMethod?: string;
};

const KEY = "devstudioit-docs-contacts-v1";

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function loadContacts(): Contact[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]") as Contact[];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveContacts(list: Contact[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}

export function contactLabel(c: Contact) {
  return c.company || c.name || c.taxId || c.email || c.id;
}

export function upsertContact(input: Omit<Contact, "id"> & { id?: string }): Contact {
  const list = loadContacts();
  const id = input.id || uid();
  const next: Contact = { ...input, id };
  const idx = list.findIndex((c) => c.id === id);
  if (idx >= 0) list[idx] = next;
  else list.unshift(next);
  saveContacts(list.slice(0, 200));
  return next;
}

export function removeContact(id: string) {
  saveContacts(loadContacts().filter((c) => c.id !== id));
}

export function contactsFor(kind: "seller" | "buyer") {
  return loadContacts().filter((c) => c.kind === kind || c.kind === "both");
}

export function partyFromContact(c: Contact): Party {
  return {
    name: c.name || "",
    company: c.company || "",
    address: c.address || "",
    email: c.email || "",
    phone: c.phone || "",
    taxId: c.taxId || "",
  };
}
