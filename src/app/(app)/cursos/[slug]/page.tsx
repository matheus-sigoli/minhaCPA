import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Badge, Progress } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { startAttempt } from "../../simulados/actions";

type Module = { id: string; number: number; title: string; weight_pct: number; summary: string; lessons: { id: string; code: string; title: string; minutes: number; sort: number }[] };

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `Curso ${slug.toUpperCase()}` };
}

export default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: cert } = await supabase
    .from("certifications")
    .select("id, slug, name, tagline, status, modules(id, number, title, weight_pct, summary, lessons(id, code, title, minutes, sort))")
    .eq("slug", slug)
    .order("number", { referencedTable: "modules" })
    .maybeSingle();
  if (!cert) notFound();

  const { data: done } = await supabase.from("lesson_progress").select("lesson_id");
  const doneSet = new Set((done ?? []).map((d) => d.lesson_id));
  const modules = (cert.modules as Module[]).map((m) => ({ ...m, lessons: [...m.lessons].sort((a, b) => a.sort - b.sort) }));

  if (cert.status !== "disponivel") {
    return (
      <div className="max-w-2xl">
        <Badge>Em breve</Badge>
        <h1 className="mt-4 font-display text-5xl tracking-tight">{cert.name}</h1>
        <p className="mt-3 text-mute">{cert.tagline}. O conteúdo está em produção. Enquanto isso, a CPA é pré-requisito: comece por ela.</p>
        <Link href="/cursos/cpa" className={`${buttonVariants()} mt-8`}>Ir para a CPA</Link>
      </div>
    );
  }

  return (
    <div>
      <header className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">Curso</p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">{cert.name}</h1>
        <p className="mt-3 text-lg text-mute">{cert.tagline}. Cada aula segue um tópico numerado do Programa Detalhado.</p>
        <Link href={`/cursos/${cert.slug}/revisao`} className="mt-6 inline-flex items-center gap-2 rounded-md border border-gold/40 bg-gold-wash px-4 py-2.5 text-sm text-[#efe3c2] transition-colors hover:border-gold">
          <span className="font-mono text-xs uppercase tracking-wider text-gold">Revisão</span>
          O que mais cai na prova, numa página só →
        </Link>
      </header>

      <ol className="space-y-14">
        {modules.map((m) => {
          const finished = m.lessons.filter((l) => doneSet.has(l.id)).length;
          return (
            <li key={m.id} className="grid gap-8 md:grid-cols-[260px_1fr]">
              <div className="md:sticky md:top-24 md:self-start">
                <p className="font-mono text-xs text-mute-2">Módulo {m.number} · {m.weight_pct}% da prova</p>
                <h2 className="mt-2 font-display text-2xl leading-tight">{m.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-mute">{m.summary}</p>
                <Progress className="mt-4" value={m.lessons.length ? (finished / m.lessons.length) * 100 : 0} label={`Progresso no módulo ${m.number}`} />
                <p className="mt-2 text-xs text-mute-2">{finished} de {m.lessons.length} aulas</p>
                <form action={startAttempt} className="mt-5">
                  <input type="hidden" name="cert" value={cert.slug} />
                  <input type="hidden" name="module" value={m.number} />
                  <button type="submit" className="text-sm text-sky hover:underline">Treinar este módulo →</button>
                </form>
              </div>
              <ul className="divide-y divide-line self-start rounded-lg border border-line bg-ink-2">
                {m.lessons.map((l) => {
                  const isDone = doneSet.has(l.id);
                  return (
                    <li key={l.id}>
                      <Link href={`/cursos/${cert.slug}/aulas/${l.id}`} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-ink-3">
                        <span
                          aria-label={isDone ? "Concluída" : "Não concluída"}
                          className={`grid size-5 shrink-0 place-items-center rounded-full border ${isDone ? "border-gold bg-gold text-ink" : "border-line-2"}`}
                        >
                          {isDone && (
                            <svg viewBox="0 0 12 12" className="size-3" aria-hidden><path d="M2.5 6.2 5 8.5l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                          )}
                        </span>
                        <span className="w-12 shrink-0 font-mono text-xs text-mute-2">{l.code}</span>
                        <span className="flex-1 text-[15px]">{l.title}</span>
                        <span className="font-mono text-xs text-mute-2">{l.minutes} min</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
