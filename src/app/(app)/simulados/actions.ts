"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";
import { uuid } from "@/lib/validation";

// Toda regra (dono, prazo, sorteio, gabarito) é aplicada no banco pelas funções RPC.
export async function startAttempt(formData: FormData) {
  await requireUser();
  const parsed = z
    .object({ cert: z.string().regex(/^[a-z0-9-]{2,40}$/), module: z.coerce.number().int().min(1).max(20).optional() })
    .safeParse({ cert: formData.get("cert"), module: formData.get("module") || undefined });
  if (!parsed.success) redirect("/simulados?erro=dados");

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("start_attempt", {
    p_cert_slug: parsed.data.cert,
    p_module_number: parsed.data.module ?? null,
  });
  if (error || !data) redirect(`/simulados?erro=${error?.code === "P0001" ? "limite" : "inicio"}`);
  redirect(`/simulados/${data}`);
}

export async function saveAnswer(attemptId: string, position: number, selected: number | null) {
  await requireUser();
  const parsed = z
    .object({ attemptId: uuid, position: z.number().int().min(1).max(200), selected: z.number().int().min(0).max(5).nullable() })
    .safeParse({ attemptId, position, selected });
  if (!parsed.success) return { ok: false as const };
  const supabase = await createClient();
  const { error } = await supabase.rpc("save_answer", {
    p_attempt: parsed.data.attemptId,
    p_position: parsed.data.position,
    p_selected: parsed.data.selected,
  });
  return { ok: !error };
}

export async function submitAttempt(formData: FormData) {
  await requireUser();
  const id = uuid.safeParse(formData.get("attemptId"));
  if (!id.success) redirect("/simulados");
  const supabase = await createClient();
  await supabase.rpc("submit_attempt", { p_attempt: id.data });
  redirect(`/simulados/${id.data}/resultado`);
}
