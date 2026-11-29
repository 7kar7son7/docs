import { docTotals, type DocData, type DocStatus } from "@/config/docs";

export type SavedDocMeta = {
  id: string;
  type: DocData["type"];
  number: string;
  status: DocStatus;
  template: DocData["template"];
  buyer: string;
  seller: string;
  issueDate: string;
  currency: string;
  gross: number;
  updatedAt: string;
};

const LIST_KEY = "devstudioit-docs-library-v1";
const ENTRY_PREFIX = "devstudioit-docs-entry:";

function readList(): SavedDocMeta[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(localStorage.getItem(LIST_KEY) || "[]") as SavedDocMeta[];
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function writeList(list: SavedDocMeta[]) {
  try {
    localStorage.setItem(LIST_KEY, JSON.stringify(list.slice(0, 100)));
  } catch {}
}

function metaFrom(data: DocData): SavedDocMeta {
  const totals = docTotals(data);
  return {
    id: data.id,
    type: data.type,
    number: data.number,
    status: data.status,
    template: data.template,
    buyer: data.buyer.company || data.buyer.name || "-",
    seller: data.seller.company || data.seller.name || "-",
    issueDate: data.issueDate,
    currency: data.currency,
    gross: totals.gross,
    updatedAt: new Date().toISOString(),
  };
}

export function listSavedDocs(): SavedDocMeta[] {
  return readList().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function loadSavedDoc(id: string): DocData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(ENTRY_PREFIX + id);
    if (!raw) return null;
    return JSON.parse(raw) as DocData;
  } catch {
    return null;
  }
}

export function saveToLibrary(data: DocData): SavedDocMeta {
  const meta = metaFrom(data);
  try {
    localStorage.setItem(ENTRY_PREFIX + data.id, JSON.stringify(data));
  } catch {}
  const list = readList().filter((x) => x.id !== data.id);
  list.unshift(meta);
  writeList(list);
  return meta;
}

export function removeFromLibrary(id: string) {
  try {
    localStorage.removeItem(ENTRY_PREFIX + id);
  } catch {}
  writeList(readList().filter((x) => x.id !== id));
}

export function updateLibraryStatus(id: string, status: DocStatus) {
  const list = readList().map((item) => (item.id === id ? { ...item, status, updatedAt: new Date().toISOString() } : item));
  writeList(list);
  const full = loadSavedDoc(id);
  if (full) {
    try {
      localStorage.setItem(ENTRY_PREFIX + id, JSON.stringify({ ...full, status }));
    } catch {}
  }
}
