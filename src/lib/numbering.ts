import type { DocType } from "@/config/docs";

const KEY = "devstudioit-docs-seq-v1";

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

type SeqStore = Partial<Record<DocType, Record<string, number>>>;

function year() {
  return String(new Date().getFullYear());
}

function read(): SeqStore {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(KEY) || "{}") as SeqStore;
  } catch {
    return {};
  }
}

function write(store: SeqStore) {
  try {
    localStorage.setItem(KEY, JSON.stringify(store));
  } catch {}
}

export function formatDocNumber(type: DocType, seq: number, y = year()) {
  return `${PREFIX[type]}/${y}/${String(seq).padStart(3, "0")}`;
}

export function peekNextNumber(type: DocType): string {
  const store = read();
  const y = year();
  const seq = (store[type]?.[y] || 0) + 1;
  return formatDocNumber(type, seq, y);
}

/** Reserve and return the next sequential number for this document type. */
export function takeNextNumber(type: DocType): string {
  const store = read();
  const y = year();
  const current = store[type]?.[y] || 0;
  const next = current + 1;
  store[type] = { ...(store[type] || {}), [y]: next };
  write(store);
  return formatDocNumber(type, next, y);
}

export function docTypePrefix(type: DocType) {
  return PREFIX[type];
}
