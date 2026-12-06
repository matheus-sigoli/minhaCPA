"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { requireUser } from "@/lib/auth";
import { uuid } from "@/lib/validation";

export async function toggleLessonDone(formData: FormData) {
  const { user } = await requireUser();
  const lessonId = uuid.safeParse(formData.get("lessonId"));
  if (!lessonId.success) return;
  const done = formData.get("done") === "1";
  const supabase = await createClient();
  // user_id vem da sessão, nunca do formulário; a RLS confirma.
  if (done) {
    await supabase.from("lesson_progress").delete().eq("lesson_id", lessonId.data).eq("user_id", user.id);
  } else {
    await supabase.from("lesson_progress").upsert({ user_id: user.id, lesson_id: lessonId.data });
  }
  revalidatePath("/cursos/cpa", "layout");
  revalidatePath("/painel");
}
