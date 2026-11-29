import { writeFileSync, readdirSync, unlinkSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "i18n");

for (const f of readdirSync(root)) {
  if (["en.ts", "locales.ts", "index.ts"].includes(f)) continue;
  if (f.endsWith(".ts")) unlinkSync(join(root, f));
}

const pl = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Darmowy generator dokumentow: faktury, proformy, oferty, umowy, NDA i wiecej. Eksport PDF, bez konta.",
    homeTitle: "Darmowy generator dokumentow firmowych online: FV, umowa, NDA",
    homeDescription:
      "Twórz faktury, proformy, oferty, korekty, zamowienia, WZ, umowy i NDA za darmo w przegladarce. VAT, dane bankowe, logo oraz PDF/DOCX. Bez rejestracji.",
    keywords: "generator faktur online, proforma pdf, korekta faktury, zamowienie, WZ, NDA online, umowa pdf, tworzenie fv",
  },
  nav: {
    builder: "Dokumenty",
    language: "Jezyk",
    theme: "Przelacz motyw",
    menu: "Menu",
    close: "Zamknij",
    network: "Wiecej aplikacji DevStudioIT",
  },
  home: {
    badge: "100% za darmo · Prywatnie · 9 typow dokumentow",
    titleA: "Twórz dokumenty firmowe.",
    titleB: "Za darmo i online.",
    subtitle: "Buduj faktury, oferty, zamowienia, umowy i NDA w przegladarce. Dodaj VAT, konto bankowe i logo, potem pobierz PDF lub DOCX.",
    whyTitle: "Dlaczego ten generator dokumentow",
    why: [
      { t: "Prywatnosc domyslnie", d: "Dane dokumentu zostaja w pamieci lokalnej. Nigdy nie wysylamy faktur ani umow." },
      { t: "Dziewiec typow dokumentow", d: "Sprzedaz, magazyn i umowy prawne w jednym kreatorze." },
      { t: "VAT, rabat i dane bankowe", d: "Stawki VAT na pozycjach, rabat, IBAN i metoda platnosci." },
      { t: "Eksport PDF i Word", d: "Pobierz czyste pliki dla klienta, ksiegowosci lub podpisu." },
    ],
    faqTitle: "Czeste pytania",
    faq: [
      { q: "Czy generator jest naprawde darmowy?", a: "Tak. Tworzysz i pobierasz dokumenty bez rejestracji, bez znaku wodnego i bez limitu. Strone finansuja reklamy." },
      { q: "Czy przechowujecie faktury na serwerze?", a: "Nie. Dane sa tylko w przegladarce (local storage)." },
      { q: "Czy moge dodac VAT i logo firmy?", a: "Tak. Kazda pozycja ma stawke VAT, mozesz ustawic rabat, dane bankowe i wgrac logo." },
      { q: "Czy to zastepuje ksiegowego?", a: "Nie. To praktyczne szkice. Sprawdz lokalne przepisy podatkowe i prawne przed wysylka oficjalnych dokumentow." },
    ],
    ctaTitle: "Potrzebujesz wiecej darmowych narzedzi?",
    ctaText: "DevStudioIT oferuje tez narzedzia przegladarkowe, testy sprzetu i kreator CV.",
    ctaButton: "Otworz DevStudioIT Tools",
    stepsTitle: "Jak to dziala",
    steps: [
      { t: "Wybierz dokument", d: "Szablony sprzedazy, operacyjne lub umowy." },
      { t: "Uzupelnij dane", d: "Dodaj pozycje z VAT, konto bankowe, logo lub tresc umowy." },
      { t: "Pobierz", d: "Eksportuj PDF lub DOCX. Pliki zostaja u Ciebie." },
    ],
  },
  builder: {
    documentType: "Typ dokumentu",
    groups: { sales: "Sprzedaz", ops: "Zamowienia i magazyn", legal: "Umowy" },
    types: {
      invoice: "Faktura",
      proforma: "Proforma",
      quote: "Oferta",
      creditNote: "Korekta",
      receipt: "Rachunek",
      purchaseOrder: "Zamowienie",
      deliveryNote: "WZ",
      contract: "Umowa",
      nda: "NDA",
    },
    number: "Numer",
    issueDate: "Data wystawienia",
    dueDate: "Termin platnosci",
    validUntil: "Wazna do",
    place: "Miejsce wystawienia",
    currency: "Waluta",
    seller: "Sprzedawca",
    buyer: "Nabywca",
    company: "Firma",
    contactName: "Osoba kontaktowa",
    address: "Adres",
    email: "E-mail",
    phone: "Telefon",
    taxId: "NIP",
    branding: "Logo firmy",
    uploadLogo: "Wgraj logo",
    removeLogo: "Usun logo",
    logoHint: "PNG, JPG lub WEBP. Trafia do podgladu, PDF i Word. Zostaje tylko w Twojej przegladarce.",
    logoReady: "Logo dodane do dokumentu",
    logoError: "Nie udalo sie wczytac obrazu. Sprobuj mniejszy PNG lub JPG (max 8 MB).",
    logoSaveDefault: "Zapamietaj jako moje logo",
    logoUseDefault: "Uzyj zapisanego logo",
    status: "Status",
    statuses: { draft: "Szkic", sent: "Wyslana", paid: "Oplacona", cancelled: "Anulowana" },
    template: "Szablon",
    templates: { classic: "Klasyczny", modern: "Nowoczesny", minimal: "Minimalny" },
    nextNumber: "Nadaj kolejny numer",
    numberAssigned: "Numer ustawiony: {number}",
    addressBook: "Ksiazka adresowa",
    pickContact: "Wybierz zapisany kontakt",
    saveContact: "Zapisz kontakt",
    removeContact: "Usun kontakt",
    contactSaved: "Kontakt zapisany lokalnie",
    contactApplied: "Kontakt wstawiony",
    contactRemoved: "Kontakt usuniety",
    contactEmpty: "Uzupelnij firme lub imie przed zapisem kontaktu",
    library: "Zapisane dokumenty",
    libraryEmpty: "Brak zapisanych dokumentow. Zapisz biezacy szkic, aby zbudowac lokalna liste.",
    saveToLibrary: "Zapisz na liste",
    librarySaved: "Dokument zapisany na lokalnej liscie",
    libraryOpened: "Otwarto dokument z listy",
    libraryRemoved: "Usunieto z listy",
    libraryMissing: "Nie znaleziono zapisanego dokumentu",
    libraryDeleteConfirm: "Usunac ten dokument z lokalnej listy?",
    libraryOpen: "Otworz",
    newDoc: "Nowy",
    newDocDone: "Nowy dokument gotowy",
    items: "Pozycje",
    description: "Opis",
    qty: "Ilosc",
    price: "Cena netto",
    vatRate: "VAT %",
    lineTotal: "Netto",
    net: "Netto",
    discount: "Rabat",
    discountPercent: "Rabat %",
    vat: "VAT",
    gross: "Brutto",
    subtotal: "Suma",
    payment: "Platnosc",
    paymentMethod: "Metoda platnosci",
    bankName: "Bank",
    iban: "IBAN",
    swift: "SWIFT / BIC",
    signatures: "Podpisy",
    signatureSeller: "Podpis sprzedawcy",
    signatureBuyer: "Podpis nabywcy",
    notes: "Uwagi",
    contract: "Tresc umowy",
    contractTitle: "Tytul",
    contractBody: "Paragrafy",
    addItem: "Dodaj pozycje",
    remove: "Usun",
    download: "Pobierz",
    downloadPdf: "PDF",
    reset: "Resetuj",
    resetConfirm: "Zresetowac dokument i wyczyscic lokalny szkic?",
    resetDone: "Szkic wyczyszczony",
    loadSample: "Wczytaj przyklad",
    sampleLoaded: "Wczytano przyklad",
    importJson: "Import JSON",
    importDone: "Zaimportowano JSON",
    importError: "Nie udalo sie zaimportowac JSON",
    exportDone: "Pobrano {format}",
    exportPrintDone: "Otwarto okno drukowania",
    exportError: "Eksport nie powiodl sie. Sprobuj inny format.",
    preview: "Podglad",
    edit: "Edycja",
    saved: "Zapisano lokalnie",
    exports: {
      pdf: "Pobierz PDF",
      docx: "Word (DOCX)",
      txt: "Zwykly tekst",
      html: "Strona HTML",
      json: "Kopia JSON",
      print: "Drukuj / Zapisz jako PDF",
    },
    placeholders: {
      item: "Usluga / nazwa produktu",
      contractTitle: "Umowa o swiadczenie uslug",
      contractBody: "1. Przedmiot umowy...\n2. Wynagrodzenie...\n3. Rozwiazanie...",
      ndaTitle: "Umowa o poufnosci (NDA)",
      ndaBody: "1. Informacje poufne...\n2. Zakaz ujawniania...\n3. Czas trwania...",
    },
  },
  ads: { label: "Reklama" },
  network: {
    title: "Wiecej z DevStudioIT",
    subtitle: "Darmowe aplikacje, ktore sie uzupelniaja.",
  },
};

function deepMerge(base, over) {
  if (Array.isArray(over)) return over;
  if (over && typeof over === "object") {
    const out = { ...base };
    for (const [k, v] of Object.entries(over)) out[k] = k in base ? deepMerge(base[k], v) : v;
    return out;
  }
  return over;
}

function loadEn() {
  const src = readFileSync(join(root, "en.ts"), "utf8");
  const m = src.match(/export const en: Dict = (\{[\s\S]*\});/);
  if (!m) throw new Error("en parse failed");
  return Function(`"use strict"; return (${m[1]});`)();
}

const en = loadEn();

function writeLocale(code, over) {
  const dict = deepMerge(structuredClone(en), over);
  writeFileSync(join(root, `${code}.ts`), `import type { Dict } from "./en";\n\nexport const ${code}: Dict = ${JSON.stringify(dict, null, 2)};\n`);
}

writeLocale("pl", pl);

const light = {
  de: {
    meta: { homeTitle: "Kostenloser Online-Generator fur Geschaftsdokumente" },
    nav: { builder: "Dokumente" },
    home: { titleA: "Erstelle Geschaftsdokumente.", titleB: "Kostenlos und online.", badge: "100% kostenlos · Privat · 9 Dokumenttypen" },
    builder: {
      groups: { sales: "Verkauf", ops: "Bestellung & Lager", legal: "Vertrage" },
      types: {
        invoice: "Rechnung",
        proforma: "Proforma",
        quote: "Angebot",
        creditNote: "Gutschrift",
        receipt: "Quittung",
        purchaseOrder: "Bestellung",
        deliveryNote: "Lieferschein",
        contract: "Vertrag",
        nda: "NDA",
      },
    },
    ads: { label: "Anzeige" },
  },
  es: {
    builder: {
      groups: { sales: "Ventas", ops: "Pedidos y almacen", legal: "Acuerdos" },
      types: {
        invoice: "Factura",
        proforma: "Proforma",
        quote: "Presupuesto",
        creditNote: "Nota de credito",
        receipt: "Recibo",
        purchaseOrder: "Pedido",
        deliveryNote: "Albaran",
        contract: "Contrato",
        nda: "NDA",
      },
    },
    ads: { label: "Anuncio" },
  },
  fr: {
    builder: {
      groups: { sales: "Ventes", ops: "Commandes & stock", legal: "Accords" },
      types: {
        invoice: "Facture",
        proforma: "Proforma",
        quote: "Devis",
        creditNote: "Avoir",
        receipt: "Recu",
        purchaseOrder: "Bon de commande",
        deliveryNote: "Bon de livraison",
        contract: "Contrat",
        nda: "NDA",
      },
    },
    ads: { label: "Pub" },
  },
  it: {
    builder: {
      groups: { sales: "Vendite", ops: "Ordini e magazzino", legal: "Accordi" },
      types: {
        invoice: "Fattura",
        proforma: "Proforma",
        quote: "Preventivo",
        creditNote: "Nota di credito",
        receipt: "Ricevuta",
        purchaseOrder: "Ordine",
        deliveryNote: "DDT",
        contract: "Contratto",
        nda: "NDA",
      },
    },
    ads: { label: "Annuncio" },
  },
  pt: {
    builder: {
      groups: { sales: "Vendas", ops: "Pedidos e estoque", legal: "Acordos" },
      types: {
        invoice: "Fatura",
        proforma: "Proforma",
        quote: "Orcamento",
        creditNote: "Nota de credito",
        receipt: "Recibo",
        purchaseOrder: "Pedido",
        deliveryNote: "Guia de remessa",
        contract: "Contrato",
        nda: "NDA",
      },
    },
    ads: { label: "Anuncio" },
  },
  nl: {
    builder: {
      groups: { sales: "Verkoop", ops: "Orders & magazijn", legal: "Overeenkomsten" },
      types: {
        invoice: "Factuur",
        proforma: "Proforma",
        quote: "Offerte",
        creditNote: "Creditnota",
        receipt: "Bon",
        purchaseOrder: "Inkooporder",
        deliveryNote: "Pakbon",
        contract: "Contract",
        nda: "NDA",
      },
    },
    ads: { label: "Advertentie" },
  },
  tr: {
    builder: {
      groups: { sales: "Satis", ops: "Siparis & depo", legal: "Sozlesmeler" },
      types: {
        invoice: "Fatura",
        proforma: "Proforma",
        quote: "Teklif",
        creditNote: "Iade faturasi",
        receipt: "Makbuz",
        purchaseOrder: "Siparis",
        deliveryNote: "Irsaliye",
        contract: "Sozlesme",
        nda: "NDA",
      },
    },
    ads: { label: "Reklam" },
  },
  id: {
    builder: {
      groups: { sales: "Penjualan", ops: "Pesanan & gudang", legal: "Perjanjian" },
      types: {
        invoice: "Invoice",
        proforma: "Proforma",
        quote: "Penawaran",
        creditNote: "Nota kredit",
        receipt: "Kwitansi",
        purchaseOrder: "Purchase order",
        deliveryNote: "Surat jalan",
        contract: "Kontrak",
        nda: "NDA",
      },
    },
    ads: { label: "Iklan" },
  },
  vi: {
    builder: {
      groups: { sales: "Ban hang", ops: "Don hang & kho", legal: "Thoa thuan" },
      types: {
        invoice: "Hoa don",
        proforma: "Proforma",
        quote: "Bao gia",
        creditNote: "Hoa don dieu chinh",
        receipt: "Bien lai",
        purchaseOrder: "Don mua hang",
        deliveryNote: "Phieu giao hang",
        contract: "Hop dong",
        nda: "NDA",
      },
    },
    ads: { label: "Quang cao" },
  },
  ru: {
    builder: {
      groups: { sales: "Продажи", ops: "Заказы и склад", legal: "Договоры" },
      types: {
        invoice: "Счёт",
        proforma: "Проформа",
        quote: "КП",
        creditNote: "Кредит-нота",
        receipt: "Квитанция",
        purchaseOrder: "Заказ",
        deliveryNote: "Накладная",
        contract: "Договор",
        nda: "NDA",
      },
    },
    ads: { label: "Реклама" },
  },
  uk: {
    builder: {
      groups: { sales: "Продажі", ops: "Замовлення і склад", legal: "Угоди" },
      types: {
        invoice: "Рахунок",
        proforma: "Проформа",
        quote: "Пропозиція",
        creditNote: "Кредит-нота",
        receipt: "Квитанція",
        purchaseOrder: "Замовлення",
        deliveryNote: "Накладна",
        contract: "Договір",
        nda: "NDA",
      },
    },
    ads: { label: "Реклама" },
  },
  ar: {
    builder: {
      groups: { sales: "المبيعات", ops: "الطلبات والمخزن", legal: "الاتفاقيات" },
      types: {
        invoice: "فاتورة",
        proforma: "بروفورما",
        quote: "عرض سعر",
        creditNote: "إشعار دائن",
        receipt: "إيصال",
        purchaseOrder: "أمر شراء",
        deliveryNote: "إذن تسليم",
        contract: "عقد",
        nda: "NDA",
      },
    },
    ads: { label: "إعلان" },
  },
  hi: {
    builder: {
      groups: { sales: "बिक्री", ops: "ऑर्डर और वेयरहाउस", legal: "समझौते" },
      types: {
        invoice: "इनवॉइस",
        proforma: "प्रोफॉर्मा",
        quote: "कोट",
        creditNote: "क्रेडिट नोट",
        receipt: "रसीद",
        purchaseOrder: "खरीद आदेश",
        deliveryNote: "डिलीवरी नोट",
        contract: "अनुबंध",
        nda: "NDA",
      },
    },
    ads: { label: "विज्ञापन" },
  },
  ja: {
    builder: {
      groups: { sales: "販売", ops: "発注・倉庫", legal: "契約" },
      types: {
        invoice: "請求書",
        proforma: "プロフォーマ",
        quote: "見積書",
        creditNote: "クレジットノート",
        receipt: "領収書",
        purchaseOrder: "発注書",
        deliveryNote: "納品書",
        contract: "契約書",
        nda: "NDA",
      },
    },
    ads: { label: "広告" },
  },
  ko: {
    builder: {
      groups: { sales: "판매", ops: "주문·창고", legal: "계약" },
      types: {
        invoice: "인보이스",
        proforma: "프로포마",
        quote: "견적서",
        creditNote: "대변전표",
        receipt: "영수증",
        purchaseOrder: "발주서",
        deliveryNote: "납품서",
        contract: "계약서",
        nda: "NDA",
      },
    },
    ads: { label: "광고" },
  },
  zh: {
    builder: {
      groups: { sales: "销售", ops: "订单与仓储", legal: "协议" },
      types: {
        invoice: "发票",
        proforma: "形式发票",
        quote: "报价单",
        creditNote: "贷项单",
        receipt: "收据",
        purchaseOrder: "采购单",
        deliveryNote: "送货单",
        contract: "合同",
        nda: "NDA",
      },
    },
    ads: { label: "广告" },
  },
};

for (const [code, over] of Object.entries(light)) writeLocale(code, over);

writeFileSync(
  join(root, "index.ts"),
  `import { ar } from "./ar";
import { de } from "./de";
import { en, type Dict } from "./en";
import { es } from "./es";
import { fr } from "./fr";
import { hi } from "./hi";
import { id } from "./id";
import { it } from "./it";
import { ja } from "./ja";
import { ko } from "./ko";
import { nl } from "./nl";
import { pl } from "./pl";
import { pt } from "./pt";
import { ru } from "./ru";
import { tr } from "./tr";
import { uk } from "./uk";
import { vi } from "./vi";
import { zh } from "./zh";
import type { Locale } from "./locales";

const maps: Record<Locale, Dict> = {
  en, de, es, fr, it, pt, pl, nl, tr, id, vi, ru, uk, ar, hi, ja, ko, zh,
};

export function getUi(locale: Locale): Dict {
  return maps[locale] ?? en;
}

export function fill(template: string, vars: Record<string, string | number>) {
  return template.replace(/\\{(\\w+)\\}/g, (_, key: string) => String(vars[key] ?? \`{\${key}}\`));
}

export type { Dict };
`,
);

console.log("docs locales ready");
