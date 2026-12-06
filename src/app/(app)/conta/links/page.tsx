import type { Metadata } from "next";
import Link from "next/link";
import { usefulLinks } from "@/lib/site";

export const metadata: Metadata = { title: "Links úteis" };

const internal = [
  { href: "/cursos/cpa", title: "Curso CPA", note: "Todas as aulas, organizadas pelo Programa Detalhado." },
  { href: "/cursos/cpa/revisao", title: "Revisão da prova", note: "Os pontos que mais caem, numa página." },
  { href: "/simulados", title: "Simulados e treinos", note: "Prova completa ou 10 questões por módulo." },
  { href: "/conta/historico", title: "Seu histórico", note: "Notas, evolução e onde focar." },
];

export default function Links() {
  return (
    <div className="space-y-12">
      <section>
        <h2 className="mb-5 text-lg font-semibold">Dentro do minhaCPA</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {internal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block h-full rounded-lg border border-line bg-ink-2 p-5 transition-colors hover:border-sky">
                <span className="font-medium">{l.title}</span>
                <span className="mt-1 block text-sm text-mute">{l.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {usefulLinks.map((g) => (
        <section key={g.title}>
          <h2 className="mb-5 text-lg font-semibold">{g.title}</h2>
          <ul className="divide-y divide-line rounded-lg border border-line">
            {g.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-baseline justify-between gap-6 px-5 py-4 transition-colors hover:bg-ink-2"
                >
                  <span>
                    <span className="font-medium">{l.title}</span>
                    <span className="mt-0.5 block text-sm text-mute">{l.note}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-mute-2" aria-hidden>{new URL(l.href).hostname.replace(/^www\./, "")} ↗</span>
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-xs text-mute-2">Links para sites oficiais de terceiros. O minhaCPA não tem vínculo com essas instituições.</p>
    </div>
  );
}
