import { requireAdmin } from "@/lib/auth";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { getModuleOptions } from "../../modules";
import { LessonForm, type LessonData } from "./lesson-form";
import { deleteLesson } from "../../actions";

export default async function EditLesson({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const modules = await getModuleOptions();
  let initial: LessonData | null = null;
  if (id !== "nova") {
    if (!uuid.safeParse(id).success) notFound();
    const supabase = await createClient();
    const { data } = await supabase.from("lessons").select("id, module_id, code, title, minutes, sort, content_md, is_published").eq("id", id).maybeSingle();
    if (!data) notFound();
    initial = { id: data.id, moduleId: data.module_id, code: data.code, title: data.title, minutes: data.minutes, sort: data.sort, content: data.content_md, published: data.is_published };
  }
  return (
    <div className="max-w-4xl">
      <h1 className="mb-8 font-display text-4xl tracking-tight">{initial ? "Editar aula" : "Nova aula"}</h1>
      <LessonForm modules={modules} initial={initial} />
      {initial && (
        <form action={deleteLesson} className="mt-10 border-t border-line pt-6">
          <input type="hidden" name="id" value={initial.id} />
          <button className="text-sm text-danger hover:underline">Excluir aula</button>
        </form>
      )}
    </div>
  );
}
