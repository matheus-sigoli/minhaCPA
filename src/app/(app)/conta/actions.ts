"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";
import { fullName } from "@/lib/validation";
import { PRIVACY_VERSION } from "@/lib/site";

export type AccountState = { error?: string; ok?: string };

export async function updateName(_: AccountState, formData: FormData): Promise<AccountState> {
  const { user } = await requireUser();
  const parsed = fullName.safeParse(formData.get("fullName"));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Nome inválido." };
  const supabase = await createClient();
  const { error } = await supabase.from("profiles").update({ full_name: parsed.data }).eq("id", user.id);
  if (error) return { error: "Não foi possível salvar o nome." };
  revalidatePath("/", "layout");
  return { ok: "Nome atualizado." };
}

export async function signOutEverywhere() {
  await requireUser();
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: "global" });
  redirect("/entrar");
}

export async function acceptPrivacy() {
  await requireUser();
  const supabase = await createClient();
  await supabase.rpc("accept_privacy", { p_version: PRIVACY_VERSION });
  revalidatePath("/conta/privacidade");
}

export async function deleteAccount(_: AccountState, formData: FormData): Promise<AccountState> {
  const { user } = await requireUser();
  const parsed = z
    .object({ password: z.string().min(1).max(128), confirm: z.literal("EXCLUIR") })
    .safeParse({ password: formData.get("password"), confirm: String(formData.get("confirm") ?? "").trim() });
  if (!parsed.success) return { error: "Digite sua senha e a palavra EXCLUIR para confirmar." };
  if (!user.email) return { error: "Conta sem e-mail cadastrado." };

  const supabase = await createClient();
  // Reautenticação: confirma que é o titular quem está pedindo a exclusão.
  const { error: authError } = await supabase.auth.signInWithPassword({ email: user.email, password: parsed.data.password });
  if (authError) {
    if (authError.status === 429) return { error: "Muitas tentativas. Aguarde alguns minutos." };
    return { error: "Senha incorreta." };
  }

  const { error } = await supabase.rpc("delete_my_account");
  if (error) {
    if (error.code === "P0001") return { error: "Você é o único administrador. Promova outra pessoa antes de excluir sua conta." };
    return { error: "Não foi possível excluir a conta agora. Tente novamente." };
  }
  await supabase.auth.signOut().catch(() => undefined);
  redirect("/?conta=excluida");
}
