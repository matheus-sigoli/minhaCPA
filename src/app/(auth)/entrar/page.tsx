import type { Metadata } from "next";
import { LoginForm } from "./login-form";
import { AuthShell } from "../auth-shell";
import { safeRedirectPath } from "@/lib/utils";

export const metadata: Metadata = { title: "Entrar" };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <AuthShell title="Entrar" subtitle="Continue de onde parou.">
      <LoginForm next={safeRedirectPath(next)} />
    </AuthShell>
  );
}
