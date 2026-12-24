import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeRedirectPath } from "@/lib/utils";
import { PRIVACY_VERSION } from "@/lib/site";

const ALLOWED: EmailOtpType[] = ["signup", "recovery", "email", "email_change", "invite"];

// Confirmação de e-mail e recuperação de senha: aceita ?code= (PKCE) e ?token_hash= (OTP).
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;
  const next = safeRedirectPath(searchParams.get("next"));

  // Fluxo PKCE (templates de e-mail padrão do Supabase): ?code=...
  const code = searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Login social: o aceite dos Termos aparece junto aos botões. Registra só se ainda não houver.
      if (searchParams.get("consent") === "1" && data.user) {
        const { data: p } = await supabase.from("profiles").select("privacy_version").eq("id", data.user.id).maybeSingle();
        if (!p?.privacy_version) await supabase.rpc("accept_privacy", { p_version: PRIVACY_VERSION });
      }
      return NextResponse.redirect(new URL(next, origin));
    }
    return NextResponse.redirect(new URL("/entrar?erro=link", origin));
  }

  if (tokenHash && type && ALLOWED.includes(type)) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) return NextResponse.redirect(new URL(type === "recovery" ? "/conta/nova-senha" : next, origin));
  }
  return NextResponse.redirect(new URL("/entrar?erro=link", origin));
}
