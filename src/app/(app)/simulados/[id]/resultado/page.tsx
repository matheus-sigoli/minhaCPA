import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { uuid } from "@/lib/validation";
import { Card, Badge, Progress } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { LottiePlayer } from "@/components/lottie-player";
import { pct, cn } from "@/lib/utils";
import { KIND_LABEL, RATING_LABEL, clientMessage, splitCase, type QuestionKind } from "@/lib/exam";

export const metadata: Metadata = { title: "Resultado" };

type Review = {
  position: number; case_text: string | null; stem: string; options: string[];
  selected_index: number | null; correct_index: number; is_correct: boolean;
  explanation: string; module_number: number; module_title: string;
  kind: QuestionKind; group_id: string | null; group_pos: number | null; prompts: string[] | null;
  ratings: string[] | null; notes: string[] | null; pd_code: string; cognitive: string; difficulty: number;
};

const NIVEL: Record<string, string> = { compreensao: "Compreensão", aplicacao: "Aplicação", analise: "Análise" };
const DIFIC = ["", "Fácil", "Média", "Difícil"];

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
  // na interativa, a mensagem de cada passo segue a resposta dada no passo anterior
  const prevOf = new Map<number, number | null>();
  for (const r of review) {
    if (r.kind !== "interativa" || !r.group_id || (r.group_pos ?? 1) <= 1) continue;
    const prev = review.find((x) => x.group_id === r.group_id && x.group_pos === (r.group_pos ?? 0) - 1);
    prevOf.set(r.position, prev?.selected_index ?? null);
  }
  const decisao = review.filter((r) => r.kind !== "multipla");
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
          {decisao.length > 0 && (
            <p className="mt-2 text-sm text-mute-2">
              Múltipla escolha: {review.filter((r) => r.kind === "multipla" && r.is_correct).length}/{review.length - decisao.length} ·
              Cases e interativas: {decisao.filter((r) => r.is_correct).length}/{decisao.length}
            </p>
          )}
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
                  <span className="font-mono text-xs text-mute-2">
                    Questão {r.position} · M{r.module_number} · {KIND_LABEL[r.kind ?? "multipla"]}
                    {r.pd_code ? ` · PD ${r.pd_code}` : ""}{r.cognitive ? ` · ${NIVEL[r.cognitive] ?? r.cognitive}` : ""}{r.difficulty ? ` · ${DIFIC[r.difficulty]}` : ""}
                  </span>
                  <Badge tone={r.is_correct ? "ok" : "danger"}>{r.is_correct ? "Acertou" : r.selected_index == null ? "Em branco" : "Errou"}</Badge>
                </div>
                {r.case_text && (r.group_pos ?? 1) <= 1 && (
                  <div className="mb-3 border-l-2 border-gold pl-3 text-sm leading-relaxed text-mute">
                    {splitCase(r.case_text).title && <p className="font-semibold text-gold">{splitCase(r.case_text).title}</p>}
                    <p className="whitespace-pre-line">{splitCase(r.case_text).body}</p>
                  </div>
                )}
                {r.kind === "interativa" ? (
                  <p className="max-w-[90%] rounded-2xl rounded-tl-sm bg-ink-3 px-4 py-2.5 text-[16px] leading-relaxed">
                    <span className="mr-2 font-mono text-xs text-mute-2">Cliente, passo {r.group_pos}:</span>
                    {clientMessage(r, prevOf.get(r.position))}
                  </p>
                ) : (
                  <p className="text-[16px] leading-relaxed">{r.stem}</p>
                )}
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
                        <span>
                          {o}{correct && <span className="sr-only"> (resposta correta)</span>}{chosen && <span className="sr-only"> (sua resposta)</span>}
                          {r.ratings?.[i] && (
                            <span className="mt-0.5 block text-xs text-mute-2">
                              {RATING_LABEL[r.ratings[i]] ?? r.ratings[i]}{r.notes?.[i] ? ` · ${r.notes[i]}` : ""}
                            </span>
                          )}
                        </span>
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
