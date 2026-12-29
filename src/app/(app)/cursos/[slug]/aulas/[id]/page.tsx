import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { Markdown } from "@/components/markdown";
import { SubmitButton } from "@/components/submit-button";
import { toggleLessonDone } from "../../../actions";

type Params = { params: Promise<{ slug: string; id: string }> };
type Video = { title: string; url: string; channel?: string };

// Só links do YouTube, abertos em outra aba.
function videosDe(v: unknown): Video[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is Video => {
    if (!x || typeof x.title !== "string" || typeof x.url !== "string") return false;
    try {
      const u = new URL(x.url);
      return u.protocol === "https:" && /(^|\.)youtube\.com$|^youtu\.be$/.test(u.hostname);
    } catch {
      return false;
    }
  });
}

async function load(slug: string, id: string) {
  if (!uuid.safeParse(id).success) return null;
  const supabase = await createClient();
  const { data: lesson } = await supabase
    .from("lessons")
    .select("id, code, title, minutes, content_md, videos, sort, module_id, modules!inner(number, title, certifications!inner(slug))")
    .eq("id", id)
    .eq("modules.certifications.slug", slug)
    .maybeSingle();
  if (!lesson) return null;
  const [{ data: siblings }, { data: progress }] = await Promise.all([
    supabase
      .from("lessons")
      .select("id, title, sort, modules!inner(number, certifications!inner(slug))")
      .eq("modules.certifications.slug", slug),
    supabase.from("lesson_progress").select("lesson_id").eq("lesson_id", id),
  ]);
  type Sib = { id: string; title: string; sort: number; modules: { number: number } };
  const ordered = ((siblings ?? []) as unknown as Sib[]).sort((a, b) => a.modules.number - b.modules.number || a.sort - b.sort);
  const idx = ordered.findIndex((s) => s.id === id);
  return { lesson, prev: ordered[idx - 1], next: ordered[idx + 1], done: (progress ?? []).length > 0, position: idx + 1, total: ordered.length };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, id } = await params;
  const data = await load(slug, id);
  return { title: data?.lesson.title ?? "Aula" };
}

export default async function LessonPage({ params }: Params) {
  const { slug, id } = await params;
  const data = await load(slug, id);
  if (!data) notFound();
  const { lesson, prev, next, done, position, total } = data;
  const mod = lesson.modules as unknown as { number: number; title: string };

  return (
    <article className="mx-auto max-w-3xl">
      <nav aria-label="Trilha" className="mb-8 flex items-center gap-2 text-sm text-mute">
        <Link href={`/cursos/${slug}`} className="hover:text-paper">{slug.toUpperCase()}</Link>
        <span aria-hidden>/</span>
        <span>Módulo {mod.number}</span>
        <span className="ml-auto font-mono text-xs text-mute-2">Aula {position} de {total}</span>
      </nav>
      <header className="mb-10 border-b border-line pb-8">
        <p className="font-mono text-sm text-sky">Tópico {lesson.code}</p>
        <h1 className="mt-3 font-display text-[42px] leading-[1.08] tracking-tight">{lesson.title}</h1>
        <p className="mt-3 text-sm text-mute-2">{mod.title} · {lesson.minutes} min de leitura</p>
      </header>

      <Markdown>{lesson.content_md}</Markdown>

      {videosDe(lesson.videos).length > 0 && (
        <section aria-labelledby="videos-t" className="mt-12 rounded-xl border border-line bg-ink-2 p-6">
          <h2 id="videos-t" className="text-lg font-semibold">Vídeos para reforçar</h2>
          <p className="mt-1 text-sm text-mute">Aulas gratuitas no YouTube sobre este tópico. Abrem em outra aba.</p>
          <ul className="mt-5 space-y-2">
            {videosDe(lesson.videos).map((v) => (
              <li key={v.url}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-ink-3"
                >
                  <span aria-hidden className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-md bg-[#ff0033] text-[11px] text-white">▶</span>
                  <span>
                    <span className="block text-[15px] text-paper group-hover:text-sky">{v.title}</span>
                    {v.channel && <span className="text-sm text-mute-2">{v.channel}</span>}
                  </span>
                  <span className="sr-only"> (abre em outra aba)</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-mute-2">Conteúdo de terceiros. Vídeos marcados como formato antigo seguem úteis para o conteúdo, mas a prova de 2026 tem cases e questões interativas.</p>
        </section>
      )}

      <footer className="mt-14 border-t border-line pt-8">
        <form action={toggleLessonDone} className="mb-10">
          <input type="hidden" name="lessonId" value={lesson.id} />
          <input type="hidden" name="done" value={done ? "1" : "0"} />
          <SubmitButton variant={done ? "outline" : "gold"} pendingText="Salvando…">
            {done ? "Concluída · desmarcar" : "Marcar como concluída"}
          </SubmitButton>
        </form>
        <div className="grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/cursos/${slug}/aulas/${prev.id}`} className="rounded-lg border border-line p-4 transition-colors hover:border-line-2">
              <span className="text-xs text-mute-2">← Anterior</span>
              <span className="mt-1 block text-[15px]">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/cursos/${slug}/aulas/${next.id}`} className="rounded-lg border border-line p-4 text-right transition-colors hover:border-sky">
              <span className="text-xs text-mute-2">Próxima →</span>
              <span className="mt-1 block text-[15px]">{next.title}</span>
            </Link>
          ) : (
            <Link href="/simulados" className="rounded-lg border border-gold/50 p-4 text-right transition-colors hover:border-gold">
              <span className="text-xs text-gold">Fim do curso</span>
              <span className="mt-1 block text-[15px]">Fazer o simulado completo</span>
            </Link>
          )}
        </div>
      </footer>
    </article>
  );
}
