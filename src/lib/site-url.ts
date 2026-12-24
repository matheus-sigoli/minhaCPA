import "server-only";
import { headers } from "next/headers";
import { env } from "@/lib/env";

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
