import { AlignmentType, Document, HeadingLevel, ImageRun, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";
import { jsPDF } from "jspdf";
import { docTotals, isAgreement, lineNet, type DocData } from "@/config/docs";
import type { Dict } from "@/i18n";
import { dataUrlToUint8Array, logoDocxType, logoPdfFormat } from "@/lib/logo";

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

function totalsBlock(data: DocData, labels: Labels) {
  const t = docTotals(data);
  const lines = [
    `${labels.net}: ${money(t.net, data.currency)}`,
    t.discount > 0 ? `${labels.discount}: -${money(t.discount, data.currency)}` : "",
    `${labels.vat}: ${money(t.vat, data.currency)}`,
    `${labels.gross}: ${money(t.gross, data.currency)}`,
  ].filter(Boolean);
  return lines;
}

function paymentBlock(data: DocData, labels: Labels) {
  return [
    data.paymentMethod ? `${labels.paymentMethod}: ${data.paymentMethod}` : "",
    data.bankName ? `${labels.bankName}: ${data.bankName}` : "",
    data.iban ? `${labels.iban}: ${data.iban}` : "",
    data.swift ? `${labels.swift}: ${data.swift}` : "",
  ].filter(Boolean);
}

export function docToPlainText(data: DocData, labels: Labels): string {
  const lines: string[] = [];
  lines.push(typeTitle(data, labels).toUpperCase());
  lines.push(`${labels.number}: ${data.number}`);
  lines.push(`${labels.issueDate}: ${data.issueDate}`);
  if (data.place) lines.push(`${labels.place}: ${data.place}`);
  if (!isAgreement(data.type)) lines.push(`${labels.dueDate}: ${data.dueDate}`);
  if (data.type === "quote" && data.validUntil) lines.push(`${labels.validUntil}: ${data.validUntil}`);
  lines.push("", labels.seller, ...partyLines(data.seller), "", labels.buyer, ...partyLines(data.buyer), "");

  if (isAgreement(data.type)) {
    if (data.contractTitle) lines.push(data.contractTitle, "");
    lines.push(data.contractBody || "");
  } else {
    lines.push(`${labels.description}\t${labels.qty}\t${labels.price}\t${labels.vatRate}\t${labels.lineTotal}`);
    for (const item of data.items) {
      lines.push(`${item.description}\t${item.qty}\t${item.price}\t${item.vatRate}%\t${lineNet(item).toFixed(2)}`);
    }
    lines.push("", ...totalsBlock(data, labels));
    const pay = paymentBlock(data, labels);
    if (pay.length) lines.push("", labels.payment, ...pay);
  }

  if (data.notes) lines.push("", `${labels.notes}:`, data.notes);
  if (data.signatureSeller || data.signatureBuyer) {
    lines.push("", `${labels.signatureSeller}: ${data.signatureSeller || "-"}`, `${labels.signatureBuyer}: ${data.signatureBuyer || "-"}`);
  }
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
  if (isAgreement(data.type)) {
    body = `<h2>${esc(data.contractTitle || title)}</h2><pre>${esc(data.contractBody)}</pre>`;
  } else {
    body = `<table><thead><tr><th>${esc(labels.description)}</th><th>${esc(labels.qty)}</th><th>${esc(labels.price)}</th><th>${esc(labels.vatRate)}</th><th>${esc(labels.lineTotal)}</th></tr></thead><tbody>${data.items
      .map(
        (i) =>
          `<tr><td>${esc(i.description)}</td><td>${i.qty}</td><td>${i.price.toFixed(2)}</td><td>${i.vatRate}%</td><td>${lineNet(i).toFixed(2)}</td></tr>`,
      )
      .join("")}</tbody></table><div class="total">${totalsBlock(data, labels)
      .map((l) => `<p><strong>${esc(l)}</strong></p>`)
      .join("")}</div>`;
    const pay = paymentBlock(data, labels);
    if (pay.length) body += `<h3>${esc(labels.payment)}</h3>${pay.map((l) => `<p>${esc(l)}</p>`).join("")}`;
  }

  const logo = data.logoDataUrl ? `<img src="${data.logoDataUrl}" alt="" style="max-height:64px;margin-bottom:12px"/>` : "";

  return `<!doctype html><html><head><meta charset="utf-8"/><title>${title} ${esc(data.number)}</title>
<style>body{font-family:system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#111}h1{margin:0 0 8px}.meta{color:#555;margin-bottom:24px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border-bottom:1px solid #ddd;padding:8px;text-align:left}pre{white-space:pre-wrap;font-family:inherit}.total{text-align:right;margin-top:12px}.signs{display:grid;grid-template-columns:1fr 1fr;gap:40px;margin-top:48px}.signs p{border-top:1px solid #111;padding-top:8px;margin-top:40px}</style></head><body>
${logo}<h1>${title}</h1>
<div class="meta">${esc(labels.number)}: ${esc(data.number)} · ${esc(labels.issueDate)}: ${esc(data.issueDate)}${data.place ? ` · ${esc(labels.place)}: ${esc(data.place)}` : ""}${!isAgreement(data.type) ? ` · ${esc(labels.dueDate)}: ${esc(data.dueDate)}` : ""}</div>
<div class="grid">${party(labels.seller, data.seller)}${party(labels.buyer, data.buyer)}</div>
${body}
${data.notes ? `<h3>${esc(labels.notes)}</h3><p>${esc(data.notes)}</p>` : ""}
<div class="signs"><p>${esc(data.signatureSeller || labels.seller)}</p><p>${esc(data.signatureBuyer || labels.buyer)}</p></div>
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
    if (y + lines.length * (size + 3) > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = margin;
    }
    doc.text(lines, margin, y);
    y += lines.length * (size + 3) + (opts.gap ?? 4);
  };

  if (data.template === "modern") {
    doc.setFillColor(76, 29, 149);
    doc.rect(0, 0, pageW, 78, "F");
    doc.setTextColor(255, 255, 255);
    y = 36;
  }

  if (data.logoDataUrl) {
    try {
      const format = logoPdfFormat(data.logoDataUrl);
      const props = doc.getImageProperties(data.logoDataUrl);
      const maxW = 120;
      const maxH = 48;
      const ratio = Math.min(maxW / props.width, maxH / props.height, 1);
      const w = Math.max(24, props.width * ratio);
      const h = Math.max(16, props.height * ratio);
      doc.addImage(data.logoDataUrl, format, margin, y, w, h);
      y += h + 12;
    } catch {
      /* ignore bad logo */
    }
  }

  write(`${typeTitle(data, labels)}  ·  ${labels.statuses[data.status]}`, { size: 18, bold: true, gap: 6 });
  if (data.template === "modern") {
    doc.setTextColor(17, 24, 39);
    y = Math.max(y, 96);
  }
  write(`${labels.number}: ${data.number}`, { size: 11, gap: 2 });
  write(`${labels.issueDate}: ${data.issueDate}`, { size: 11, gap: 2 });
  if (data.place) write(`${labels.place}: ${data.place}`, { size: 11, gap: 2 });
  if (!isAgreement(data.type)) write(`${labels.dueDate}: ${data.dueDate}`, { size: 11, gap: 2 });
  if (data.type === "quote" && data.validUntil) write(`${labels.validUntil}: ${data.validUntil}`, { size: 11, gap: 2 });
  y += 8;

  write(labels.seller, { size: 12, bold: true, gap: 2 });
  write(partyLines(data.seller).join("\n") || "-", { size: 10, gap: 8 });
  write(labels.buyer, { size: 12, bold: true, gap: 2 });
  write(partyLines(data.buyer).join("\n") || "-", { size: 10, gap: 12 });

  if (isAgreement(data.type)) {
    if (data.contractTitle) write(data.contractTitle, { size: 13, bold: true, gap: 8 });
    write(data.contractBody || "", { size: 11, gap: 8 });
  } else {
    write(`${labels.description} | ${labels.qty} | ${labels.price} | VAT | ${labels.lineTotal}`, { size: 10, bold: true, gap: 4 });
    for (const item of data.items) {
      write(`${item.description} | ${item.qty} | ${item.price.toFixed(2)} | ${item.vatRate}% | ${lineNet(item).toFixed(2)}`, { size: 10, gap: 2 });
    }
    y += 8;
    for (const line of totalsBlock(data, labels)) write(line, { size: 11, bold: true, gap: 2 });
    const pay = paymentBlock(data, labels);
    if (pay.length) {
      y += 6;
      write(labels.payment, { size: 11, bold: true, gap: 2 });
      for (const line of pay) write(line, { size: 10, gap: 2 });
    }
  }

  if (data.notes) {
    y += 6;
    write(labels.notes, { size: 11, bold: true, gap: 2 });
    write(data.notes, { size: 10 });
  }

  y += 28;
  write(`${data.signatureSeller || labels.seller}          ${data.signatureBuyer || labels.buyer}`, { size: 10, gap: 2 });

  doc.save(`${fileBase(data)}.pdf`);
}

function partyParas(title: string, p: DocData["seller"]) {
  return [
    new Paragraph({ text: title, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }),
    ...partyLines(p).map((line) => new Paragraph(line)),
  ];
}

export async function exportDocx(data: DocData, labels: Labels) {
  const children: (Paragraph | Table)[] = [];

  if (data.logoDataUrl) {
    try {
      const bytes = dataUrlToUint8Array(data.logoDataUrl);
      const size = await new Promise<{ width: number; height: number }>((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 160;
          const maxH = 64;
          const ratio = Math.min(maxW / img.width, maxH / img.height, 1);
          resolve({
            width: Math.max(24, Math.round(img.width * ratio)),
            height: Math.max(16, Math.round(img.height * ratio)),
          });
        };
        img.onerror = () => resolve({ width: 140, height: 56 });
        img.src = data.logoDataUrl;
      });
      children.push(
        new Paragraph({
          children: [
            new ImageRun({
              type: logoDocxType(data.logoDataUrl),
              data: bytes,
              transformation: size,
            }),
          ],
          spacing: { after: 160 },
        }),
      );
    } catch {
      /* ignore bad logo */
    }
  }

  children.push(
    new Paragraph({ text: typeTitle(data, labels), heading: HeadingLevel.TITLE }),
    new Paragraph(`${labels.number}: ${data.number}`),
    new Paragraph(`${labels.issueDate}: ${data.issueDate}`),
  );
  if (data.place) children.push(new Paragraph(`${labels.place}: ${data.place}`));
  if (!isAgreement(data.type)) children.push(new Paragraph(`${labels.dueDate}: ${data.dueDate}`));
  if (data.type === "quote" && data.validUntil) children.push(new Paragraph(`${labels.validUntil}: ${data.validUntil}`));
  children.push(...partyParas(labels.seller, data.seller), ...partyParas(labels.buyer, data.buyer));

  if (isAgreement(data.type)) {
    if (data.contractTitle) children.push(new Paragraph({ text: data.contractTitle, heading: HeadingLevel.HEADING_2 }));
    for (const line of (data.contractBody || "").split("\n")) children.push(new Paragraph(line || " "));
  } else {
    children.push(new Paragraph({ text: labels.items, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }));
    children.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [labels.description, labels.qty, labels.price, labels.vatRate, labels.lineTotal].map(
              (t) =>
                new TableCell({
                  children: [new Paragraph({ children: [new TextRun({ text: t, bold: true })] })],
                  width: { size: 20, type: WidthType.PERCENTAGE },
                }),
            ),
          }),
          ...data.items.map(
            (item) =>
              new TableRow({
                children: [item.description, String(item.qty), item.price.toFixed(2), `${item.vatRate}%`, lineNet(item).toFixed(2)].map(
                  (t) =>
                    new TableCell({
                      children: [new Paragraph(t)],
                      width: { size: 20, type: WidthType.PERCENTAGE },
                    }),
                ),
              }),
          ),
        ],
      }),
    );
    for (const line of totalsBlock(data, labels)) {
      children.push(
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          spacing: { before: 80 },
          children: [new TextRun({ text: line, bold: true })],
        }),
      );
    }
    const pay = paymentBlock(data, labels);
    if (pay.length) {
      children.push(new Paragraph({ text: labels.payment, heading: HeadingLevel.HEADING_2, spacing: { before: 200 } }));
      for (const line of pay) children.push(new Paragraph(line));
    }
  }

  if (data.notes) {
    children.push(new Paragraph({ text: labels.notes, heading: HeadingLevel.HEADING_2, spacing: { before: 240 } }));
    children.push(new Paragraph(data.notes));
  }

  children.push(
    new Paragraph({ text: labels.signatures, heading: HeadingLevel.HEADING_2, spacing: { before: 320 } }),
    new Paragraph(`${data.signatureSeller || labels.seller} / ${data.signatureBuyer || labels.buyer}`),
  );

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
