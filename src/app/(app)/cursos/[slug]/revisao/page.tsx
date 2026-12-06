import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Markdown } from "@/components/markdown";
import { extractExamTips } from "@/lib/exam-tips";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = { title: "Revisão para a prova" };

type Row = { id: string; code: string; title: string; sort: number; content_md: string; modules: { number: number; title: string; weight_pct: number } };

// Junta as seções "Na prova" de todas as aulas: a revisão da véspera numa página só.
export default async function Revisao({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: cert } = await supabase.from("certifications").select("name, status").eq("slug", slug).maybeSingle();
  if (!cert || cert.status !== "disponivel") notFound();

  const { data } = await supabase
    .from("lessons")
    .select("id, code, title, sort, content_md, modules!inner(number, title, weight_pct, certifications!inner(slug))")
    .eq("modules.certifications.slug", slug);
  const rows = ((data ?? []) as unknown as Row[]).sort((a, b) => a.modules.number - b.modules.number || a.sort - b.sort);

  const groups = new Map<number, { title: string; weight: number; items: { id: string; code: string; title: string; tips: string }[] }>();
  for (const r of rows) {
    const tips = extractExamTips(r.content_md);
    if (!tips) continue;
    const g = groups.get(r.modules.number) ?? { title: r.modules.title, weight: r.modules.weight_pct, items: [] };
    g.items.push({ id: r.id, code: r.code, title: r.title, tips });
    groups.set(r.modules.number, g);
  }

  return (
    <div>
      <header className="mb-12 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold">Revisão · {cert.name}</p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">O que mais cai na prova</h1>
        <p className="mt-3 text-lg text-mute">
          Os pontos de atenção de cada aula reunidos numa página. Leia na véspera e antes de cada simulado.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/simulados" className={buttonVariants()}>Testar agora</Link>
          <Link href={`/cursos/${slug}`} className={buttonVariants({ variant: "outline" })}>Voltar ao curso</Link>
        </div>
      </header>

      <nav aria-label="Módulos" className="mb-12 flex flex-wrap gap-2">
        {[...groups.entries()].map(([n, g]) => (
          <a key={n} href={`#m${n}`} className="rounded-md border border-line px-3 py-1.5 text-sm text-mute hover:border-line-2 hover:text-paper">
            M{n} · {g.weight}%
          </a>
        ))}
      </nav>

      <div className="space-y-16">
        {[...groups.entries()].map(([n, g]) => (
          <section key={n} id={`m${n}`} className="scroll-mt-24">
            <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-line pb-3">
              <h2 className="font-display text-3xl">
                <span className="mr-3 font-mono text-sm text-mute-2">M{n}</span>
                {g.title}
              </h2>
              <span className="font-mono text-sm text-gold">{g.weight}% da prova</span>
            </div>
            <div className="grid gap-5 lg:grid-cols-2">
              {g.items.map((it) => (
                <article key={it.id} className="rounded-lg border border-line bg-ink-2 p-6">
                  <header className="mb-2 flex items-baseline justify-between gap-3">
                    <h3 className="text-[15px] font-semibold">
                      <span className="mr-2 font-mono text-xs text-sky">{it.code}</span>
                      {it.title}
                    </h3>
                    <Link href={`/cursos/${slug}/aulas/${it.id}`} className="shrink-0 text-xs text-mute hover:text-sky">Ver aula →</Link>
                  </header>
                  <div className="[&_.lesson]:text-[15px] [&_.lesson]:leading-relaxed">
                    <Markdown>{it.tips}</Markdown>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
