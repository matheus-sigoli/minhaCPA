import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { Card, Badge, Progress } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { pct } from "@/lib/utils";

export const metadata: Metadata = { title: "Painel" };

export default async function Painel() {
  const { profile } = await requireUser();
  const supabase = await createClient();

  const [{ data: lessons }, { data: done }, { data: stats }, { data: attempts }] = await Promise.all([
    supabase.from("lessons").select("id, title, code, sort, modules!inner(number, certifications!inner(slug))").eq("modules.certifications.slug", "cpa"),
    supabase.from("lesson_progress").select("lesson_id"),
    supabase.rpc("my_module_stats", { p_cert_slug: "cpa" }),
    supabase.from("attempts").select("id, mode, started_at, submitted_at, score_pct, passed, total, correct, modules(title)").order("started_at", { ascending: false }).limit(6),
  ]);

  const doneSet = new Set((done ?? []).map((d) => d.lesson_id));
  const ordered = [...(lessons ?? [])].sort((a, b) => {
    const ma = (a.modules as unknown as { number: number }).number;
    const mb = (b.modules as unknown as { number: number }).number;
    return ma - mb || a.sort - b.sort;
  });
  const total = ordered.length;
  const completed = ordered.filter((l) => doneSet.has(l.id)).length;
  const nextLesson = ordered.find((l) => !doneSet.has(l.id));
  const lastSim = (attempts ?? []).find((a) => a.mode === "simulado" && a.submitted_at);
  const firstName = profile?.full_name?.split(" ")[0] || "aluno";

  return (
    <div className="space-y-12">
      <header className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">CPA · Painel</p>
          <h1 className="mt-2 font-display text-5xl tracking-tight">Olá, {firstName}.</h1>
        </div>
        <div className="flex gap-3">
          {nextLesson && (
            <Link href={`/cursos/cpa/aulas/${nextLesson.id}`} className={buttonVariants({ variant: "outline" })}>
              Continuar: {nextLesson.code}
            </Link>
          )}
          <Link href="/simulados" className={buttonVariants()}>Fazer simulado</Link>
        </div>
      </header>

      <section className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
        <div className="bg-ink-2 p-6">
          <p className="text-sm text-mute">Aulas concluídas</p>
          <p className="mt-2 font-display text-4xl">{completed}<span className="text-mute-2">/{total}</span></p>
          <Progress className="mt-4" value={total ? (completed / total) * 100 : 0} label="Progresso nas aulas" />
        </div>
        <div className="bg-ink-2 p-6">
          <p className="text-sm text-mute">Último simulado</p>
          <p className={`mt-2 font-display text-4xl ${lastSim?.passed ? "text-gold" : ""}`}>{lastSim ? pct(lastSim.score_pct) : "–"}</p>
          <p className="mt-3 text-sm text-mute-2">{lastSim ? (lastSim.passed ? "Aprovado no simulado" : "Abaixo dos 70%") : "Nenhum simulado feito ainda"}</p>
        </div>
        <div className="bg-ink-2 p-6">
          <p className="text-sm text-mute">Meta da prova</p>
          <p className="mt-2 font-display text-4xl">70%</p>
          <p className="mt-3 text-sm text-mute-2">35 acertos em 50 questões</p>
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg font-semibold">Desempenho por módulo</h2>
        <p className="mb-5 text-sm text-mute">Somando todas as questões que você já respondeu.</p>
        <Card className="divide-y divide-line">
          {(stats ?? []).map((s: { module_number: number; module_title: string; answered: number; correct: number }) => {
            const rate = s.answered ? (s.correct / s.answered) * 100 : 0;
            return (
              <div key={s.module_number} className="grid items-center gap-3 px-5 py-4 sm:grid-cols-[1fr_200px_80px]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-mute-2">M{s.module_number}</span>
                  <span className="text-[15px]">{s.module_title}</span>
                </div>
                <Progress value={rate} tone={rate >= 70 ? "gold" : "sky"} label={`Acertos no módulo ${s.module_number}`} />
                <span className="text-right font-mono text-sm tabular-nums text-mute">
                  {s.answered ? pct(rate) : "–"}
                </span>
              </div>
            );
          })}
        </Card>
      </section>

      <section>
        <h2 className="mb-5 text-lg font-semibold">Atividade recente</h2>
        {attempts?.length ? (
          <Card className="divide-y divide-line">
            {attempts.map((a) => (
              <Link
                key={a.id}
                href={a.submitted_at ? `/simulados/${a.id}/resultado` : `/simulados/${a.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-ink-3"
              >
                <div>
                  <p className="text-[15px]">
                    {a.mode === "simulado" ? "Simulado completo" : `Treino: ${(a.modules as unknown as { title: string } | null)?.title ?? "módulo"}`}
                  </p>
                  <p className="mt-0.5 text-xs text-mute-2">{new Date(a.started_at).toLocaleString("pt-BR", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Sao_Paulo" })}</p>
                </div>
                {a.submitted_at ? (
                  <Badge tone={a.passed ? "gold" : "neutral"}>{pct(a.score_pct)}</Badge>
                ) : (
                  <Badge tone="sky">Em andamento</Badge>
                )}
              </Link>
            ))}
          </Card>
        ) : (
          <Card className="px-6 py-10 text-center">
            <p className="text-mute">Você ainda não fez nenhum treino.</p>
            <Link href="/cursos/cpa" className="mt-4 inline-block text-sky hover:underline">Comece pela primeira aula do Módulo 1</Link>
          </Card>
        )}
      </section>
    </div>
  );
}
