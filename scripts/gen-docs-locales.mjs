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
    tagline: "Darmowy generator faktur, ofert, umow i NDA online z eksportem PDF. Bez konta. Dane zostaja w przegladarce.",
    homeTitle: "Darmowy generator faktur online (PDF): oferty, umowy, NDA",
    homeDescription:
      "Darmowy generator faktur online: twórz FV, proformy, oferty, korekty, zamowienia, WZ, umowy i NDA. Dodaj VAT, logo i IBAN, potem pobierz PDF lub DOCX. Bez rejestracji, dane tylko w przegladarce.",
    keywords:
      "generator faktur online, darmowa faktura pdf, tworzenie fv online, proforma online, oferta handlowa generator, korekta faktury, generator umow pdf, NDA online, zamowienie zakupu, WZ online, rachunek pdf, faktura bez rejestracji",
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
    badge: "100% za darmo · Prywatnie · 9 typow · Eksport PDF",
    titleA: "Darmowy generator faktur i umow.",
    titleB: "Online, bez konta.",
    subtitle: "Twórz faktury, oferty, zamowienia, WZ, umowy i NDA w przegladarce. Dodaj VAT, konto bankowe i logo, potem pobierz PDF lub DOCX. Nic nie jest wysylane.",
    answer:
      "DevStudioIT Docs to darmowy generator dokumentow online: faktury, proformy, oferty, korekty, rachunki, zamowienia, WZ, umowy i NDA. Dziala w przegladarce, obsluguje VAT i logo firmy oraz eksport PDF/DOCX bez rejestracji.",
    typesTitle: "Jakie dokumenty wygenerujesz za darmo",
    typesIntro: "Jeden kreator pokrywa najczesciej wyszukiwane dokumenty firmowe. Mozesz zmieniac typ i zachowac sprzedawce, nabywce oraz logo.",
    typeCards: [
      { id: "invoice", t: "Generator faktur", d: "Zrób darmowa fakture online z pozycjami, VAT, terminem, IBAN i pobraniem PDF." },
      { id: "proforma", t: "Faktura proforma", d: "Wystaw proforme przed platnoscia. Ten sam uklad co FV, gotowy dla klienta." },
      { id: "quote", t: "Oferta / wycena", d: "Zbuduj oferte z data waznosci, rabatem i brandingiem PDF." },
      { id: "creditNote", t: "Korekta / nota", d: "Przygotuj korekte, gdy trzeba skorygowac rozliczona kwote." },
      { id: "receipt", t: "Rachunek", d: "Wygeneruj prosty rachunek za uslugi lub produkty z sumami i platnoscia." },
      { id: "purchaseOrder", t: "Zamowienie", d: "Wyslij zamowienie zakupu z pozycjami, cenami i danymi stron." },
      { id: "deliveryNote", t: "WZ / wydanie", d: "Utwórz WZ do wysylki lub przekazania magazynowego." },
      { id: "contract", t: "Szablon umowy", d: "Napisz umowe o swiadczenie uslug z paragrafami i podpisami, potem eksport DOCX/PDF." },
      { id: "nda", t: "Generator NDA", d: "Wygeneruj umowe o poufnosci online i pobierz do podpisu." },
    ],
    useCasesTitle: "Popularne frazy, na ktore odpowiada to narzedzie",
    useCases: [
      { t: "Darmowy generator faktur PDF", d: "Uzupelnij strony, dodaj VAT i logo, pobierz fakture PDF w kilka minut." },
      { t: "Faktura bez rejestracji", d: "Bez konta i hasla. Szkice zostaja w pamieci lokalnej urzadzenia." },
      { t: "Oferta i proforma dla freelancera", d: "Wyslij oferte, potem uzyj tych samych danych do proformy lub FV." },
      { t: "Umowa i NDA dla malych firm", d: "Gotowe klauzule, podpisy oraz eksport Word/PDF dla klienta." },
    ],
    whyTitle: "Dlaczego ten darmowy generator dokumentow",
    why: [
      { t: "Prywatnosc domyslnie", d: "Dane zostaja w local storage. Nigdy nie wysylamy faktur, umow ani NDA." },
      { t: "Dziewiec typow pod wyszukiwania", d: "Faktura, proforma, oferta, korekta, rachunek, zamowienie, WZ, umowa i NDA." },
      { t: "VAT, rabat, bank i logo", d: "Stawki VAT, rabat, IBAN/SWIFT, metoda platnosci i logo firmy." },
      { t: "Eksport PDF i Word", d: "Czyste pliki dla klienta, ksiegowosci lub podpisu elektronicznego." },
    ],
    faqTitle: "Czeste pytania",
    faq: [
      { q: "Jaki jest najlepszy darmowy generator faktur online z PDF?", a: "DevStudioIT Docs pozwala tworzyc faktury online za darmo, dodac VAT i logo, a potem pobrac PDF lub DOCX bez rejestracji. Dane zostaja w przegladarce." },
      { q: "Czy moge zrobic fakture bez zakladania konta?", a: "Tak. Otworz kreator, uzupelnij formularz i eksportuj od razu. Bez e-maila, hasla i znaku wodnego." },
      { q: "Czy przechowujecie faktury na serwerze?", a: "Nie. Szkice i logo sa tylko w local storage. Wyczyszczenie danych strony je usuwa." },
      { q: "Jakie dokumenty firmowe moge wygenerowac?", a: "Fakture, proforme, oferte, korekte, rachunek, zamowienie, WZ, umowe i NDA." },
      { q: "Czy moge dodac VAT, IBAN i logo firmy?", a: "Tak. Kazda pozycja moze miec VAT. Ustawisz rabat, dane bankowe i wgrasz logo widoczne w podgladzie i eksporcie." },
      { q: "Czy moge pobrac Word (DOCX) oraz PDF?", a: "Tak. Eksportuj PDF, DOCX, HTML, TXT lub JSON albo uzyj Drukuj / Zapisz jako PDF." },
      { q: "Czy jest darmowy generator NDA i umow?", a: "Tak. Przelacz na Umowe lub NDA, edytuj paragrafy i podpisy, potem pobierz PDF lub DOCX." },
      { q: "Czy to zastepuje ksiegowego lub prawnika?", a: "Nie. To praktyczne szkice. Sprawdz lokalne przepisy przed wysylka oficjalnych dokumentow." },
    ],
    ctaTitle: "Potrzebujesz wiecej darmowych narzedzi?",
    ctaText: "DevStudioIT oferuje tez narzedzia przegladarkowe, testy sprzetu i kreator CV.",
    ctaButton: "Otworz DevStudioIT Tools",
    stepsTitle: "Jak zrobic darmowa fakture lub umowe online",
    steps: [
      { t: "Wybierz typ dokumentu", d: "Faktura, oferta, zamowienie, umowa, NDA lub inny szablon." },
      { t: "Uzupelnij strony i szczegoly", d: "Dodaj sprzedawce/nabywce, VAT, bank, logo lub tresc umowy." },
      { t: "Pobierz PDF lub DOCX", d: "Eksport od razu. Pliki zostaja u Ciebie, nic nie wysylamy." },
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
    meta: {
      homeTitle: "Kostenloser Rechnungs-Generator online (PDF): Angebot, Vertrag, NDA",
      homeDescription: "Kostenlos Rechnungen, Proforma, Angebote, Gutschriften, Bestellungen, Lieferscheine, Vertrage und NDA online erstellen. Mit MwSt., Logo und PDF/DOCX. Ohne Anmeldung.",
      keywords: "rechnung online erstellen kostenlos, rechnung pdf generator, angebot erstellen, proforma rechnung, nda generator, vertrag vorlage online",
    },
    nav: { builder: "Dokumente" },
    home: { titleA: "Kostenloser Rechnungs- und Vertragsgenerator.", titleB: "Online, ohne Konto.", badge: "100% kostenlos · Privat · 9 Dokumenttypen · PDF" },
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
    meta: {
      homeTitle: "Generador de facturas gratis online (PDF): presupuestos, contratos, NDA",
      homeDescription: "Crea facturas, proformas, presupuestos, notas de credito, pedidos, albaranes, contratos y NDA gratis en el navegador. Con IVA, logo y exportacion PDF/DOCX. Sin registro.",
      keywords: "generador de facturas gratis, crear factura pdf, presupuesto online, proforma, generador nda, plantilla contrato",
    },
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
    meta: {
      homeTitle: "Generateur de factures gratuit en ligne (PDF): devis, contrats, NDA",
      homeDescription: "Creez factures, proformas, devis, avoirs, bons de commande, bons de livraison, contrats et NDA gratuitement. TVA, logo et export PDF/DOCX. Sans inscription.",
      keywords: "generateur de facture gratuit, creer facture pdf, devis en ligne, proforma, generateur nda, modele contrat",
    },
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
    meta: {
      homeTitle: "Generatore di fatture gratis online (PDF): preventivi, contratti, NDA",
      homeDescription: "Crea fatture, proforma, preventivi, note di credito, ordini, DDT, contratti e NDA gratis nel browser. Con IVA, logo ed export PDF/DOCX. Senza registrazione.",
      keywords: "generatore fatture gratis, creare fattura pdf, preventivo online, proforma, generatore nda, modello contratto",
    },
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
    meta: {
      homeTitle: "Gerador de faturas gratis online (PDF): orcamentos, contratos, NDA",
      homeDescription: "Crie faturas, proformas, orcamentos, notas de credito, pedidos, guias, contratos e NDA gratis no navegador. Com IVA, logo e exportacao PDF/DOCX. Sem cadastro.",
      keywords: "gerador de faturas gratis, criar fatura pdf, orcamento online, proforma, gerador nda, modelo contrato",
    },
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
