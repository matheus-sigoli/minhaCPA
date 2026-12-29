import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, Badge } from "@/components/ui/card";
import { SubmitButton } from "@/components/submit-button";
import { formatDuration, pct } from "@/lib/utils";
import { startAttempt } from "./actions";

export const metadata: Metadata = { title: "Simulados" };

const ERRORS: Record<string, string> = {
  limite: "Você iniciou muitas tentativas na última hora. Aguarde alguns minutos.",
  inicio: "Não foi possível iniciar agora. Tente novamente.",
  dados: "Pedido inválido.",
};

export default async function Simulados({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  const supabase = await createClient();
  const [{ data: cert }, { data: history }] = await Promise.all([
    supabase.from("certifications").select("slug, name, exam_questions, exam_minutes, pass_pct, exam_decision, modules(number, title, weight_pct)").eq("slug", "cpa").order("number", { referencedTable: "modules" }).single(),
    supabase.from("attempts").select("id, mode, started_at, submitted_at, expires_at, score_pct, passed, correct, total, modules(title)").order("started_at", { ascending: false }).limit(20),
  ]);
  const open = (history ?? []).find((a) => a.mode === "simulado" && !a.submitted_at && new Date(a.expires_at) > new Date());

  return (
    <div className="space-y-14">
      <header className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">Simulados</p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">Treine como na prova.</h1>
        {erro && ERRORS[erro] && <p role="alert" className="mt-5 rounded-md border border-danger/40 px-3 py-2.5 text-sm text-danger">{ERRORS[erro]}</p>}
      </header>

      {cert && (
        <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Card className="flex flex-col p-7">
            <Badge tone="gold" className="self-start">Simulado completo</Badge>
            <h2 className="mt-4 font-display text-3xl">{cert.name}: prova inteira</h2>
            <dl className="mt-6 grid grid-cols-3 gap-4 border-y border-line py-5">
              <div><dt className="text-xs text-mute-2">Questões</dt><dd className="mt-1 font-display text-2xl">{cert.exam_questions}</dd></div>
              <div><dt className="text-xs text-mute-2">Tempo</dt><dd className="mt-1 font-display text-2xl">{formatDuration(cert.exam_minutes ?? 0)}</dd></div>
              <div><dt className="text-xs text-mute-2">Aprovação</dt><dd className="mt-1 font-display text-2xl">{Math.round(cert.pass_pct ?? 70)}%</dd></div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-mute">
              No formato da prova de 2026: {(cert.exam_questions ?? 50) - (cert.exam_decision ?? 0)} questões de múltipla escolha contextualizada,
              sorteadas no peso de cada módulo, e {cert.exam_decision ?? 0} questões de decisão, em estudos de caso e em conversas com o cliente em que
              cada resposta muda o passo seguinte. Suas respostas são salvas a cada clique; se o tempo acabar, o simulado é corrigido com o que foi marcado.
            </p>
            <div className="mt-auto pt-7">
              {open ? (
                <Link href={`/simulados/${open.id}`} className="inline-flex h-12 items-center rounded-md bg-sky px-6 font-medium text-ink hover:bg-[#b3e2ff]">Retomar simulado em andamento</Link>
              ) : (
                <form action={startAttempt}>
                  <input type="hidden" name="cert" value={cert.slug} />
                  <SubmitButton size="lg" pendingText="Sorteando questões…">Iniciar simulado</SubmitButton>
                </form>
              )}
            </div>
          </Card>

          <Card className="p-7">
            <Badge tone="sky">Treino por módulo</Badge>
            <p className="mt-4 text-sm text-mute">10 questões, 40 minutos, com um case ou uma conversa do módulo e correção comentada.</p>
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {(cert.modules ?? []).map((m: { number: number; title: string; weight_pct: number }) => (
                <li key={m.number}>
                  <form action={startAttempt} className="flex items-center justify-between gap-4 py-3.5">
                    <input type="hidden" name="cert" value={cert.slug} />
                    <input type="hidden" name="module" value={m.number} />
                    <span className="text-[15px]"><span className="mr-2 font-mono text-xs text-mute-2">M{m.number}</span>{m.title}</span>
                    <SubmitButton variant="outline" size="sm" pendingText="…">Treinar</SubmitButton>
                  </form>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      )}

      <section>
        <h2 className="mb-5 text-lg font-semibold">Histórico</h2>
        {history?.length ? (
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-ink-2 text-mute">
                <tr><th className="px-5 py-3 font-medium">Tipo</th><th className="px-5 py-3 font-medium">Data</th><th className="px-5 py-3 text-right font-medium">Acertos</th><th className="px-5 py-3 text-right font-medium">Nota</th></tr>
              </thead>
              <tbody className="divide-y divide-line">
                {history.map((a) => (
                  <tr key={a.id} className="hover:bg-ink-2">
                    <td className="px-5 py-3">
                      <Link className="hover:text-sky" href={a.submitted_at ? `/simulados/${a.id}/resultado` : `/simulados/${a.id}`}>
                        {a.mode === "simulado" ? "Simulado completo" : (a.modules as unknown as { title: string } | null)?.title ?? "Treino"}
                      </Link>
                    </td>
                    <td className="px-5 py-3 text-mute">{new Date(a.started_at).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-mute">{a.submitted_at ? `${a.correct}/${a.total}` : "–"}</td>
                    <td className="px-5 py-3 text-right">{a.submitted_at ? <Badge tone={a.passed ? "gold" : "neutral"}>{pct(a.score_pct)}</Badge> : <Badge tone="sky">Aberto</Badge>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-mute">Nenhuma tentativa ainda. Comece com um treino curto do Módulo 1.</p>
        )}
      </section>
    </div>
  );
}
