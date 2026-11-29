export type Dict = {
  meta: {
    siteName: string;
    tagline: string;
    homeTitle: string;
    homeDescription: string;
    keywords: string;
  };
  nav: {
    builder: string;
    language: string;
    theme: string;
    menu: string;
    close: string;
    network: string;
  };
  home: {
    badge: string;
    titleA: string;
    titleB: string;
    subtitle: string;
    whyTitle: string;
    why: { t: string; d: string }[];
    faqTitle: string;
    faq: { q: string; a: string }[];
    ctaTitle: string;
    ctaText: string;
    ctaButton: string;
    stepsTitle: string;
    steps: { t: string; d: string }[];
  };
  builder: {
    documentType: string;
    types: { invoice: string; quote: string; contract: string; receipt: string };
    number: string;
    issueDate: string;
    dueDate: string;
    currency: string;
    seller: string;
    buyer: string;
    company: string;
    contactName: string;
    address: string;
    email: string;
    phone: string;
    taxId: string;
    items: string;
    description: string;
    qty: string;
    price: string;
    lineTotal: string;
    subtotal: string;
    notes: string;
    contract: string;
    contractTitle: string;
    contractBody: string;
    addItem: string;
    remove: string;
    download: string;
    downloadPdf: string;
    reset: string;
    resetConfirm: string;
    resetDone: string;
    loadSample: string;
    sampleLoaded: string;
    importJson: string;
    importDone: string;
    importError: string;
    exportDone: string;
    exportPrintDone: string;
    exportError: string;
    preview: string;
    edit: string;
    saved: string;
    exports: {
      pdf: string;
      docx: string;
      txt: string;
      html: string;
      json: string;
      print: string;
    };
    placeholders: {
      item: string;
      contractTitle: string;
      contractBody: string;
    };
  };
  ads: { label: string };
  network: { title: string; subtitle: string };
};

export const en: Dict = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Free online document generator: invoices, quotes, contracts and receipts. PDF export, no account.",
    homeTitle: "Free Invoice & Contract Generator Online: PDF Documents",
    homeDescription:
      "Create invoices, quotes, service contracts and receipts free in your browser. Live preview and PDF/DOCX download. No signup. Data stays on your device.",
    keywords:
      "free invoice generator, create invoice pdf, quote generator, contract template online, receipt maker, faktura online, umowa pdf",
  },
  nav: {
    builder: "Documents",
    language: "Language",
    theme: "Toggle theme",
    menu: "Menu",
    close: "Close",
    network: "More DevStudioIT apps",
  },
  home: {
    badge: "100% free · Private · PDF export",
    titleA: "Create business documents.",
    titleB: "Free and online.",
    subtitle:
      "Build invoices, quotes, contracts and receipts in your browser. Preview live, then download PDF or DOCX. Nothing is uploaded.",
    whyTitle: "Why this document generator",
    why: [
      { t: "Private by design", d: "Your document data stays in local storage. We never upload invoices or contracts." },
      { t: "Four document types", d: "Switch between invoice, quote, contract and receipt with one click." },
      { t: "PDF and Word export", d: "Download clean files for clients, accounting or signatures." },
      { t: "No account needed", d: "Start immediately. Free forever, no watermark on exports." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "Is this document generator really free?",
        a: "Yes. Create and download documents with no registration, no watermark and no usage limits. The site is funded by advertising.",
      },
      {
        q: "Do you store my invoices on a server?",
        a: "No. Data is saved only in your browser (local storage). Clearing site data removes it.",
      },
      {
        q: "Can I download a PDF or Word file?",
        a: "Yes. Use Download to export PDF, DOCX, HTML, TXT or JSON, or print from your browser.",
      },
      {
        q: "Is this a legal substitute for an accountant?",
        a: "No. Templates are practical drafts. Check local tax and contract rules for your country before sending official documents.",
      },
    ],
    ctaTitle: "Need more free tools?",
    ctaText: "DevStudioIT also offers browser tools, hardware tests and a CV builder.",
    ctaButton: "Open DevStudioIT Tools",
    stepsTitle: "How it works",
    steps: [
      { t: "Choose a document", d: "Pick invoice, quote, contract or receipt." },
      { t: "Fill seller and buyer", d: "Add parties, line items or contract text." },
      { t: "Download", d: "Export PDF or DOCX. Files stay on your device." },
    ],
  },
  builder: {
    documentType: "Document type",
    types: { invoice: "Invoice", quote: "Quote", contract: "Contract", receipt: "Receipt" },
    number: "Number",
    issueDate: "Issue date",
    dueDate: "Due date",
    currency: "Currency",
    seller: "Seller / From",
    buyer: "Buyer / To",
    company: "Company",
    contactName: "Contact name",
    address: "Address",
    email: "Email",
    phone: "Phone",
    taxId: "Tax ID / NIP",
    items: "Line items",
    description: "Description",
    qty: "Qty",
    price: "Price",
    lineTotal: "Total",
    subtotal: "Subtotal",
    notes: "Notes",
    contract: "Contract text",
    contractTitle: "Contract title",
    contractBody: "Clauses",
    addItem: "Add item",
    remove: "Remove",
    download: "Download",
    downloadPdf: "PDF",
    reset: "Reset",
    resetConfirm: "Reset document and clear local draft?",
    resetDone: "Draft cleared",
    loadSample: "Load sample",
    sampleLoaded: "Sample loaded",
    importJson: "Import JSON",
    importDone: "JSON imported",
    importError: "Could not import that JSON file",
    exportDone: "Downloaded {format}",
    exportPrintDone: "Print dialog opened",
    exportError: "Export failed. Try another format.",
    preview: "Preview",
    edit: "Edit",
    saved: "Saved locally",
    exports: {
      pdf: "Download PDF",
      docx: "Word (DOCX)",
      txt: "Plain text",
      html: "HTML page",
      json: "Backup JSON",
      print: "Print / Save as PDF",
    },
    placeholders: {
      item: "Consulting / product name",
      contractTitle: "Service agreement",
      contractBody: "1. Scope of work...\n2. Payment terms...\n3. Termination...",
    },
  },
  ads: { label: "Ad" },
  network: {
    title: "More from DevStudioIT",
    subtitle: "Free apps that work together. Each one links the others so you always find what you need.",
  },
};
