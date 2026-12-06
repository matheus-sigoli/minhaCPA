"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/auth";
import { uuid } from "@/lib/validation";

export type AdminState = { error?: string };

// Toda ação confere o papel no servidor (requireAdmin) e o banco confere de novo (RLS/is_admin).
const questionSchema = z.object({
  id: uuid.nullable(),
  moduleId: uuid,
  caseText: z.string().max(4000),
  stem: z.string().trim().min(5, "Enunciado muito curto.").max(2000),
  options: z.array(z.string().trim().min(1).max(500)).min(2, "Informe ao menos 2 alternativas.").max(6),
  correct: z.coerce.number().int().min(0).max(5),
  explanation: z.string().max(4000),
  difficulty: z.coerce.number().int().min(1).max(3),
  published: z.boolean(),
});

export async function saveQuestion(_: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const rawId = String(formData.get("id") ?? "");
  const parsed = questionSchema.safeParse({
    id: rawId ? rawId : null,
    moduleId: formData.get("moduleId"),
    caseText: String(formData.get("caseText") ?? ""),
    stem: formData.get("stem"),
    options: formData.getAll("option").map(String).filter((o) => o.trim() !== ""),
    correct: formData.get("correct"),
    explanation: String(formData.get("explanation") ?? ""),
    difficulty: formData.get("difficulty"),
    published: formData.get("published") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  const d = parsed.data;
  if (d.correct >= d.options.length) return { error: "A alternativa correta precisa estar preenchida." };

  const supabase = await createClient();
  const { error } = await supabase.rpc("admin_upsert_question", {
    p_id: d.id, p_module_id: d.moduleId, p_case_text: d.caseText, p_stem: d.stem, p_options: d.options,
    p_correct: d.correct, p_explanation: d.explanation, p_difficulty: d.difficulty, p_published: d.published,
  });
  if (error) return { error: "Não foi possível salvar a questão." };
  revalidatePath("/admin/questoes");
  redirect("/admin/questoes?salvo=1");
}

export async function deleteQuestion(formData: FormData) {
  await requireAdmin();
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return;
  const supabase = await createClient();
  // Questões já usadas em tentativas não podem ser apagadas (FK restrict): são despublicadas,
  // preservando o histórico dos alunos.
  const { error } = await supabase.from("questions").delete().eq("id", id.data);
  if (error?.code === "23503") await supabase.from("questions").update({ is_published: false }).eq("id", id.data);
  revalidatePath("/admin/questoes");
  redirect("/admin/questoes");
}

const lessonSchema = z.object({
  id: uuid.nullable(),
  moduleId: uuid,
  code: z.string().trim().max(20),
  title: z.string().trim().min(3, "Título muito curto.").max(200),
  minutes: z.coerce.number().int().min(1).max(240),
  sort: z.coerce.number().int().min(0).max(1000),
  content: z.string().max(60000, "Conteúdo muito longo."),
  published: z.boolean(),
});

export async function saveLesson(_: AdminState, formData: FormData): Promise<AdminState> {
  await requireAdmin();
  const rawId = String(formData.get("id") ?? "");
  const parsed = lessonSchema.safeParse({
    id: rawId ? rawId : null,
    moduleId: formData.get("moduleId"),
    code: formData.get("code") ?? "",
    title: formData.get("title"),
    minutes: formData.get("minutes"),
    sort: formData.get("sort"),
    content: String(formData.get("content") ?? ""),
    published: formData.get("published") === "on",
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." };
  const d = parsed.data;
  // Campos explícitos (sem repassar o formData inteiro: evita mass assignment).
  const row = { module_id: d.moduleId, code: d.code, title: d.title, minutes: d.minutes, sort: d.sort, content_md: d.content, is_published: d.published, updated_at: new Date().toISOString() };
  const supabase = await createClient();
  const { error } = d.id
    ? await supabase.from("lessons").update(row).eq("id", d.id)
    : await supabase.from("lessons").insert(row);
  if (error) return { error: "Não foi possível salvar a aula." };
  revalidatePath("/admin/aulas");
  revalidatePath("/cursos/cpa", "layout");
  redirect("/admin/aulas?salvo=1");
}

export async function deleteLesson(formData: FormData) {
  await requireAdmin();
  const id = uuid.safeParse(formData.get("id"));
  if (!id.success) return;
  const supabase = await createClient();
  await supabase.from("lessons").delete().eq("id", id.data);
  revalidatePath("/admin/aulas");
  redirect("/admin/aulas");
}
