import { requireAdmin } from "@/lib/auth";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { getModuleOptions } from "../../modules";
import { QuestionForm, type QuestionData } from "./question-form";
import { deleteQuestion } from "../../actions";

export default async function EditQuestion({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const modules = await getModuleOptions();
  let initial: QuestionData | null = null;
  if (id !== "nova") {
    if (!uuid.safeParse(id).success) notFound();
    const supabase = await createClient();
    const { data } = await supabase
      .from("questions")
      .select("id, module_id, case_text, stem, options, difficulty, is_published, question_keys(correct_index, explanation)")
      .eq("id", id)
      .maybeSingle();
    if (!data) notFound();
    const key = data.question_keys as unknown as { correct_index: number; explanation: string } | null;
    initial = {
      id: data.id, moduleId: data.module_id, caseText: data.case_text ?? "", stem: data.stem, options: data.options as string[],
      correct: key?.correct_index ?? 0, explanation: key?.explanation ?? "", difficulty: data.difficulty, published: data.is_published,
    };
  }
  return (
    <div className="max-w-3xl">
      <h1 className="mb-8 font-display text-4xl tracking-tight">{initial ? "Editar questão" : "Nova questão"}</h1>
      <QuestionForm modules={modules} initial={initial} />
      {initial && (
        <form action={deleteQuestion} className="mt-10 border-t border-line pt-6">
          <input type="hidden" name="id" value={initial.id} />
          <button className="text-sm text-danger hover:underline">Excluir questão</button>
          <p className="mt-1 text-xs text-mute-2">Se já foi usada em tentativas, ela é apenas despublicada.</p>
        </form>
      )}
    </div>
  );
}
