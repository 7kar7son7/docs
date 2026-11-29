import { peekNextNumber } from "@/lib/numbering";

export type DocType =
  | "invoice"
  | "proforma"
  | "quote"
  | "creditNote"
  | "receipt"
  | "purchaseOrder"
  | "deliveryNote"
  | "contract"
  | "nda";

export type DocStatus = "draft" | "sent" | "paid" | "cancelled";
export type DocTemplate = "classic" | "modern" | "minimal";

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
  /** VAT percent, e.g. 23 */
  vatRate: number;
};

export type DocData = {
  id: string;
  type: DocType;
  status: DocStatus;
  template: DocTemplate;
  number: string;
  issueDate: string;
  dueDate: string;
  validUntil: string;
  currency: string;
  place: string;
  notes: string;
  paymentMethod: string;
  bankName: string;
  iban: string;
  swift: string;
  discountPercent: number;
  logoDataUrl: string;
  signatureSeller: string;
  signatureBuyer: string;
  seller: Party;
  buyer: Party;
  items: LineItem[];
  contractTitle: string;
  contractBody: string;
};

export const DOC_STORAGE_KEY = "devstudioit-docs-v3";
export const DOC_STATUSES: DocStatus[] = ["draft", "sent", "paid", "cancelled"];
export const DOC_TEMPLATES: DocTemplate[] = ["classic", "modern", "minimal"];

export const DOC_TYPE_GROUPS: { id: "sales" | "ops" | "legal"; types: DocType[] }[] = [
  { id: "sales", types: ["invoice", "proforma", "quote", "creditNote", "receipt"] },
  { id: "ops", types: ["purchaseOrder", "deliveryNote"] },
  { id: "legal", types: ["contract", "nda"] },
];

export const ALL_DOC_TYPES: DocType[] = DOC_TYPE_GROUPS.flatMap((g) => g.types);

const PREFIX: Record<DocType, string> = {
  invoice: "FV",
  proforma: "PRO",
  quote: "OF",
  creditNote: "KOR",
  receipt: "KP",
  purchaseOrder: "ZAM",
  deliveryNote: "WZ",
  contract: "UM",
  nda: "NDA",
};

export function isAgreement(type: DocType) {
  return type === "contract" || type === "nda";
}

export function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyParty(): Party {
  return { name: "", company: "", address: "", email: "", phone: "", taxId: "" };
}

export function emptyItem(vatRate = 23): LineItem {
  return { id: uid(), description: "", qty: 1, price: 0, vatRate };
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function plusDays(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function defaultDoc(type: DocType = "invoice"): DocData {
  return {
    id: uid(),
    type,
    status: "draft",
    template: "classic",
    number: typeof window !== "undefined" ? peekNextNumber(type) : `${PREFIX[type]}/000`,
    issueDate: today(),
    dueDate: plusDays(14),
    validUntil: plusDays(30),
    currency: "PLN",
    place: "",
    notes: "",
    paymentMethod: "Bank transfer",
    bankName: "",
    iban: "",
    swift: "",
    discountPercent: 0,
    logoDataUrl: "",
    signatureSeller: "",
    signatureBuyer: "",
    seller: emptyParty(),
    buyer: emptyParty(),
    items: [emptyItem()],
    contractTitle: type === "nda" ? "Non-disclosure agreement" : "",
    contractBody: "",
  };
}

export function lineNet(item: LineItem) {
  return (Number(item.qty) || 0) * (Number(item.price) || 0);
}

export function lineVat(item: LineItem) {
  return lineNet(item) * ((Number(item.vatRate) || 0) / 100);
}

/** @deprecated use lineNet - kept for older imports */
export function lineTotal(item: LineItem) {
  return lineNet(item);
}

export function docTotals(data: DocData) {
  const net = data.items.reduce((sum, item) => sum + lineNet(item), 0);
  const vatBeforeDiscount = data.items.reduce((sum, item) => sum + lineVat(item), 0);
  const discountPercent = Math.min(100, Math.max(0, Number(data.discountPercent) || 0));
  const discount = net * (discountPercent / 100);
  const scale = net > 0 ? (net - discount) / net : 1;
  const netAfter = net - discount;
  const vat = vatBeforeDiscount * scale;
  const gross = netAfter + vat;
  return { net, discount, discountPercent, netAfter, vat, gross };
}

export function docSubtotal(data: DocData) {
  return docTotals(data).net;
}

function normalizeItem(raw: Partial<LineItem> | undefined): LineItem {
  return {
    id: raw?.id || uid(),
    description: raw?.description || "",
    qty: Number(raw?.qty) || 0,
    price: Number(raw?.price) || 0,
    vatRate: raw?.vatRate == null ? 23 : Number(raw.vatRate) || 0,
  };
}

export function normalizeDoc(parsed: Partial<DocData> & { type?: string }): DocData {
  const type = (ALL_DOC_TYPES.includes(parsed.type as DocType) ? parsed.type : "invoice") as DocType;
  const base = defaultDoc(type);
  const status = (["draft", "sent", "paid", "cancelled"].includes(parsed.status as string) ? parsed.status : "draft") as DocStatus;
  const template = (["classic", "modern", "minimal"].includes(parsed.template as string) ? parsed.template : "classic") as DocTemplate;
  return {
    ...base,
    ...parsed,
    id: parsed.id || uid(),
    type,
    status,
    template,
    seller: { ...base.seller, ...(parsed.seller || {}) },
    buyer: { ...base.buyer, ...(parsed.buyer || {}) },
    items: parsed.items?.length ? parsed.items.map(normalizeItem) : base.items,
    discountPercent: Number(parsed.discountPercent) || 0,
    logoDataUrl: parsed.logoDataUrl || "",
    signatureSeller: parsed.signatureSeller || "",
    signatureBuyer: parsed.signatureBuyer || "",
    paymentMethod: parsed.paymentMethod ?? base.paymentMethod,
    bankName: parsed.bankName || "",
    iban: parsed.iban || "",
    swift: parsed.swift || "",
    place: parsed.place || "",
    validUntil: parsed.validUntil || base.validUntil,
  };
}

export function loadDoc(): DocData {
  if (typeof window === "undefined") return defaultDoc();
  try {
    const raw =
      localStorage.getItem(DOC_STORAGE_KEY) ||
      localStorage.getItem("devstudioit-docs-v2") ||
      localStorage.getItem("devstudioit-docs-v1");
    if (!raw) return defaultDoc();
    return normalizeDoc(JSON.parse(raw) as Partial<DocData>);
  } catch {
    return defaultDoc();
  }
}

export function saveDoc(data: DocData) {
  try {
    localStorage.setItem(DOC_STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

const NDA_BODY =
  "1. The Receiving Party shall keep Confidential Information secret and use it only for the stated purpose.\n2. Confidential Information excludes data that is public, independently developed, or required by law to disclose.\n3. Obligations survive for 3 years after termination of discussions.\n4. Upon request, materials containing Confidential Information shall be returned or destroyed.\n5. This agreement is governed by the law of the Seller's country of establishment.";

const CONTRACT_BODY =
  "1. The Contractor shall provide the services described in the annex.\n2. The Client shall pay the agreed fee within 14 days of invoice.\n3. This agreement enters into force on the date of signature.\n4. Either party may terminate with 30 days written notice.\n5. Disputes shall be resolved by the court competent for the Contractor's seat.";

export function sampleDoc(type: DocType = "invoice"): DocData {
  const base = defaultDoc(type);
  const commercialItems: LineItem[] = [
    { id: "i1", description: "Design package - starter", qty: 1, price: 2500, vatRate: 23 },
    { id: "i2", description: "Monthly support", qty: 1, price: 400, vatRate: 23 },
  ];

  return {
    ...base,
    type,
    place: "Warsaw",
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
    items: isAgreement(type) ? [emptyItem()] : commercialItems,
    discountPercent: type === "quote" ? 5 : 0,
    paymentMethod: "Bank transfer",
    bankName: "Example Bank",
    iban: "PL00 0000 0000 0000 0000 0000 0000",
    swift: "EXAMPLPW",
    notes: isAgreement(type) ? "" : "Please pay by bank transfer within the due date.",
    signatureSeller: "Jan Kowalski",
    signatureBuyer: "Anna Nowak",
    contractTitle: type === "nda" ? "Mutual non-disclosure agreement" : "Service agreement",
    contractBody: type === "nda" ? NDA_BODY : CONTRACT_BODY,
  };
}
