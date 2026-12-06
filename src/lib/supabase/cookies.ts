import type { CookieOptions } from "@supabase/ssr";

// Sessão só é lida no servidor: cookies httpOnly ficam fora do alcance de scripts (XSS).
export const secureCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};
