import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { AuthShell, FormAlert } from "../auth-shell";
import { safeRedirectPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Entrar" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  const { next, erro } = await searchParams;
  const msg = erro === "link" ? "Se você acabou de confirmar o e-mail, sua conta já está ativa: é só entrar com e-mail e senha. Se não, o link expirou; peça outro." : undefined;
  return (
    <AuthShell title="Entrar" subtitle="Continue de onde parou.">
      {msg && <div className="mb-6"><FormAlert error={msg} /></div>}
      <LoginForm next={safeRedirectPath(next)} />
    </AuthShell>
  );
}
