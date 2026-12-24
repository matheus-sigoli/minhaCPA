import "server-only";
import { headers } from "next/headers";
import { env } from "@/lib/env";

export const OAUTH_PROVIDERS = ["google", "github"] as const;
export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number];

type AuthSettings = { external: Partial<Record<OAuthProvider, boolean>>; autoconfirm: boolean };

// Lê do Supabase quais logins estão ativos, para só mostrar os botões que funcionam.
export async function getAuthSettings(): Promise<AuthSettings> {
  try {
    const res = await fetch(`${env.supabaseUrl}/auth/v1/settings`, {
      headers: { apikey: env.supabaseAnonKey },
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const json = (await res.json()) as { external?: Record<string, boolean>; mailer_autoconfirm?: boolean };
    return {
      external: { google: !!json.external?.google, github: !!json.external?.github },
      autoconfirm: !!json.mailer_autoconfirm,
    };
  } catch {
    return { external: {}, autoconfirm: false };
  }
}

// Endereço público do site: variável de ambiente ou, na falta dela, o host da requisição.
// Evita links de confirmação apontando para localhost em produção.
export async function getSiteUrl(): Promise<string> {
  if (env.siteUrl && !env.siteUrl.includes("localhost")) return env.siteUrl.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  if (!host) return env.siteUrl;
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}
