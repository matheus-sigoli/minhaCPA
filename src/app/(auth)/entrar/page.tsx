import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { AuthShell, FormAlert } from "../auth-shell";
import { SocialButtons } from "../social-buttons";
import { safeRedirectPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Entrar" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  const { next, erro } = await searchParams;
  const msg = erro === "provedor" ? "Não foi possível entrar por esse provedor. Tente de novo ou use o e-mail." : erro === "link" ? "O link expirou ou já foi usado. Entre de novo." : undefined;
  return (
    <AuthShell title="Entrar" subtitle="Continue de onde parou.">
      {msg && <div className="mb-6"><FormAlert error={msg} /></div>}
      <SocialButtons next={safeRedirectPath(next)} />
      <LoginForm next={safeRedirectPath(next)} />
    </AuthShell>
  );
}
