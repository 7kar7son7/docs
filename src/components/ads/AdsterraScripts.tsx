import Script from "next/script";
import { adsterra } from "@/config/site";

/**
 * High-CPM sitewide units: Popunder + Social Bar.
 * Only inject when Adsterra is enabled and the unit src is set.
 */
export function AdsterraScripts() {
  if (!adsterra.enabled) return null;

  return (
    <>
      {adsterra.popunder.src ? (
        <Script id="adsterra-popunder" strategy="afterInteractive" data-cfasync="false" src={adsterra.popunder.src} />
      ) : null}
      {adsterra.socialBar.src ? (
        <Script id="adsterra-social-bar" strategy="afterInteractive" data-cfasync="false" src={adsterra.socialBar.src} />
      ) : null}
    </>
  );
}
