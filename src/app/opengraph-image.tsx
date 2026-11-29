import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "DevStudioIT: free invoice and contract generator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const chips = ["Invoice", "Quote", "Contract", "Receipt", "PDF", "DOCX", "No signup", "Private"];

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          background: "radial-gradient(circle at 20% 0%, #4c1d95 0%, #07060d 55%), #07060d",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 84,
              height: 84,
              borderRadius: 22,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #7c3aed 0%, #c026d3 50%, #f97316 100%)",
            }}
          >
            <svg width="50" height="50" viewBox="0 0 24 24" fill="none">
              <path d="M6.5 3.75h8.25L19 7.9V19.5a.75.75 0 0 1-.75.75H6.5A.75.75 0 0 1 5.75 19.5V4.5A.75.75 0 0 1 6.5 3.75Z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
              <path d="M14.75 3.75V8H19" stroke="white" strokeWidth="2" strokeLinejoin="round" />
              <path d="M8.5 11h7M8.5 14h7M8.5 17h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <circle cx="17.25" cy="16.75" r="3.1" fill="white" />
              <path d="M15.95 16.75l0.85 0.85 1.75-1.85" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: -1 }}>DevStudioIT</div>
        </div>
        <div style={{ marginTop: 44, fontSize: 64, fontWeight: 900, lineHeight: 1.05, letterSpacing: -2, display: "flex", flexDirection: "column" }}>
          <span>Invoices & contracts.</span>
          <span style={{ backgroundImage: "linear-gradient(90deg, #a78bfa, #f472b6, #fb923c)", backgroundClip: "text", color: "transparent" }}>
            Free. Private. PDF.
          </span>
        </div>
        <div style={{ marginTop: 44, display: "flex", flexWrap: "wrap", gap: 12 }}>
          {chips.map((c) => (
            <div key={c} style={{ padding: "10px 20px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", background: "rgba(255,255,255,0.06)", fontSize: 22 }}>
              {c}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
