import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { formatDuration } from "@/lib/utils";

type Cert = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  exam_questions: number | null;
  exam_minutes: number | null;
  pass_pct: number | null;
  status: "disponivel" | "em_breve";
  modules: { number: number; title: string; weight_pct: number }[];
};

const weightTone = ["bg-sky", "bg-sky/70", "bg-sky/45", "bg-gold"];

export default async function Home({ searchParams }: { searchParams: Promise<{ conta?: string }> }) {
  const { conta } = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase
    .from("certifications")
    .select("slug, name, tagline, description, exam_questions, exam_minutes, pass_pct, status, modules(number, title, weight_pct)")
    .order("sort")
    .order("number", { referencedTable: "modules" });
  const certs = (data ?? []) as Cert[];
  const cpa = certs.find((c) => c.slug === "cpa");
  const byWeight = [...(cpa?.modules ?? [])].sort((a, b) => b.weight_pct - a.weight_pct);

  return (
    <>
      <SiteHeader />
      <main id="conteudo">
        {conta === "excluida" && (
          <p role="status" className="mx-auto mt-6 max-w-6xl px-5 text-sm text-ok">
            Sua conta e todos os dados ligados a ela foram excluídos.
          </p>
        )}
        {/* Hero */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 pb-20 pt-16 md:grid-cols-[1.15fr_1fr] md:pt-24">
            <div>
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-sky">Trilha ANBIMA 2026 · CPA, C-Pro R, C-Pro I</p>
              <h1 className="font-display text-[44px] leading-[1.02] tracking-tight text-paper sm:text-6xl">
                A CPA estudada do jeito que a prova <em className="text-gold">cobra</em>.
              </h1>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-mute">
                Aulas organizadas tópico a tópico pelo Programa Detalhado da ANBIMA e simulados com casos de atendimento,
                sorteados no mesmo peso de cada módulo da prova real.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link href="/cadastro" className={buttonVariants({ size: "lg" })}>Começar a estudar</Link>
                <Link href="/entrar" className={buttonVariants({ variant: "outline", size: "lg" })}>Já tenho conta</Link>
              </div>
            </div>

            {/* Prova em números */}
            {cpa && (
              <div className="self-end">
                <p className="mb-4 text-sm text-mute">Como a CPA é dividida</p>
                <div className="flex h-3 overflow-hidden rounded-sm" role="img" aria-label={byWeight.map((m) => `${m.title}: ${m.weight_pct}%`).join("; ")}>
                  {byWeight.map((m, i) => (
                    <div key={m.number} className={`${weightTone[i]} h-full border-r-2 border-ink last:border-r-0`} style={{ width: `${m.weight_pct}%` }} />
                  ))}
                </div>
                <ol className="mt-5 divide-y divide-line border-y border-line">
                  {byWeight.map((m, i) => (
                    <li key={m.number} className="flex items-baseline justify-between gap-4 py-3">
                      <span className="flex items-baseline gap-3 text-[15px] text-paper">
                        <span className={`inline-block size-2 shrink-0 translate-y-[-1px] rounded-[2px] ${weightTone[i]}`} aria-hidden />
                        {m.title}
                      </span>
                      <span className="font-mono text-sm tabular-nums text-mute">{m.weight_pct}%</span>
                    </li>
                  ))}
                </ol>
                <dl className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    ["Questões", String(cpa.exam_questions)],
                    ["Duração", formatDuration(cpa.exam_minutes ?? 0)],
                    ["Para passar", `${Math.round(cpa.pass_pct ?? 70)}%`],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-xs text-mute-2">{k}</dt>
                      <dd className="mt-1 font-display text-3xl text-paper">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </section>

        {/* Trilha */}
        <section className="border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <div className="mb-10 max-w-2xl">
              <h2 className="font-display text-4xl tracking-tight">Uma trilha em Y</h2>
              <p className="mt-3 text-mute">
                Desde 2026 a CPA é o primeiro passo obrigatório. Depois dela, o caminho se divide entre relacionamento e investimento.
              </p>
            </div>
            <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
              {certs.map((c) => (
                <article key={c.slug} className="flex flex-col bg-ink-2 p-6">
                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="font-display text-3xl">{c.name}</h3>
                    {c.status === "disponivel" ? <Badge tone="sky">Disponível</Badge> : <Badge>Em breve</Badge>}
                  </div>
                  <p className="text-sm font-medium text-paper">{c.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mute">{c.description}</p>
                  {c.exam_questions && (
                    <p className="mt-auto pt-6 font-mono text-xs text-mute-2">
                      {c.exam_questions} questões · {formatDuration(c.exam_minutes ?? 0)}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Método */}
        <section className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-3">
            {[
              ["01", "Estude pelo programa oficial", "Cada aula corresponde a um tópico numerado do Programa Detalhado. Você sabe exatamente o que está cobrindo."],
              ["02", "Revise o que mais cai", "Cada aula termina com os pontos de prova, e a página de revisão junta todos eles para a véspera."],
              ["03", "Faça o simulado completo", "50 questões em 2h30, sorteadas no peso real da prova. Seu desempenho por módulo mostra o que revisar."],
            ].map(([n, t, d]) => (
              <div key={n}>
                <span className="font-mono text-sm text-gold">{n}</span>
                <h3 className="mt-3 text-lg font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-mute">{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-16 md:flex-row md:items-center">
            <p className="font-display text-3xl tracking-tight md:text-4xl">Sua aprovação começa pelo primeiro módulo.</p>
            <Link href="/cadastro" className={buttonVariants({ variant: "gold", size: "lg" })}>Criar conta grátis</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
