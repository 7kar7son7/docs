"use client";

type BannerUnit = {
  key: string;
  width: number;
  height: number;
  src: string;
};

/**
 * Renders one Adsterra iframe banner inside an isolated srcdoc frame.
 * Adsterra's /22 invoke script needs a real document + currentScript; dynamic
 * appendChild in the React tree leaves empty "Reklama" slots.
 */
export function AdsterraBanner({ unit, className = "" }: { unit: BannerUnit; className?: string }) {
  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}iframe{border:0;display:block;margin:0 auto}</style></head><body><script>atOptions={key:${JSON.stringify(unit.key)},format:"iframe",height:${unit.height},width:${unit.width},params:{}};</script><script src=${JSON.stringify(unit.src)}></script></body></html>`;

  return (
    <iframe
      title="Advertisement"
      srcDoc={srcDoc}
      width={unit.width}
      height={unit.height}
      loading="lazy"
      className={`mx-auto block max-w-full border-0 ${className}`}
      style={{ width: unit.width, maxWidth: "100%", height: unit.height }}
    />
  );
}
