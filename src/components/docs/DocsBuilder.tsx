"use client";

import { ChevronDown, Download, Eye, FilePlus2, FileUp, ImagePlus, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { defaultDoc, loadDoc, normalizeDoc, sampleDoc, saveDoc, uid, type DocData, type DocType } from "@/config/docs";
import type { Dict } from "@/i18n";
import { runExport, type ExportFormat } from "@/lib/docExport";
import { saveToLibrary } from "@/lib/docLibrary";
import { processLogoFile } from "@/lib/logo";
import { takeNextNumber } from "@/lib/numbering";
import { DocForm } from "./DocForm";
import { DocPreview } from "./DocPreview";
import { SavedDocs } from "./SavedDocs";

const EXPORTS: { id: ExportFormat; ext: string }[] = [
  { id: "pdf", ext: "PDF" },
  { id: "docx", ext: "DOCX" },
  { id: "txt", ext: "TXT" },
  { id: "html", ext: "HTML" },
  { id: "json", ext: "JSON" },
  { id: "print", ext: "Print" },
];

export function DocsBuilder({ labels, adLabel }: { labels: Dict["builder"]; adLabel: string }) {
  const [data, setData] = useState<DocData>(defaultDoc);
  const [ready, setReady] = useState(false);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [menuOpen, setMenuOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [libraryTick, setLibraryTick] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const logoRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setData(loadDoc());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    saveDoc(data);
  }, [data, ready]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  async function onExport(format: ExportFormat) {
    setMenuOpen(false);
    setBusy(true);
    setStatus("");
    try {
      await runExport(format, data, labels);
      setStatus(format === "print" ? labels.exportPrintDone : labels.exportDone.replace("{format}", format.toUpperCase()));
    } catch (err) {
      console.error(err);
      setStatus(labels.exportError);
    } finally {
      setBusy(false);
    }
  }

  function onNew() {
    const type = data.type;
    const next = defaultDoc(type);
    next.number = takeNextNumber(type);
    next.logoDataUrl = data.logoDataUrl;
    next.seller = data.seller;
    next.bankName = data.bankName;
    next.iban = data.iban;
    next.swift = data.swift;
    next.paymentMethod = data.paymentMethod;
    next.template = data.template;
    setData(next);
    saveDoc(next);
    setStatus(labels.newDocDone);
  }

  function onReset() {
    if (!window.confirm(labels.resetConfirm)) return;
    const next = defaultDoc(data.type);
    next.number = takeNextNumber(data.type);
    setData(next);
    saveDoc(next);
    setStatus(labels.resetDone);
  }

  function onSample() {
    const next = sampleDoc(data.type);
    setData(next);
    saveDoc(next);
    setStatus(labels.sampleLoaded);
  }

  function onSaveLibrary() {
    saveToLibrary(data);
    setLibraryTick((n) => n + 1);
    setStatus(labels.librarySaved);
  }

  async function onToolbarLogo(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    try {
      const processed = await processLogoFile(file);
      setData((prev) => ({ ...prev, logoDataUrl: processed.dataUrl }));
      setStatus(labels.logoReady);
      setMobileTab("preview");
    } catch {
      setStatus(labels.logoError);
    } finally {
      setBusy(false);
      if (logoRef.current) logoRef.current.value = "";
    }
  }

  function onImportFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<DocData>;
        if (!parsed?.seller || !parsed?.buyer) throw new Error("invalid");
        setData(normalizeDoc({ ...parsed, id: parsed.id || uid(), type: parsed.type as DocType }));
        setStatus(labels.importDone);
      } catch {
        setStatus(labels.importError);
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2 print:hidden">
        <div ref={menuRef} className="relative">
          <button type="button" className="btn-primary" disabled={busy} aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((o) => !o)}>
            <Download className="size-4" />
            {labels.download}
            <ChevronDown className="size-4 opacity-80" />
          </button>
          {menuOpen && (
            <div role="menu" className="card-solid absolute start-0 z-40 mt-2 w-56 overflow-hidden p-1.5 shadow-2xl">
              {EXPORTS.map((item) => (
                <button key={item.id} type="button" role="menuitem" className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm hover:bg-brand-500/10" onClick={() => onExport(item.id)}>
                  <span>{labels.exports[item.id]}</span>
                  <span className="text-[10px] font-bold tracking-wider uppercase muted">{item.ext}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <button type="button" className="btn-secondary" onClick={() => onExport("pdf")} disabled={busy}>
          <Download className="size-4" />
          {labels.downloadPdf}
        </button>
        <button type="button" className="btn-secondary" onClick={onNew}>
          <FilePlus2 className="size-4" />
          {labels.newDoc}
        </button>
        <button type="button" className="btn-secondary" disabled={busy} onClick={() => logoRef.current?.click()}>
          <ImagePlus className="size-4" />
          {labels.uploadLogo}
        </button>
        <input
          ref={logoRef}
          type="file"
          accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => void onToolbarLogo(e.target.files?.[0])}
        />
        <button type="button" className="btn-secondary" onClick={onSample}>
          <Sparkles className="size-4" />
          {labels.loadSample}
        </button>
        <button type="button" className="btn-secondary" onClick={() => fileRef.current?.click()}>
          <FileUp className="size-4" />
          {labels.importJson}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportFile(file);
            e.target.value = "";
          }}
        />
        <button type="button" className="btn-secondary" onClick={onReset}>
          <RotateCcw className="size-4" />
          {labels.reset}
        </button>
        <span className="ms-auto text-xs muted">{status || (ready ? labels.saved : "...")}</span>
        <div className="flex rounded-xl border border-soft p-1 lg:hidden">
          <button type="button" className={`btn h-9 rounded-lg px-3 ${mobileTab === "edit" ? "bg-brand-500/15 text-brand-700 dark:text-brand-300" : ""}`} onClick={() => setMobileTab("edit")}>
            <Pencil className="size-4" />
            {labels.edit}
          </button>
          <button type="button" className={`btn h-9 rounded-lg px-3 ${mobileTab === "preview" ? "bg-brand-500/15 text-brand-700 dark:text-brand-300" : ""}`} onClick={() => setMobileTab("preview")}>
            <Eye className="size-4" />
            {labels.preview}
          </button>
        </div>
      </div>

      <AdSlot placement="top" label={adLabel} className="print:hidden" />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] print:block">
        <div className={`grid gap-4 print:hidden ${mobileTab === "preview" ? "hidden lg:grid" : ""}`}>
          <div className="card rounded-3xl p-4 sm:p-6">
            <SavedDocs
              key={libraryTick}
              labels={labels}
              currentId={data.id}
              onOpen={(doc) => {
                setData(normalizeDoc(doc));
                setMobileTab("preview");
              }}
              onSaveCurrent={onSaveLibrary}
              onStatus={setStatus}
            />
          </div>
          <div className="card rounded-3xl p-4 sm:p-6">
            <DocForm data={data} labels={labels} onChange={setData} onStatus={setStatus} />
          </div>
        </div>
        <div className={`print:contents ${mobileTab === "edit" ? "hidden lg:block" : ""}`}>
          <div className="doc-preview-frame overflow-auto rounded-3xl border border-soft bg-[#e8e6f0] p-3 sm:p-5 dark:bg-[#0c0a14] print:border-0 print:bg-white print:p-0">
            <DocPreview data={data} labels={labels} />
          </div>
          <AdSlot placement="top" label={adLabel} className="mt-4 print:hidden" />
        </div>
      </div>
    </div>
  );
}
