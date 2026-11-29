"use client";

import { adsterra, type AdPlacement } from "@/config/site";
import { AdsterraBanner } from "./AdsterraBanner";
import { AdsterraNative } from "./AdsterraNative";

const heights: Record<AdPlacement, string> = {
  top: "min-h-[50px] sm:min-h-[90px]",
  inContent: "min-h-[250px]",
  midContent: "min-h-[120px]",
  bottom: "min-h-[250px]",
  footer: "min-h-[50px] sm:min-h-[90px]",
};

function AdsterraForPlacement({ placement }: { placement: AdPlacement }) {
  switch (placement) {
    case "top":
    case "footer":
      return (
        <>
          <div className="sm:hidden">
            <AdsterraBanner unit={adsterra.banners.mobile} />
          </div>
          <div className="hidden sm:block">
            <AdsterraBanner unit={adsterra.banners.leaderboard} />
          </div>
        </>
      );
    case "midContent":
      return <AdsterraNative />;
    case "inContent":
    case "bottom":
    default:
      return <AdsterraBanner unit={adsterra.banners.rectangle} />;
  }
}

/** Ad unit for a page placement. Prefers Adsterra when enabled. */
export function AdSlot({
  placement = "inContent",
  label,
  className = "",
}: {
  placement?: AdPlacement;
  label: string;
  className?: string;
}) {
  if (!adsterra.enabled) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <div
        className={`grid place-items-center rounded-2xl border border-dashed border-soft text-xs tracking-widest uppercase muted ${heights[placement]} ${className}`}
      >
        {label} · {placement}
      </div>
    );
  }

  return (
    <aside aria-label={label} className={`overflow-visible ${className}`}>
      <div className="mb-1 text-center text-[10px] tracking-widest uppercase muted">{label}</div>
      <div className={`flex justify-center ${heights[placement]}`}>
        <AdsterraForPlacement placement={placement} />
      </div>
    </aside>
  );
}
