"use client";

import { FolderOpen, Save, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import type { DocData } from "@/config/docs";
import type { Dict } from "@/i18n";
import { listSavedDocs, loadSavedDoc, removeFromLibrary, type SavedDocMeta } from "@/lib/docLibrary";

export function SavedDocs({
  labels,
  currentId,
  onOpen,
  onSaveCurrent,
  onStatus,
}: {
  labels: Dict["builder"];
  currentId: string;
  onOpen: (doc: DocData) => void;
  onSaveCurrent: () => void;
  onStatus?: (msg: string) => void;
}) {
  const [items, setItems] = useState<SavedDocMeta[]>([]);

  function refresh() {
    setItems(listSavedDocs());
  }

  useEffect(() => {
    refresh();
  }, [currentId]);

  function open(id: string) {
    const doc = loadSavedDoc(id);
    if (!doc) {
      onStatus?.(labels.libraryMissing);
      refresh();
      return;
    }
    onOpen(doc);
    onStatus?.(labels.libraryOpened);
  }

  function remove(id: string) {
    if (!window.confirm(labels.libraryDeleteConfirm)) return;
    removeFromLibrary(id);
    refresh();
    onStatus?.(labels.libraryRemoved);
  }

  return (
    <section className="grid gap-3 rounded-2xl border border-soft bg-[var(--input)]/30 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-bold tracking-widest uppercase muted">{labels.library}</h2>
        <button type="button" className="btn-secondary h-9 px-3 text-xs" onClick={() => { onSaveCurrent(); refresh(); }}>
          <Save className="size-3.5" />
          {labels.saveToLibrary}
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-sm muted">{labels.libraryEmpty}</p>
      ) : (
        <ul className="grid max-h-48 gap-2 overflow-auto">
          {items.map((item) => (
            <li key={item.id} className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${item.id === currentId ? "border-brand-500 bg-brand-500/10" : "border-soft"}`}>
              <button type="button" className="min-w-0 flex-1 text-start" onClick={() => open(item.id)}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold">{item.number || labels.types[item.type]}</span>
                  <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide dark:bg-white/10">
                    {labels.statuses[item.status]}
                  </span>
                </div>
                <div className="truncate text-xs muted">
                  {labels.types[item.type]} · {item.buyer} · {item.issueDate}
                  {!Number.isNaN(item.gross) ? ` · ${item.gross.toFixed(2)} ${item.currency}` : ""}
                </div>
              </button>
              <button type="button" className="btn-ghost h-8 px-2" aria-label={labels.libraryOpen} onClick={() => open(item.id)}>
                <FolderOpen className="size-3.5" />
              </button>
              <button type="button" className="btn-ghost h-8 px-2" aria-label={labels.remove} onClick={() => remove(item.id)}>
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
