import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { ExamRunner, type ExamQuestion } from "./exam-runner";

export const metadata: Metadata = { title: "Simulado em andamento" };

export default async function AttemptPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!uuid.safeParse(id).success) notFound();
  const supabase = await createClient();

  // RLS garante que só o dono enxerga a tentativa.
  const { data: attempt } = await supabase
    .from("attempts")
    .select("id, mode, expires_at, submitted_at, total, modules(title)")
    .eq("id", id)
    .maybeSingle();
  if (!attempt) notFound();
  if (attempt.submitted_at) redirect(`/simulados/${id}/resultado`);

  const { data: questions } = await supabase.rpc("get_attempt_questions", { p_attempt: id });
  const title = attempt.mode === "simulado" ? "Simulado completo · CPA" : `Treino · ${(attempt.modules as unknown as { title: string } | null)?.title ?? "módulo"}`;

  return <ExamRunner attemptId={id} title={title} expiresAt={attempt.expires_at} questions={(questions ?? []) as ExamQuestion[]} />;
}
