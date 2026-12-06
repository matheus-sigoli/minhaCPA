import "server-only";
import { cache } from "react";
import { redirect, notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type Profile = { id: string; full_name: string; role: "aluno" | "admin" };

// getUser() valida o token no servidor do Supabase (não confia só no cookie).
export const getCurrentUser = cache(async () => {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", data.user.id)
    .single<Profile>();
  return { user: data.user, profile };
});

export async function requireUser() {
  const current = await getCurrentUser();
  if (!current) redirect("/entrar");
  return current;
}

// Admin: 404 em vez de 403 para não revelar que a área existe.
export async function requireAdmin() {
  const current = await getCurrentUser();
  if (!current || current.profile?.role !== "admin") notFound();
  return current;
}
