import { writeFileSync, readdirSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "src", "i18n");

// Remove leftover CV locale JSON blobs except en/locales/index
for (const f of readdirSync(root)) {
  if (["en.ts", "locales.ts", "index.ts"].includes(f)) continue;
  if (f.endsWith(".ts")) unlinkSync(join(root, f));
}

const pl = {
  meta: {
    siteName: "DevStudioIT",
    tagline: "Darmowy generator dokumentow: faktury, oferty, umowy i rachunki. Eksport PDF, bez konta.",
    homeTitle: "Darmowy generator faktur i umow online: dokumenty PDF",
    homeDescription:
      "Twórz faktury, oferty, umowy o swiadczenie uslug i rachunki za darmo w przegladarce. Podglad na zywo oraz PDF/DOCX. Bez rejestracji. Dane zostaja na urzadzeniu.",
    keywords: "generator faktur online, faktura pdf, oferta handlowa, umowa pdf, rachunek online, tworzenie fv",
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
    badge: "100% za darmo · Prywatnie · Eksport PDF",
    titleA: "Twórz dokumenty firmowe.",
    titleB: "Za darmo i online.",
    subtitle: "Buduj faktury, oferty, umowy i rachunki w przegladarce. Podglad na zywo, potem pobierz PDF lub DOCX. Nic nie jest wysylane.",
    whyTitle: "Dlaczego ten generator dokumentow",
    why: [
      { t: "Prywatnosc domyslnie", d: "Dane dokumentu zostaja w pamieci lokalnej. Nigdy nie wysylamy faktur ani umow." },
      { t: "Cztery typy dokumentow", d: "Przelaczaj fakture, oferte, umowe i rachunek jednym kliknieciem." },
      { t: "Eksport PDF i Word", d: "Pobierz czyste pliki dla klienta, ksiegowosci lub podpisu." },
      { t: "Bez konta", d: "Zaczynasz od razu. Na zawsze za darmo, bez znaku wodnego." },
    ],
    faqTitle: "Czeste pytania",
    faq: [
      { q: "Czy generator jest naprawde darmowy?", a: "Tak. Tworzysz i pobierasz dokumenty bez rejestracji, bez znaku wodnego i bez limitu. Strone finansuja reklamy." },
      { q: "Czy przechowujecie faktury na serwerze?", a: "Nie. Dane sa tylko w przegladarce (local storage)." },
      { q: "Czy moge pobrac PDF lub Word?", a: "Tak. Pobierz PDF, DOCX, HTML, TXT lub JSON albo drukuj z przegladarki." },
      { q: "Czy to zastepuje ksiegowego?", a: "Nie. To praktyczne szkice. Sprawdz lokalne przepisy podatkowe i prawne przed wysylka oficjalnych dokumentow." },
    ],
    ctaTitle: "Potrzebujesz wiecej darmowych narzedzi?",
    ctaText: "DevStudioIT oferuje tez narzedzia przegladarkowe, testy sprzetu i kreator CV.",
    ctaButton: "Otworz DevStudioIT Tools",
    stepsTitle: "Jak to dziala",
    steps: [
      { t: "Wybierz dokument", d: "Faktura, oferta, umowa lub rachunek." },
      { t: "Uzupelnij strony", d: "Dodaj sprzedawce, nabywce, pozycje lub tresc umowy." },
      { t: "Pobierz", d: "Eksportuj PDF lub DOCX. Pliki zostaja u Ciebie." },
    ],
  },
  builder: {
    documentType: "Typ dokumentu",
    types: { invoice: "Faktura", quote: "Oferta", contract: "Umowa", receipt: "Rachunek" },
    number: "Numer",
    issueDate: "Data wystawienia",
    dueDate: "Termin platnosci",
    currency: "Waluta",
    seller: "Sprzedawca",
    buyer: "Nabywca",
    company: "Firma",
    contactName: "Osoba kontaktowa",
    address: "Adres",
    email: "E-mail",
    phone: "Telefon",
    taxId: "NIP",
    items: "Pozycje",
    description: "Opis",
    qty: "Ilosc",
    price: "Cena",
    lineTotal: "Wartosc",
    subtotal: "Suma",
    notes: "Uwagi",
    contract: "Tresc umowy",
    contractTitle: "Tytul umowy",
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
    },
  },
  ads: { label: "Reklama" },
  network: {
    title: "Wiecej z DevStudioIT",
    subtitle: "Darmowe aplikacje, ktore sie uzupelniaja.",
  },
};

import { readFileSync } from "node:fs";
// en is TS source - duplicate via dynamic import not available; keep overlays only

function deepMerge(base, over) {
  if (Array.isArray(over)) return over;
  if (over && typeof over === "object") {
    const out = { ...base };
    for (const [k, v] of Object.entries(over)) out[k] = k in base ? deepMerge(base[k], v) : v;
    return out;
  }
  return over;
}

// Load EN by evaluating exported object via a tiny duplicated copy from en.ts values used above for merge base:
const enMod = await import("../src/i18n/en.ts").catch(() => null);

async function loadEn() {
  // Parse en.ts const object with a simple regex JSON-ish approach is brittle; instead import via tsx not available.
  // Write locales by reading en.ts with Function after stripping types - use hardcoded require of written JSON.
  const src = readFileSync(join(root, "en.ts"), "utf8");
  const m = src.match(/export const en: Dict = (\{[\s\S]*\});/);
  if (!m) throw new Error("en parse failed");
  // Use Function to eval object literal
  return Function(`"use strict"; return (${m[1]});`)();
}

const en = await loadEn();

function writeLocale(code, over) {
  const dict = deepMerge(structuredClone(en), over);
  writeFileSync(join(root, `${code}.ts`), `import type { Dict } from "./en";\n\nexport const ${code}: Dict = ${JSON.stringify(dict, null, 2)};\n`);
}

writeLocale("pl", pl);

const light = {
  de: { meta: { homeTitle: "Kostenloser Rechnungs- und Vertragsgenerator online", homeDescription: "Erstelle Rechnungen, Angebote, Vertrage und Quittungen kostenlos im Browser. Live-Vorschau und PDF/DOCX.", keywords: "rechnung online erstellen, angebot pdf, vertrag generator" }, nav: { builder: "Dokumente", network: "Weitere DevStudioIT-Apps" }, home: { titleA: "Erstelle Geschaftsdokumente.", titleB: "Kostenlos und online." }, builder: { types: { invoice: "Rechnung", quote: "Angebot", contract: "Vertrag", receipt: "Quittung" }, seller: "Verkaufer", buyer: "Kaufer" }, ads: { label: "Anzeige" } },
  es: { meta: { homeTitle: "Generador gratis de facturas y contratos online", keywords: "generador de facturas, presupuesto pdf, contrato online" }, nav: { builder: "Documentos", network: "Mas apps DevStudioIT" }, home: { titleA: "Crea documentos de negocio.", titleB: "Gratis y online." }, builder: { types: { invoice: "Factura", quote: "Presupuesto", contract: "Contrato", receipt: "Recibo" } }, ads: { label: "Anuncio" } },
  fr: { meta: { homeTitle: "Generateur gratuit de factures et contrats en ligne" }, nav: { builder: "Documents", network: "Plus d'apps DevStudioIT" }, home: { titleA: "Creez des documents pro.", titleB: "Gratuit et en ligne." }, builder: { types: { invoice: "Facture", quote: "Devis", contract: "Contrat", receipt: "Recu" } }, ads: { label: "Pub" } },
  it: { meta: { homeTitle: "Generatore gratis di fatture e contratti online" }, nav: { builder: "Documenti", network: "Altre app DevStudioIT" }, home: { titleA: "Crea documenti aziendali.", titleB: "Gratis e online." }, builder: { types: { invoice: "Fattura", quote: "Preventivo", contract: "Contratto", receipt: "Ricevuta" } }, ads: { label: "Annuncio" } },
  pt: { meta: { homeTitle: "Gerador gratis de faturas e contratos online" }, nav: { builder: "Documentos", network: "Mais apps DevStudioIT" }, home: { titleA: "Crie documentos comerciais.", titleB: "Gratis e online." }, builder: { types: { invoice: "Fatura", quote: "Orcamento", contract: "Contrato", receipt: "Recibo" } }, ads: { label: "Anuncio" } },
  nl: { meta: { homeTitle: "Gratis online factuur- en contractgenerator" }, nav: { builder: "Documenten", network: "Meer DevStudioIT-apps" }, home: { titleA: "Maak zakelijke documenten.", titleB: "Gratis en online." }, builder: { types: { invoice: "Factuur", quote: "Offerte", contract: "Contract", receipt: "Bon" } }, ads: { label: "Advertentie" } },
  tr: { meta: { homeTitle: "Ucretsiz online fatura ve sozlesme olusturucu" }, nav: { builder: "Belgeler", network: "Daha fazla DevStudioIT uygulamasi" }, home: { titleA: "Is belgelerini olusturun.", titleB: "Ucretsiz ve cevrimici." }, builder: { types: { invoice: "Fatura", quote: "Teklif", contract: "Sozlesme", receipt: "Makbuz" } }, ads: { label: "Reklam" } },
  id: { meta: { homeTitle: "Generator invoice dan kontrak gratis online" }, nav: { builder: "Dokumen", network: "Lebih banyak aplikasi DevStudioIT" }, home: { titleA: "Buat dokumen bisnis.", titleB: "Gratis dan online." }, builder: { types: { invoice: "Invoice", quote: "Penawaran", contract: "Kontrak", receipt: "Kwitansi" } }, ads: { label: "Iklan" } },
  vi: { meta: { homeTitle: "Tao hoa don va hop dong mien phi online" }, nav: { builder: "Tai lieu", network: "Them ung dung DevStudioIT" }, home: { titleA: "Tao tai lieu kinh doanh.", titleB: "Mien phi va truc tuyen." }, builder: { types: { invoice: "Hoa don", quote: "Bao gia", contract: "Hop dong", receipt: "Bien lai" } }, ads: { label: "Quang cao" } },
  ru: { meta: { homeTitle: "Бесплатный генератор счетов и договоров онлайн" }, nav: { builder: "Документы", network: "Ещё приложения DevStudioIT" }, home: { titleA: "Создавайте деловые документы.", titleB: "Бесплатно и онлайн." }, builder: { types: { invoice: "Счёт", quote: "КП", contract: "Договор", receipt: "Квитанция" } }, ads: { label: "Реклама" } },
  uk: { meta: { homeTitle: "Безкоштовний генератор рахунків і договорів онлайн" }, nav: { builder: "Документи", network: "Більше додатків DevStudioIT" }, home: { titleA: "Створюйте бізнес-документи.", titleB: "Безкоштовно та онлайн." }, builder: { types: { invoice: "Рахунок", quote: "Пропозиція", contract: "Договір", receipt: "Квитанція" } }, ads: { label: "Реклама" } },
  ar: { meta: { homeTitle: "مولد فواتير وعقود مجاني عبر الإنترنت" }, nav: { builder: "مستندات", network: "المزيد من تطبيقات DevStudioIT" }, home: { titleA: "أنشئ مستندات الأعمال.", titleB: "مجاناً وعبر الإنترنت." }, builder: { types: { invoice: "فاتورة", quote: "عرض سعر", contract: "عقد", receipt: "إيصال" } }, ads: { label: "إعلان" } },
  hi: { meta: { homeTitle: "मुफ्त ऑनलाइन इनवॉइस और अनुबंध जेनरेटर" }, nav: { builder: "दस्तावेज़", network: "और DevStudioIT ऐप्स" }, home: { titleA: "व्यावसायिक दस्तावेज़ बनाएं.", titleB: "मुफ्त और ऑनलाइन." }, builder: { types: { invoice: "इनवॉइस", quote: "कोट", contract: "अनुबंध", receipt: "रसीद" } }, ads: { label: "विज्ञापन" } },
  ja: { meta: { homeTitle: "無料オンライン請求書・契約書ジェネレーター" }, nav: { builder: "書類", network: "その他のDevStudioITアプリ" }, home: { titleA: "ビジネス書類を作成。", titleB: "無料・オンライン。" }, builder: { types: { invoice: "請求書", quote: "見積書", contract: "契約書", receipt: "領収書" } }, ads: { label: "広告" } },
  ko: { meta: { homeTitle: "무료 온라인 인보이스 및 계약서 생성기" }, nav: { builder: "문서", network: "더 많은 DevStudioIT 앱" }, home: { titleA: "비즈니스 문서를 만드세요.", titleB: "무료 온라인." }, builder: { types: { invoice: "인보이스", quote: "견적서", contract: "계약서", receipt: "영수증" } }, ads: { label: "광고" } },
  zh: { meta: { homeTitle: "免费在线发票与合同生成器" }, nav: { builder: "文档", network: "更多 DevStudioIT 应用" }, home: { titleA: "创建商务文档。", titleB: "免费在线。" }, builder: { types: { invoice: "发票", quote: "报价单", contract: "合同", receipt: "收据" } }, ads: { label: "广告" } },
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

console.log("docs locales ready", enMod ? "" : "");
