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
    answer: string;
    typesTitle: string;
    typesIntro: string;
    typeCards: { id: string; t: string; d: string }[];
    useCasesTitle: string;
    useCases: { t: string; d: string }[];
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
    groups: { sales: string; ops: string; legal: string };
    types: {
      invoice: string;
      proforma: string;
      quote: string;
      creditNote: string;
      receipt: string;
      purchaseOrder: string;
      deliveryNote: string;
      contract: string;
      nda: string;
    };
    number: string;
    issueDate: string;
    dueDate: string;
    validUntil: string;
    place: string;
    currency: string;
    seller: string;
    buyer: string;
    company: string;
    contactName: string;
    address: string;
    email: string;
    phone: string;
    taxId: string;
    branding: string;
    uploadLogo: string;
    removeLogo: string;
    logoHint: string;
    logoReady: string;
    logoError: string;
    logoSaveDefault: string;
    logoUseDefault: string;
    status: string;
    statuses: { draft: string; sent: string; paid: string; cancelled: string };
    template: string;
    templates: { classic: string; modern: string; minimal: string };
    nextNumber: string;
    numberAssigned: string;
    addressBook: string;
    pickContact: string;
    saveContact: string;
    removeContact: string;
    contactSaved: string;
    contactApplied: string;
    contactRemoved: string;
    contactEmpty: string;
    library: string;
    libraryEmpty: string;
    saveToLibrary: string;
    librarySaved: string;
    libraryOpened: string;
    libraryRemoved: string;
    libraryMissing: string;
    libraryDeleteConfirm: string;
    libraryOpen: string;
    newDoc: string;
    newDocDone: string;
    items: string;
    description: string;
    qty: string;
    price: string;
    vatRate: string;
    lineTotal: string;
    net: string;
    discount: string;
    discountPercent: string;
    vat: string;
    gross: string;
    subtotal: string;
    payment: string;
    paymentMethod: string;
    bankName: string;
    iban: string;
    swift: string;
    signatures: string;
    signatureSeller: string;
    signatureBuyer: string;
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
      ndaTitle: string;
      ndaBody: string;
    };
  };
  ads: { label: string };
  network: { title: string; subtitle: string };
};

export const en: Dict = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Free online invoice, quote, contract and NDA generator with PDF export. No account. Private in your browser.",
    homeTitle: "Free Invoice Generator Online (PDF): Quotes, Contracts and NDA",
    homeDescription:
      "Free online invoice generator: create invoices, proformas, quotes, credit notes, purchase orders, delivery notes, contracts and NDAs. Add VAT, logo and IBAN, then download PDF or DOCX. No signup, data stays in your browser.",
    keywords:
      "free invoice generator, create invoice online free, invoice pdf download, free quote generator, proforma invoice template, credit note template, purchase order template, delivery note generator, free NDA generator, contract template online, service agreement pdf, receipt maker online, invoice generator no signup, private invoice maker",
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
    badge: "100% free · Private · 9 document types · PDF export",
    titleA: "Free invoice & contract generator.",
    titleB: "Online, no signup.",
    subtitle:
      "Create invoices, quotes, purchase orders, delivery notes, contracts and NDAs in your browser. Add VAT, bank details and logo, then download PDF or DOCX. Nothing is uploaded.",
    answer:
      "DevStudioIT Docs is a free online document generator for invoices, proformas, quotes, credit notes, receipts, purchase orders, delivery notes, service contracts and NDAs. It runs fully in the browser, supports VAT and company logos, and exports PDF or DOCX without registration.",
    typesTitle: "Document types you can generate for free",
    typesIntro: "One builder covers the most searched business documents. Switch type anytime and keep your seller, buyer and logo.",
    typeCards: [
      { id: "invoice", t: "Invoice generator", d: "Create a free invoice online with line items, VAT, due date, IBAN and PDF download." },
      { id: "proforma", t: "Proforma invoice", d: "Issue a proforma before payment. Same layout as an invoice, ready for clients." },
      { id: "quote", t: "Quote / estimate", d: "Build a price quote with validity date, discount and branded PDF export." },
      { id: "creditNote", t: "Credit note", d: "Prepare a credit note / correction document when you need to adjust a billed amount." },
      { id: "receipt", t: "Receipt maker", d: "Generate a simple receipt for services or products with totals and payment details." },
      { id: "purchaseOrder", t: "Purchase order", d: "Send a purchase order (PO) with items, prices and supplier/buyer details." },
      { id: "deliveryNote", t: "Delivery note", d: "Create a delivery note / packing slip for shipments and warehouse handoff." },
      { id: "contract", t: "Contract template", d: "Draft a service agreement with clauses and signature blocks, then export DOCX or PDF." },
      { id: "nda", t: "NDA generator", d: "Generate a mutual non-disclosure agreement online and download it for signature." },
    ],
    useCasesTitle: "Popular searches this tool answers",
    useCases: [
      { t: "Free invoice generator with PDF", d: "Fill seller and buyer, add VAT lines, upload a logo and download an invoice PDF in minutes." },
      { t: "Invoice template without signup", d: "No account wall. Drafts stay in local storage on your device." },
      { t: "Quote and proforma for freelancers", d: "Send a quote, then convert the same parties into a proforma or invoice." },
      { t: "Contract and NDA for small business", d: "Use ready clause text, signatures and Word/PDF export for clients." },
    ],
    whyTitle: "Why people choose this free document generator",
    why: [
      { t: "Private by design", d: "Document data stays in browser local storage. We never upload invoices, contracts or NDAs." },
      { t: "Nine high-intent document types", d: "Invoice, proforma, quote, credit note, receipt, purchase order, delivery note, contract and NDA." },
      { t: "VAT, discount, bank and logo", d: "Commercial docs support VAT rates, discounts, IBAN/SWIFT, payment method and company logo." },
      { t: "PDF and Word export", d: "Download clean PDF or DOCX files for clients, accounting or e-signature workflows." },
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      {
        q: "What is the best free invoice generator online with PDF download?",
        a: "DevStudioIT Docs lets you create invoices online for free, add VAT and a logo, then download PDF or DOCX with no signup. Data stays in your browser.",
      },
      {
        q: "Can I create an invoice without registering an account?",
        a: "Yes. Open the builder, fill the form and export immediately. No email, no password and no watermark.",
      },
      {
        q: "Do you store my invoices on a server?",
        a: "No. Drafts and logos are saved only in your browser local storage. Clearing site data removes them.",
      },
      {
        q: "Which business documents can I generate?",
        a: "Invoice, proforma, quote, credit note, receipt, purchase order, delivery note, service contract and NDA.",
      },
      {
        q: "Can I add VAT, IBAN and my company logo?",
        a: "Yes. Each line can have a VAT rate. You can set discount, bank details and upload a logo that appears in preview and exports.",
      },
      {
        q: "Can I download Word (DOCX) as well as PDF?",
        a: "Yes. Export PDF, DOCX, HTML, TXT or JSON, or use Print / Save as PDF from your browser.",
      },
      {
        q: "Is there a free NDA or contract template generator?",
        a: "Yes. Switch to Contract or NDA, edit clauses and signature names, then download PDF or DOCX.",
      },
      {
        q: "Is this a legal substitute for an accountant or lawyer?",
        a: "No. Templates are practical drafts. Check local tax and contract rules before sending official documents.",
      },
    ],
    ctaTitle: "Need more free tools?",
    ctaText: "DevStudioIT also offers browser tools, hardware tests and a CV builder.",
    ctaButton: "Open DevStudioIT Tools",
    stepsTitle: "How to create a free invoice or contract online",
    steps: [
      { t: "Choose the document type", d: "Pick invoice, quote, purchase order, contract, NDA or another template." },
      { t: "Fill parties and details", d: "Add seller/buyer, VAT lines, bank data, logo or contract clauses." },
      { t: "Download PDF or DOCX", d: "Export instantly. Files stay on your device and nothing is uploaded." },
    ],
  },
  builder: {
    documentType: "Document type",
    groups: { sales: "Sales", ops: "Orders & warehouse", legal: "Agreements" },
    types: {
      invoice: "Invoice",
      proforma: "Proforma",
      quote: "Quote",
      creditNote: "Credit note",
      receipt: "Receipt",
      purchaseOrder: "Purchase order",
      deliveryNote: "Delivery note",
      contract: "Contract",
      nda: "NDA",
    },
    number: "Number",
    issueDate: "Issue date",
    dueDate: "Due date",
    validUntil: "Valid until",
    place: "Place of issue",
    currency: "Currency",
    seller: "Seller / From",
    buyer: "Buyer / To",
    company: "Company",
    contactName: "Contact name",
    address: "Address",
    email: "Email",
    phone: "Phone",
    taxId: "Tax ID / NIP",
    branding: "Company logo",
    uploadLogo: "Upload logo",
    removeLogo: "Remove logo",
    logoHint: "PNG, JPG or WEBP. Added to preview, PDF and Word. Stays in your browser only.",
    logoReady: "Logo added to document",
    logoError: "Could not read that image. Try a smaller PNG or JPG (max 8 MB).",
    logoSaveDefault: "Remember as my logo",
    logoUseDefault: "Use saved logo",
    status: "Status",
    statuses: { draft: "Draft", sent: "Sent", paid: "Paid", cancelled: "Cancelled" },
    template: "Layout",
    templates: { classic: "Classic", modern: "Modern", minimal: "Minimal" },
    nextNumber: "Assign next number",
    numberAssigned: "Number set to {number}",
    addressBook: "Address book",
    pickContact: "Pick saved contact",
    saveContact: "Save contact",
    removeContact: "Remove contact",
    contactSaved: "Contact saved locally",
    contactApplied: "Contact applied",
    contactRemoved: "Contact removed",
    contactEmpty: "Fill company or name before saving a contact",
    library: "Saved documents",
    libraryEmpty: "No saved documents yet. Save the current draft to build your local list.",
    saveToLibrary: "Save to list",
    librarySaved: "Document saved to local list",
    libraryOpened: "Document opened from list",
    libraryRemoved: "Removed from list",
    libraryMissing: "Could not find that saved document",
    libraryDeleteConfirm: "Remove this document from the local list?",
    libraryOpen: "Open",
    newDoc: "New",
    newDocDone: "New document ready",
    items: "Line items",
    description: "Description",
    qty: "Qty",
    price: "Net price",
    vatRate: "VAT %",
    lineTotal: "Net",
    net: "Net",
    discount: "Discount",
    discountPercent: "Discount %",
    vat: "VAT",
    gross: "Gross total",
    subtotal: "Subtotal",
    payment: "Payment",
    paymentMethod: "Payment method",
    bankName: "Bank",
    iban: "IBAN",
    swift: "SWIFT / BIC",
    signatures: "Signatures",
    signatureSeller: "Seller signature",
    signatureBuyer: "Buyer signature",
    notes: "Notes",
    contract: "Agreement text",
    contractTitle: "Title",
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
      ndaTitle: "Mutual non-disclosure agreement",
      ndaBody: "1. Confidential Information...\n2. Non-use...\n3. Term...",
    },
  },
  ads: { label: "Ad" },
  network: {
    title: "More from DevStudioIT",
    subtitle: "Free apps that work together. Each one links the others so you always find what you need.",
  },
};
