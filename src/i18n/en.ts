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
    tagline: "Free online document generator: invoices, proformas, quotes, contracts, NDA and more. PDF export, no account.",
    homeTitle: "Free Business Document Generator Online: Invoice, Contract, NDA",
    homeDescription:
      "Create invoices, proformas, quotes, credit notes, purchase orders, delivery notes, contracts and NDAs free in your browser. VAT, bank details, logo and PDF/DOCX export. No signup.",
    keywords:
      "free invoice generator, proforma invoice, credit note pdf, purchase order template, delivery note, NDA generator, contract template online, faktura online, umowa pdf",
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
    badge: "100% free · Private · 9 document types",
    titleA: "Create business documents.",
    titleB: "Free and online.",
    subtitle:
      "Build invoices, quotes, orders, contracts and NDAs in your browser. Add VAT, bank details and your logo, then download PDF or DOCX.",
    whyTitle: "Why this document generator",
    why: [
      { t: "Private by design", d: "Your document data stays in local storage. We never upload invoices or contracts." },
      { t: "Nine document types", d: "Sales docs, warehouse notes, contracts and NDAs in one builder." },
      { t: "VAT, discount and bank data", d: "Line VAT rates, discounts, IBAN and payment method on commercial docs." },
      { t: "PDF and Word export", d: "Download clean files for clients, accounting or signatures." },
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
        q: "Can I add VAT and my company logo?",
        a: "Yes. Each line item has a VAT rate, you can set a discount, bank details and upload a logo that stays in the browser.",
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
      { t: "Choose a document", d: "Pick from sales, operations or legal templates." },
      { t: "Fill parties and details", d: "Add VAT lines, bank data, logo or contract clauses." },
      { t: "Download", d: "Export PDF or DOCX. Files stay on your device." },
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
