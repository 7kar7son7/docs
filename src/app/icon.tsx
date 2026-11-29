import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** PNG favicon fallback for browsers that prefer raster over SVG. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 7,
          background: "linear-gradient(135deg, #7c3aed 0%, #c026d3 50%, #f97316 100%)",
          position: "relative",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M6.5 3.75h8.25L19 7.9V19.5a.75.75 0 0 1-.75.75H6.5A.75.75 0 0 1 5.75 19.5V4.5A.75.75 0 0 1 6.5 3.75Z"
            stroke="white"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M14.75 3.75V8H19" stroke="white" strokeWidth="2" strokeLinejoin="round" />
          <path d="M8.5 11h7M8.5 14h7M8.5 17h4" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          style={{ position: "absolute", right: 2, bottom: 2 }}
        >
          <circle cx="6" cy="6" r="6" fill="white" />
          <path d="M3.4 6.1l1.7 1.7 3.5-3.7" stroke="#7c3aed" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
    ),
    size,
  );
}
