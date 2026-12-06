import type { Metadata } from "next";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Card, Badge, Progress } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { pct, cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Histórico" };

type Attempt = {
  id: string; mode: "simulado" | "modulo"; started_at: string; submitted_at: string | null; expires_at: string;
  total: number; correct: number | null; score_pct: number | null; passed: boolean | null;
  modules: { number: number; title: string } | null;
};

const FILTERS = [
  { key: "todos", label: "Todos" },
  { key: "simulados", label: "Simulados" },
  { key: "treinos", label: "Treinos" },
] as const;

const when = (d: string) =>
  new Date(d).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo" });

function duration(a: Attempt) {
  if (!a.submitted_at) return "–";
  const min = Math.max(1, Math.round((new Date(a.submitted_at).getTime() - new Date(a.started_at).getTime()) / 60000));
  return min >= 60 ? `${Math.floor(min / 60)}h${String(min % 60).padStart(2, "0")}` : `${min} min`;
}

export default async function Historico({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  const filter = FILTERS.some((f) => f.key === tipo) ? tipo! : "todos";
  const supabase = await createClient();
  const [{ data }, { data: stats }] = await Promise.all([
    supabase
      .from("attempts")
      .select("id, mode, started_at, submitted_at, expires_at, total, correct, score_pct, passed, modules(number, title)")
      .order("started_at", { ascending: false })
      .limit(200),
    supabase.rpc("my_module_stats", { p_cert_slug: "cpa" }),
  ]);
  const all = (data ?? []) as unknown as Attempt[];
  const done = all.filter((a) => a.submitted_at);
  const sims = done.filter((a) => a.mode === "simulado");
  const trains = done.filter((a) => a.mode === "modulo");
  const avg = (xs: Attempt[]) => (xs.length ? xs.reduce((s, a) => s + Number(a.score_pct ?? 0), 0) / xs.length : null);
  const best = sims.length ? Math.max(...sims.map((a) => Number(a.score_pct ?? 0))) : null;
  const passed = sims.filter((a) => a.passed).length;
  const lastFive = sims.slice(0, 5).reverse();
  const totalQ = done.reduce((s, a) => s + a.total, 0);
  const totalC = done.reduce((s, a) => s + (a.correct ?? 0), 0);

  const shown = all.filter((a) => (filter === "simulados" ? a.mode === "simulado" : filter === "treinos" ? a.mode === "modulo" : true));
  const moduleStats = (stats ?? []) as { module_number: number; module_title: string; answered: number; correct: number }[];
  const weakest = [...moduleStats].filter((s) => s.answered >= 5).sort((a, b) => a.correct / a.answered - b.correct / b.answered)[0];

  if (!all.length) {
    return (
      <Card className="px-6 py-12 text-center">
        <p className="font-display text-2xl">Nenhum simulado ou treino ainda.</p>
        <p className="mt-2 text-mute">Seu histórico aparece aqui assim que você entregar a primeira tentativa.</p>
        <Link href="/simulados" className={cn(buttonVariants(), "mt-6")}>Fazer um treino</Link>
      </Card>
    );
  }

  return (
    <div className="space-y-12">
      <section className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Simulados entregues", String(sims.length), `${passed} acima de 70%`],
          ["Melhor nota", best == null ? "–" : pct(best), sims.length ? `média ${pct(avg(sims))}` : "faça um simulado completo"],
          ["Treinos por módulo", String(trains.length), trains.length ? `média ${pct(avg(trains))}` : "nenhum ainda"],
          ["Questões respondidas", String(totalQ), totalQ ? `${pct((totalC / totalQ) * 100)} de acerto` : "–"],
        ].map(([k, v, s]) => (
          <div key={k} className="bg-ink-2 p-6">
            <p className="text-sm text-mute">{k}</p>
            <p className="mt-2 font-display text-4xl tabular-nums">{v}</p>
            <p className="mt-2 text-xs text-mute-2">{s}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h2 className="mb-1 text-lg font-semibold">Evolução nos simulados</h2>
          <p className="mb-5 text-sm text-mute">Últimos {lastFive.length || 0} simulados completos. A linha dourada marca os 70%.</p>
          <Card className="p-6">
            {lastFive.length ? (
              <div className="relative flex h-40 items-end gap-3" role="img" aria-label={lastFive.map((a, i) => `Simulado ${i + 1}: ${pct(a.score_pct)}`).join("; ")}>
                <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-gold/60" style={{ bottom: "70%" }} aria-hidden />
                {lastFive.map((a) => (
                  <Link key={a.id} href={`/simulados/${a.id}/resultado`} className="group flex h-full flex-1 flex-col justify-end">
                    <span className="mb-1 text-center font-mono text-xs tabular-nums text-mute group-hover:text-paper">{Math.round(Number(a.score_pct))}</span>
                    <span className={cn("block w-full rounded-t-sm transition-opacity group-hover:opacity-80", a.passed ? "bg-gold" : "bg-sky/60")} style={{ height: `${Math.max(2, Number(a.score_pct))}%` }} />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-sm text-mute">Faça um simulado completo para acompanhar sua evolução.</p>
            )}
          </Card>
        </section>

        <section>
          <h2 className="mb-1 text-lg font-semibold">Acertos por módulo</h2>
          <p className="mb-5 text-sm text-mute">
            {weakest ? <>Onde focar: <span className="text-paper">M{weakest.module_number} · {weakest.module_title}</span>.</> : "Somando todas as questões respondidas."}
          </p>
          <Card className="divide-y divide-line">
            {moduleStats.map((s) => {
              const rate = s.answered ? (s.correct / s.answered) * 100 : 0;
              return (
                <div key={s.module_number} className="grid items-center gap-3 px-5 py-3.5 sm:grid-cols-[1fr_140px_70px]">
                  <span className="truncate text-sm"><span className="mr-2 font-mono text-xs text-mute-2">M{s.module_number}</span>{s.module_title}</span>
                  <Progress value={rate} tone={rate >= 70 ? "gold" : "sky"} label={`Acertos no módulo ${s.module_number}`} />
                  <span className="text-right font-mono text-xs tabular-nums text-mute">{s.answered ? `${s.correct}/${s.answered}` : "–"}</span>
                </div>
              );
            })}
          </Card>
        </section>
      </div>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold">Todas as tentativas</h2>
          <nav aria-label="Filtrar tentativas" className="flex gap-1 text-sm">
            {FILTERS.map((f) => (
              <Link
                key={f.key}
                href={f.key === "todos" ? "/conta/historico" : `/conta/historico?tipo=${f.key}`}
                aria-current={filter === f.key ? "page" : undefined}
                className={cn("rounded-md px-3 py-1.5", filter === f.key ? "bg-ink-3 text-paper" : "text-mute hover:text-paper")}
              >
                {f.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-ink-2 text-mute">
              <tr>
                <th className="px-5 py-3 font-medium">Tipo</th>
                <th className="px-5 py-3 font-medium">Início</th>
                <th className="px-5 py-3 font-medium">Duração</th>
                <th className="px-5 py-3 text-right font-medium">Acertos</th>
                <th className="px-5 py-3 text-right font-medium">Nota</th>
                <th className="px-5 py-3"><span className="sr-only">Ação</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {shown.map((a) => {
                const open = !a.submitted_at && new Date(a.expires_at) > new Date();
                return (
                  <tr key={a.id} className="hover:bg-ink-2">
                    <td className="px-5 py-3">{a.mode === "simulado" ? "Simulado completo" : `Treino · M${a.modules?.number ?? "?"} ${a.modules?.title ?? ""}`}</td>
                    <td className="whitespace-nowrap px-5 py-3 text-mute">{when(a.started_at)}</td>
                    <td className="px-5 py-3 font-mono text-xs text-mute">{duration(a)}</td>
                    <td className="px-5 py-3 text-right font-mono tabular-nums text-mute">{a.submitted_at ? `${a.correct}/${a.total}` : "–"}</td>
                    <td className="px-5 py-3 text-right">
                      {a.submitted_at ? <Badge tone={a.passed ? "gold" : "neutral"}>{pct(a.score_pct)}</Badge> : open ? <Badge tone="sky">Aberto</Badge> : <Badge>Expirado</Badge>}
                    </td>
                    <td className="px-5 py-3 text-right">
                      {a.submitted_at ? (
                        <Link href={`/simulados/${a.id}/resultado`} className="text-sky hover:underline">Correção</Link>
                      ) : open ? (
                        <Link href={`/simulados/${a.id}`} className="text-sky hover:underline">Retomar</Link>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {!shown.length && <p className="mt-4 text-sm text-mute">Nada neste filtro ainda.</p>}
      </section>
    </div>
  );
}
