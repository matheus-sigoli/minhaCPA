import type { CookieOptions } from "@supabase/ssr";

// Sessão só é lida no servidor: cookies httpOnly ficam fora do alcance de scripts (XSS).
export const secureCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

// Se o Supabase não responder (ex.: projeto pausado), a requisição falha rápido
// em vez de travar a página até o timeout da Vercel.
export function fetchWithTimeout(ms: number): typeof fetch {
  return (input, init) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    const outer = init?.signal;
    if (outer) {
      if (outer.aborted) controller.abort();
      else outer.addEventListener("abort", () => controller.abort(), { once: true });
    }
    return fetch(input, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer));
  };
}
