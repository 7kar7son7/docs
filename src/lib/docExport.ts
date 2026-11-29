import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import { jsPDF } from "jspdf";
import { docSubtotal, lineTotal, type DocData } from "@/config/docs";
import type { Dict } from "@/i18n";

export type ExportFormat = "pdf" | "docx" | "txt" | "html" | "json" | "print";

type Labels = Dict["builder"];

function money(n: number, currency: string) {
  return `${n.toFixed(2)} ${currency}`;
}

function fileBase(data: DocData) {
  const raw = (data.number || data.type || "document").replace(/[^\w\-]+/g, "-").replace(/-+/g, "-");
  return raw.slice(0, 60) || "document";
}

function typeTitle(data: DocData, labels: Labels) {
  return labels.types[data.type];
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function partyLines(p: DocData["seller"]) {
  return [p.company || p.name, p.name && p.company ? p.name : "", p.address, p.taxId ? `NIP/VAT: ${p.taxId}` : "", p.email, p.phone].filter(Boolean);
}

export function docToPlainText(data: DocData, labels: Labels): string {
  const lines: string[] = [];
  lines.push(typeTitle(data, labels).toUpperCase());
  lines.push(`${labels.number}: ${data.number}`);
  lines.push(`${labels.issueDate}: ${data.issueDate}`);
  if (data.type !== "contract") lines.push(`${labels.dueDate}: ${data.dueDate}`);
  lines.push("", labels.seller, ...partyLines(data.seller), "", labels.buyer, ...partyLines(data.buyer), "");

  if (data.type === "contract") {
    if (data.contractTitle) lines.push(data.contractTitle, "");
    lines.push(data.contractBody || "");
  } else {
    lines.push(`${labels.description}\t${labels.qty}\t${labels.price}\t${labels.lineTotal}`);
    for (const item of data.items) {
      lines.push(`${item.description}\t${item.qty}\t${item.price}\t${lineTotal(item).toFixed(2)}`);
    }
    lines.push("", `${labels.subtotal}: ${money(docSubtotal(data), data.currency)}`);
  }

  if (data.notes) lines.push("", `${labels.notes}:`, data.notes);
  return lines.join("\n").trim() + "\n";
}

export function docToHtml(data: DocData, labels: Labels): string {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const title = esc(typeTitle(data, labels));
  const party = (label: string, p: DocData["seller"]) =>
    `<div class="party"><h3>${esc(label)}</h3>${partyLines(p)
      .map((l) => `<p>${esc(l)}</p>`)
      .join("")}</div>`;

  let body = "";
  if (data.type === "contract") {
    body = `<h2>${esc(data.contractTitle || title)}</h2><pre>${esc(data.contractBody)}</pre>`;
  } else {
    body = `<table><thead><tr><th>${esc(labels.description)}</th><th>${esc(labels.qty)}</th><th>${esc(labels.price)}</th><th>${esc(labels.lineTotal)}</th></tr></thead><tbody>${data.items
      .map((i) => `<tr><td>${esc(i.description)}</td><td>${i.qty}</td><td>${i.price.toFixed(2)}</td><td>${lineTotal(i).toFixed(2)}</td></tr>`)
      .join("")}</tbody></table><p class="total"><strong>${esc(labels.subtotal)}: ${money(docSubtotal(data), data.currency)}</strong></p>`;
  }

  return `<!doctype html><html><head><meta charset="utf-8"/><title>${title} ${esc(data.number)}</title>
<style>body{font-family:system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#111}h1{margin:0 0 8px}.meta{color:#555;margin-bottom:24px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}pre{white-space:pre-wrap;font-family:inherit}.total{text-align:right;margin-top:12px}</style></head><body>
<h1>${title}</h1>
<div class="meta">${esc(labels.number)}: ${esc(data.number)} · ${esc(labels.issueDate)}: ${esc(data.issueDate)}${data.type !== "contract" ? ` · ${esc(labels.dueDate)}: ${esc(data.dueDate)}` : ""}</div>
<div class="grid">${party(labels.seller, data.seller)}${party(labels.buyer, data.buyer)}</div>
${body}
${data.notes ? `<h3>${esc(labels.notes)}</h3><p>${esc(data.notes)}</p>` : ""}
</body></html>`;
}

export function exportTxt(data: DocData, labels: Labels) {
  downloadBlob(new Blob([docToPlainText(data, labels)], { type: "text/plain;charset=utf-8" }), `${fileBase(data)}.txt`);
}

export function exportHtml(data: DocData, labels: Labels) {
  downloadBlob(new Blob([docToHtml(data, labels)], { type: "text/html;charset=utf-8" }), `${fileBase(data)}.html`);
}

export function exportJson(data: DocData) {
  downloadBlob(new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" }), `${fileBase(data)}.json`);
}

export function exportPdf(data: DocData, labels: Labels) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 48;
  let y = margin;
  const write = (text: string, opts: { size?: number; bold?: boolean; gap?: number } = {}) => {
    const size = opts.size ?? 11;
    doc.setFont("helvetica", opts.bold ? "bold" : "normal");
    doc.setFontSize(size);
    const lines = doc.splitTextToSize(text, pageW - margin * 2) as string[];
    doc.text(lines, margin, y);
    y += lines.length * (size + 3) + (opts.gap ?? 4);
  };

  write(typeTitle(data, labels), { size: 18, bold: true, gap: 6 });
  write(`${labels.number}: ${data.number}`, { size: 11, gap: 2 });
  write(`${labels.issueDate}: ${data.issueDate}`, { size: 11, gap: 2 });
  if (data.type !== "contract") write(`${labels.dueDate}: ${data.dueDate}`, { size: 11, gap: 10 });
  else y += 8;

  write(labels.seller, { size: 12, bold: true, gap: 2 });
  write(partyLines(data.seller).join("\n") || "-", { size: 10, gap: 8 });
  write(labels.buyer, { size: 12, bold: true, gap: 2 });
  write(partyLines(data.buyer).join("\n") || "-", { size: 10, gap: 12 });

  if (data.type === "contract") {
    if (data.contractTitle) write(data.contractTitle, { size: 13, bold: true, gap: 8 });
    write(data.contractBody || "", { size: 11, gap: 8 });
  } else {
    write(`${labels.description} | ${labels.qty} | ${labels.price} | ${labels.lineTotal}`, { size: 10, bold: true, gap: 4 });
    for (const item of data.items) {
      write(`${item.description} | ${item.qty} | ${item.price.toFixed(2)} | ${lineTotal(item).toFixed(2)}`, { size: 10, gap: 2 });
    }
    y += 8;
    write(`${labels.subtotal}: ${money(docSubtotal(data), data.currency)}`, { size: 12, bold: true, gap: 8 });
  }

  if (data.notes) {
    write(labels.notes, { size: 11, bold: true, gap: 2 });
    write(data.notes, { size: 10 });
  }

  doc.save(`${fileBase(data)}.pdf`);
}

function partyParas(title: string, p: DocData["seller"]) {
  return [
    new Paragraph({ text: title, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }),
    ...partyLines(p).map((line) => new Paragraph(line)),
  ];
}

export async function exportDocx(data: DocData, labels: Labels) {
  const children: (Paragraph | Table)[] = [
    new Paragraph({ text: typeTitle(data, labels), heading: HeadingLevel.TITLE }),
    new Paragraph(`${labels.number}: ${data.number}`),
    new Paragraph(`${labels.issueDate}: ${data.issueDate}`),
  ];
  if (data.type !== "contract") children.push(new Paragraph(`${labels.dueDate}: ${data.dueDate}`));
  children.push(...partyParas(labels.seller, data.seller), ...partyParas(labels.buyer, data.buyer));

  if (data.type === "contract") {
    if (data.contractTitle) children.push(new Paragraph({ text: data.contractTitle, heading: HeadingLevel.HEADING_2 }));
    for (const line of (data.contractBody || "").split("\n")) children.push(new Paragraph(line || " "));
  } else {
    children.push(new Paragraph({ text: labels.items, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }));
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [labels.description, labels.qty, labels.price, labels.lineTotal].map(
              (t) =>
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: t, bold: true })] })],
                  width: { size: 25, type: WidthType.PERCENTAGE },
                }),
            ),
          }),
          ...data.items.map(
            (item) =>
              new TableRow({
                children: [item.description, String(item.qty), item.price.toFixed(2), lineTotal(item).toFixed(2)].map(
                  (t) =>
                    new TableCell({
                      children: [new Paragraph(t)],
                      width: { size: 25, type: WidthType.PERCENTAGE },
                    }),
                ),
              }),
          ),
        ],
      }),
    );
    children.push(
      new Paragraph({
        alignment: AlignmentType.RIGHT,
        spacing: { before: 200 },
        children: [new TextRun({ text: `${labels.subtotal}: ${money(docSubtotal(data), data.currency)}`, bold: true })],
      }),
    );
  }

  if (data.notes) {
    children.push(new Paragraph({ text: labels.notes, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }));
    children.push(new Paragraph(data.notes));
  }

  const out = new Document({ sections: [{ children }] });
  downloadBlob(await Packer.toBlob(out), `${fileBase(data)}.docx`);
}

export async function runExport(format: ExportFormat, data: DocData, labels: Labels) {
  switch (format) {
    case "pdf":
      exportPdf(data, labels);
      return;
    case "docx":
      await exportDocx(data, labels);
      return;
    case "txt":
      exportTxt(data, labels);
      return;
    case "html":
      exportHtml(data, labels);
      return;
    case "json":
      exportJson(data);
      return;
    case "print":
      window.print();
      return;
  }
}
