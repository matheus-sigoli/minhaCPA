import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { safeRedirectPath } from "@/lib/utils";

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
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // Link de "esqueci a senha" aberto no mesmo navegador: vai para a troca de senha.
      if (request.cookies.get("pw_reset")?.value === "1") {
        const res = NextResponse.redirect(new URL("/conta/nova-senha", origin));
        res.cookies.delete({ name: "pw_reset", path: "/auth" });
        return res;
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
