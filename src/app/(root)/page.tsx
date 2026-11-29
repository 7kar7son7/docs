import { LogoMark } from "@/components/site/Logo";
import { defaultLocale, localeMeta, locales } from "@/i18n/locales";

const redirect = `(function(){var s=${JSON.stringify(locales)};var l=null;try{l=localStorage.getItem('lang')}catch(e){}if(!l||s.indexOf(l)<0){l=null;var n=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''];for(var i=0;i<n.length&&!l;i++){var c=String(n[i]).toLowerCase().split('-')[0];if(s.indexOf(c)>=0)l=c}}location.replace('/'+(l||'${defaultLocale}')+'/'+location.search+location.hash)})();`;

export default function RootPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: redirect }} />
      <noscript>
        <meta httpEquiv="refresh" content={`0;url=/${defaultLocale}/`} />
      </noscript>
      <main className="grid min-h-dvh place-items-center p-6">
        <div className="text-center">
          <LogoMark className="mx-auto size-14" />
          <h1 className="mt-5 text-2xl font-black tracking-tight">DevStudioIT</h1>
          <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-2">
            {locales.map((l) => (
              <li key={l}>
                <a href={`/${l}/`} className="chip" hrefLang={localeMeta[l].tag} lang={l}>
                  {localeMeta[l].native}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
