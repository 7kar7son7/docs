import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { jsPDF } from "jspdf";
import { AlignmentType, Document, HeadingLevel, Packer, Paragraph, Table, TableCell, TableRow, TextRun, WidthType } from "docx";

const outDir = join(process.cwd(), "tmp-exports");
mkdirSync(outDir, { recursive: true });

const data = {
  type: "invoice",
  number: "FV/TEST-001",
  issueDate: "2026-11-29",
  dueDate: "2026-12-13",
  currency: "PLN",
  notes: "Payment within 14 days.",
  seller: { name: "Ada Nowak", company: "DevStudioIT", address: "Warsaw", email: "ada@devstudioit.app", phone: "+48 111", taxId: "5250000000" },
  buyer: { name: "Bob Kowalski", company: "Acme Sp. z o.o.", address: "Krakow", email: "bob@acme.pl", phone: "+48 222", taxId: "5251111111" },
  items: [
    { description: "Consulting", qty: 2, price: 500 },
    { description: "Support", qty: 1, price: 250 },
  ],
};

const subtotal = data.items.reduce((s, i) => s + i.qty * i.price, 0);

const txt = [
  "INVOICE",
  `Number: ${data.number}`,
  `Issue: ${data.issueDate}`,
  `Due: ${data.dueDate}`,
  "",
  "Seller",
  data.seller.company,
  data.seller.name,
  "",
  "Buyer",
  data.buyer.company,
  "",
  ...data.items.map((i) => `${i.description}\t${i.qty}\t${i.price}\t${(i.qty * i.price).toFixed(2)}`),
  "",
  `Subtotal: ${subtotal.toFixed(2)} ${data.currency}`,
  "",
  data.notes,
].join("\n");

writeFileSync(join(outDir, "invoice.txt"), txt);
writeFileSync(join(outDir, "invoice.json"), JSON.stringify(data, null, 2));
writeFileSync(
  join(outDir, "invoice.html"),
  `<!doctype html><html><body><h1>Invoice ${data.number}</h1><p>${subtotal.toFixed(2)} ${data.currency}</p></body></html>`,
);

const pdf = new jsPDF();
pdf.setFontSize(18);
pdf.text("Invoice", 14, 20);
pdf.setFontSize(11);
pdf.text(`${data.number} · ${data.issueDate}`, 14, 30);
pdf.text(`${data.seller.company} → ${data.buyer.company}`, 14, 40);
pdf.text(`Total: ${subtotal.toFixed(2)} ${data.currency}`, 14, 50);
writeFileSync(join(outDir, "invoice.pdf"), Buffer.from(pdf.output("arraybuffer")));

const cell = (text) =>
  new TableCell({
    width: { size: 2250, type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun(String(text))] })],
  });

const doc = new Document({
  sections: [
    {
      children: [
        new Paragraph({ text: "Invoice", heading: HeadingLevel.HEADING_1 }),
        new Paragraph({ text: data.number }),
        new Paragraph({ text: `${data.seller.company} → ${data.buyer.company}` }),
        new Table({
          width: { size: 9000, type: WidthType.DXA },
          rows: [
            new TableRow({ children: ["Description", "Qty", "Price", "Total"].map(cell) }),
            ...data.items.map(
              (i) =>
                new TableRow({
                  children: [i.description, i.qty, i.price.toFixed(2), (i.qty * i.price).toFixed(2)].map(cell),
                }),
            ),
          ],
        }),
        new Paragraph({
          alignment: AlignmentType.RIGHT,
          children: [new TextRun({ text: `Subtotal: ${subtotal.toFixed(2)} ${data.currency}`, bold: true })],
        }),
      ],
    },
  ],
});

const buf = await Packer.toBuffer(doc);
writeFileSync(join(outDir, "invoice.docx"), buf);

console.log("exports ok:", ["txt", "json", "html", "pdf", "docx"].join(", "), "→", outDir);
