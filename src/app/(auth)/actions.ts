"use server";

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { email, password, fullName } from "@/lib/validation";
import { getSiteUrl } from "@/lib/site-url";
import { safeRedirectPath } from "@/lib/utils";
import { PRIVACY_VERSION } from "@/lib/site";

export type FormState = { error?: string; ok?: string; fields?: Record<string, string> };

// Mensagens genéricas: não revelam se um e-mail está cadastrado (anti-enumeração).
const GENERIC_LOGIN_ERROR = "E-mail ou senha incorretos.";

export async function signIn(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = z.object({ email, password: z.string().min(1).max(128) }).safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  const fields = { email: String(formData.get("email") ?? "") };
  if (!parsed.success) return { error: GENERIC_LOGIN_ERROR, fields };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    if (error.status === 429) return { error: "Muitas tentativas. Aguarde alguns minutos.", fields };
    return { error: GENERIC_LOGIN_ERROR, fields };
  }
  redirect(safeRedirectPath(formData.get("next")));
}

export async function signUp(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = z
    .object({ fullName, email, password })
    .safeParse({ fullName: formData.get("fullName"), email: formData.get("email"), password: formData.get("password") });
  const fields = { fullName: String(formData.get("fullName") ?? ""), email: String(formData.get("email") ?? "") };
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Dados inválidos.", fields };
  if (formData.get("privacy") !== "on") {
    return { error: "Para criar a conta, aceite os Termos de Uso e a Política de Privacidade.", fields };
  }

  const supabase = await createClient();
  const siteUrl = await getSiteUrl();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      // Só o nome vai nos metadados; o papel é sempre definido pelo banco.
      data: { full_name: parsed.data.fullName, privacy_version: PRIVACY_VERSION },
      // Exatamente a URL liberada no Supabase (Redirect URLs); depois de confirmar, vai para o painel.
      emailRedirectTo: `${siteUrl}/auth/confirm`,
    },
  });
  if (error) {
    if (error.status === 429) return { error: "Muitas tentativas. Aguarde alguns minutos.", fields };
    if (error.code === "weak_password") return { error: "Escolha uma senha mais forte.", fields };
    // Demais erros (inclusive e-mail já usado) recebem a mesma resposta de sucesso.
  }
  // Com a confirmação por e-mail desligada no Supabase, a conta já vem ativa e logada.
  if (!error && data.session) redirect("/painel");
  return { ok: "Pronto! Enviamos um link para o seu e-mail. Clique nele e sua conta já abre ativa no painel." };
}

export async function requestPasswordReset(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = email.safeParse(formData.get("email"));
  if (!parsed.success) return { error: "Informe um e-mail válido." };
  const supabase = await createClient();
  // Marca este navegador para que /auth/confirm leve à troca de senha (o link do e-mail
  // aponta para a mesma URL da confirmação de cadastro).
  (await cookies()).set("pw_reset", "1", { httpOnly: true, secure: true, sameSite: "lax", path: "/auth", maxAge: 60 * 60 });
  await supabase.auth.resetPasswordForEmail(parsed.data, {
    redirectTo: `${await getSiteUrl()}/auth/confirm`,
  });
  return { ok: "Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha." };
}

export async function updatePassword(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = z
    .object({ password, confirm: z.string() })
    .refine((d) => d.password === d.confirm, { message: "As senhas não coincidem." })
    .safeParse({ password: formData.get("password"), confirm: formData.get("confirm") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Senha inválida." };

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return { error: "Sessão expirada. Peça um novo link." };
  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) return { error: "Não foi possível alterar a senha. Tente outra." };
  // Encerra as outras sessões após troca de senha.
  await supabase.auth.signOut({ scope: "others" });
  redirect("/painel");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
