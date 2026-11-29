"use client";

import { useEffect, useId, useRef, useState } from "react";
import { adsterra } from "@/config/site";
import { AdsterraBanner } from "./AdsterraBanner";

let nativeOwner: symbol | null = null;

/**
 * Adsterra native banner in an isolated srcdoc frame (fixed container id from the network).
 * Extra instances fall back to the 300x250 rectangle.
 */
export function AdsterraNative({ className = "" }: { className?: string }) {
  const id = useRef(Symbol("adsterra-native"));
  const [mode, setMode] = useState<"native" | "fallback">("native");
  const reactId = useId().replace(/:/g, "");

  useEffect(() => {
    if (nativeOwner && nativeOwner !== id.current) {
      setMode("fallback");
      return;
    }
    nativeOwner = id.current;
    setMode("native");
    return () => {
      if (nativeOwner === id.current) nativeOwner = null;
    };
  }, []);

  if (mode === "fallback") {
    return <AdsterraBanner unit={adsterra.banners.rectangle} className={className} />;
  }

  const containerId = adsterra.native.containerId;
  const srcDoc = `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;overflow:hidden;background:transparent}</style></head><body><div id="${containerId}"></div><script async fetchpriority="high" data-cfasync="false" src=${JSON.stringify(adsterra.native.src)}></script></body></html>`;

  return (
    <iframe
      title="Advertisement"
      srcDoc={srcDoc}
      id={`adsterra-native-${reactId}`}
      loading="lazy"
      className={`mx-auto block w-full max-w-full border-0 min-h-[120px] ${className}`}
      style={{ width: "100%", minHeight: 120, height: 280 }}
    />
  );
}
