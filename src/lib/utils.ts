import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Aceita apenas caminhos internos ("/painel"), bloqueando open redirect
// (//evil.com, /\evil.com, javascript:, URLs absolutas, caracteres de controle).
export function safeRedirectPath(value: unknown, fallback = "/painel"): string {
  if (typeof value !== "string") return fallback;
  if (!/^\/[A-Za-z0-9\-_/]*(\?[A-Za-z0-9\-_=&]*)?$/.test(value)) return fallback;
  if (value.startsWith("//")) return fallback;
  return value;
}

export function formatDuration(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h${m ? String(m).padStart(2, "0") : ""}` : `${m} min`;
}

export const pct = (n: number | null | undefined) =>
  n == null ? "–" : `${Number(n).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`;
