/** Max edge after resize: keeps localStorage and PDF exports reliable. */
const MAX_EDGE = 720;
const MAX_INPUT_BYTES = 8 * 1024 * 1024;

export type ProcessedLogo = {
  dataUrl: string;
  width: number;
  height: number;
};

export function logoMime(dataUrl: string): string {
  const m = dataUrl.match(/^data:([^;]+);/);
  return m?.[1] || "image/png";
}

export function logoPdfFormat(dataUrl: string): "PNG" | "JPEG" | "WEBP" {
  const mime = logoMime(dataUrl);
  if (mime.includes("jpeg") || mime.includes("jpg")) return "JPEG";
  if (mime.includes("webp")) return "WEBP";
  return "PNG";
}

export function logoDocxType(dataUrl: string): "png" | "jpg" {
  const mime = logoMime(dataUrl);
  return mime.includes("jpeg") || mime.includes("jpg") ? "jpg" : "png";
}

export function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const parts = dataUrl.split(",");
  const b64 = parts[1] || "";
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image"));
    img.src = src;
  });
}

/** Read, downscale and compress a user logo for document embedding. */
export async function processLogoFile(file: File): Promise<ProcessedLogo> {
  if (!file.type.startsWith("image/")) throw new Error("type");
  if (file.size > MAX_INPUT_BYTES) throw new Error("size");

  const rawUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read"));
    reader.readAsDataURL(file);
  });

  const img = await loadImage(rawUrl);
  const scale = Math.min(1, MAX_EDGE / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);

  const preferPng = file.type.includes("png") || file.type.includes("webp") || file.type.includes("svg");
  const dataUrl = preferPng ? canvas.toDataURL("image/png") : canvas.toDataURL("image/jpeg", 0.88);

  return { dataUrl, width, height };
}

export const LOGO_DEFAULT_KEY = "devstudioit-docs-default-logo";

export function loadDefaultLogo(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(LOGO_DEFAULT_KEY) || "";
  } catch {
    return "";
  }
}

export function saveDefaultLogo(dataUrl: string) {
  try {
    if (dataUrl) localStorage.setItem(LOGO_DEFAULT_KEY, dataUrl);
    else localStorage.removeItem(LOGO_DEFAULT_KEY);
  } catch {
    /* quota */
  }
}
