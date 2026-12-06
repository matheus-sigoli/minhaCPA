import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { Card, Badge, Progress } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { LottiePlayer } from "@/components/lottie-player";
import { pct, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Resultado" };

type Review = {
  position: number; case_text: string | null; stem: string; options: string[];
  selected_index: number | null; correct_index: number; is_correct: boolean;
  explanation: string; module_number: number; module_title: string;
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export default async function Resultado({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ filtro?: string }> }) {
  const { id } = await params;
  const { filtro } = await searchParams;
  if (!uuid.safeParse(id).success) notFound();
  const supabase = await createClient();
  const { data: attempt } = await supabase
    .from("attempts")
    .select("id, mode, submitted_at, total, correct, score_pct, passed, modules(title)")
    .eq("id", id)
    .maybeSingle();
  if (!attempt) notFound();
  if (!attempt.submitted_at) redirect(`/simulados/${id}`);

  const { data } = await supabase.rpc("get_attempt_review", { p_attempt: id });
  const review = (data ?? []) as Review[];

  const byModule = new Map<number, { title: string; total: number; correct: number }>();
  for (const r of review) {
    const m = byModule.get(r.module_number) ?? { title: r.module_title, total: 0, correct: 0 };
    m.total += 1;
    if (r.is_correct) m.correct += 1;
    byModule.set(r.module_number, m);
  }
  const shown = filtro === "erros" ? review.filter((r) => !r.is_correct) : review;
  const isSim = attempt.mode === "simulado";

  return (
    <div className="space-y-14">
      <section className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
        {attempt.passed ? (
          <LottiePlayer src="/lottie/aprovado.json" label="Selo de aprovação" className="size-40" />
        ) : (
          <div className="grid size-40 place-items-center rounded-full border-2 border-line-2 font-display text-4xl text-mute" aria-hidden>
            {Math.round(Number(attempt.score_pct))}
          </div>
        )}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">
            {isSim ? "Simulado completo" : `Treino · ${(attempt.modules as unknown as { title: string } | null)?.title}`}
          </p>
          <h1 className={cn("mt-2 font-display text-6xl tracking-tight", attempt.passed && "text-gold")}>{pct(attempt.score_pct)}</h1>
          <p className="mt-3 text-lg text-mute">
            {attempt.correct} de {attempt.total} acertos.{" "}
            {attempt.passed
              ? "Acima da nota de corte. Mantenha o ritmo e revise o que errou."
              : `A prova exige 70%: faltaram ${Math.max(0, Math.ceil(attempt.total * 0.7) - (attempt.correct ?? 0))} acertos. Veja abaixo onde focar.`}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/simulados" className={buttonVariants()}>Novo treino</Link>
            <Link href="/cursos/cpa" className={buttonVariants({ variant: "outline" })}>Revisar aulas</Link>
          </div>
        </div>
      </section>

      {isSim && (
        <section>
          <h2 className="mb-5 text-lg font-semibold">Por módulo</h2>
          <Card className="divide-y divide-line">
            {[...byModule.entries()].sort((a, b) => a[0] - b[0]).map(([n, m]) => {
              const rate = (m.correct / m.total) * 100;
              return (
                <div key={n} className="grid items-center gap-3 px-5 py-4 sm:grid-cols-[1fr_200px_90px]">
                  <span className="text-[15px]"><span className="mr-3 font-mono text-xs text-mute-2">M{n}</span>{m.title}</span>
                  <Progress value={rate} tone={rate >= 70 ? "gold" : "sky"} label={`Acertos no módulo ${n}`} />
                  <span className="text-right font-mono text-sm tabular-nums text-mute">{m.correct}/{m.total}</span>
                </div>
              );
            })}
          </Card>
        </section>
      )}

      <section>
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Correção comentada</h2>
          <nav aria-label="Filtro" className="flex gap-1 text-sm">
            <Link href="?" className={cn("rounded-md px-3 py-1.5", filtro !== "erros" ? "bg-ink-3 text-paper" : "text-mute hover:text-paper")}>Todas</Link>
            <Link href="?filtro=erros" className={cn("rounded-md px-3 py-1.5", filtro === "erros" ? "bg-ink-3 text-paper" : "text-mute hover:text-paper")}>Só erros</Link>
          </nav>
        </div>
        <ol className="space-y-5">
          {shown.map((r) => (
            <li key={r.position}>
              <Card className="p-6">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-mute-2">Questão {r.position} · M{r.module_number}</span>
                  <Badge tone={r.is_correct ? "ok" : "danger"}>{r.is_correct ? "Acertou" : r.selected_index == null ? "Em branco" : "Errou"}</Badge>
                </div>
                {r.case_text && <p className="mb-3 border-l-2 border-gold pl-3 text-sm leading-relaxed text-mute">{r.case_text}</p>}
                <p className="text-[16px] leading-relaxed">{r.stem}</p>
                <ul className="mt-4 space-y-1.5">
                  {r.options.map((o, i) => {
                    const correct = i === r.correct_index;
                    const chosen = i === r.selected_index;
                    return (
                      <li
                        key={i}
                        className={cn(
                          "flex gap-3 rounded-md px-3 py-2 text-[15px]",
                          correct && "bg-ok/10 text-ok",
                          chosen && !correct && "bg-danger/10 text-danger",
                          !correct && !chosen && "text-mute",
                        )}
                      >
                        <span className="font-mono text-sm">{LETTERS[i]}</span>
                        <span>{o}{correct && <span className="sr-only"> (resposta correta)</span>}{chosen && <span className="sr-only"> (sua resposta)</span>}</span>
                      </li>
                    );
                  })}
                </ul>
                {r.explanation && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-[#d6d9de]"><span className="font-semibold text-paper">Por quê: </span>{r.explanation}</p>}
              </Card>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
