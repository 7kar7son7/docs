export type DocType = "invoice" | "quote" | "contract" | "receipt";

export type Party = {
  name: string;
  company: string;
  address: string;
  email: string;
  phone: string;
  taxId: string;
};

export type LineItem = {
  id: string;
  description: string;
  qty: number;
  price: number;
};

export type DocData = {
  type: DocType;
  number: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  notes: string;
  seller: Party;
  buyer: Party;
  items: LineItem[];
  /** Contract-only body paragraphs */
  contractTitle: string;
  contractBody: string;
};

export const DOC_STORAGE_KEY = "devstudioit-docs-v1";

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyParty(): Party {
  return { name: "", company: "", address: "", email: "", phone: "", taxId: "" };
}

export function emptyItem(): LineItem {
  return { id: uid(), description: "", qty: 1, price: 0 };
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

export function defaultDoc(type: DocType = "invoice"): DocData {
  const n = Date.now().toString().slice(-6);
  return {
    type,
    number: type === "invoice" ? `FV/${n}` : type === "quote" ? `OF/${n}` : type === "receipt" ? `KP/${n}` : `UM/${n}`,
    issueDate: today(),
    dueDate: today(),
    currency: "PLN",
    notes: "",
    seller: emptyParty(),
    buyer: emptyParty(),
    items: [emptyItem()],
    contractTitle: "",
    contractBody: "",
  };
}

export function lineTotal(item: LineItem) {
  return (Number(item.qty) || 0) * (Number(item.price) || 0);
}

export function docSubtotal(data: DocData) {
  return data.items.reduce((sum, item) => sum + lineTotal(item), 0);
}

export function loadDoc(): DocData {
  if (typeof window === "undefined") return defaultDoc();
  try {
    const raw = localStorage.getItem(DOC_STORAGE_KEY);
    if (!raw) return defaultDoc();
    const parsed = JSON.parse(raw) as Partial<DocData>;
    const base = defaultDoc(parsed.type || "invoice");
    return {
      ...base,
      ...parsed,
      seller: { ...base.seller, ...(parsed.seller || {}) },
      buyer: { ...base.buyer, ...(parsed.buyer || {}) },
      items: parsed.items?.length ? parsed.items : base.items,
      type: parsed.type || "invoice",
    };
  } catch {
    return defaultDoc();
  }
}

export function saveDoc(data: DocData) {
  try {
    localStorage.setItem(DOC_STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function sampleDoc(type: DocType = "invoice"): DocData {
  const base = defaultDoc(type);
  return {
    ...base,
    type,
    seller: {
      name: "Jan Kowalski",
      company: "DevStudio Sp. z o.o.",
      address: "ul. Przykładowa 1, 00-001 Warszawa",
      email: "biuro@example.com",
      phone: "+48 500 000 000",
      taxId: "5250000000",
    },
    buyer: {
      name: "Anna Nowak",
      company: "Klient SA",
      address: "ul. Klientow 5, 30-001 Krakow",
      email: "anna@klient.pl",
      phone: "+48 600 000 000",
      taxId: "6790000000",
    },
    items: [
      { id: "i1", description: "Usługa projektowa - pakiet startowy", qty: 1, price: 2500 },
      { id: "i2", description: "Wsparcie miesieczne", qty: 1, price: 400 },
    ],
    notes: type === "contract" ? "" : "Platnosc przelewem w terminie 14 dni.",
    contractTitle: "Umowa o swiadczenie uslug",
    contractBody:
      "1. Wykonawca zobowiazuje sie do swiadczenia uslug opisanych w zalaczniku.\n2. Zamawiajacy zobowiazuje sie do zaplaty wynagrodzenia w terminie 14 dni.\n3. Umowa wchodzi w zycie z dniem podpisania przez obie strony.\n4. Spory rozstrzyga sad wlasciwy dla siedziby Wykonawcy.",
  };
}
