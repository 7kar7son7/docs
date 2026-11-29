# DevStudioIT (Docs)

Free online document generator: invoices, quotes, contracts and receipts with PDF/DOCX export.

- Site: https://docs.devstudioit.app
- Stack: Next.js static export, React 19, Tailwind 4
- Locales: 18 languages
- Sister apps: Tools, Test, CV, Lektor

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm start
```

Output goes to `out/` for static hosting.

## Ads

Adsterra is off until `NEXT_PUBLIC_ADSTERRA=1` and unit keys are set in `src/config/site.ts`.
