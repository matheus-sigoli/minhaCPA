import type { Metadata } from "next";
import { SignUpForm } from "./signup-form";
import { AuthShell } from "../auth-shell";
import { SocialButtons } from "../social-buttons";

export const metadata: Metadata = { title: "Criar conta" };

export default async function Page() {
  return (
    <AuthShell title="Criar conta" subtitle="Grátis. Leva menos de um minuto.">
      <SocialButtons />
      <SignUpForm />
    </AuthShell>
  );
}
