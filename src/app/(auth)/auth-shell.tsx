import Link from "next/link";
import { Logo } from "@/components/logo";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <main id="conteudo" className="grid min-h-dvh md:grid-cols-[1fr_1.1fr]">
      <aside className="hidden flex-col justify-between border-r border-line bg-ink-2 p-10 md:flex">
        <Logo />
        <blockquote className="max-w-md">
          <p className="font-display text-3xl leading-snug text-paper">
            “A prova não pergunta o que é suitability. Ela coloca um cliente na sua frente.”
          </p>
          <footer className="mt-4 text-sm text-mute">Por isso cada questão aqui começa com uma situação real de atendimento.</footer>
        </blockquote>
        <p className="font-mono text-xs text-mute-2">CPA · C-Pro R · C-Pro I</p>
      </aside>
      <section className="flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10 md:hidden"><Logo /></div>
          <h1 className="font-display text-4xl tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-mute">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          <nav aria-label="Legal" className="mt-10 flex gap-4 text-xs text-mute-2">
            <Link href="/privacidade" className="hover:text-paper">Política de Privacidade</Link>
            <Link href="/termos" className="hover:text-paper">Termos de Uso</Link>
          </nav>
        </div>
      </section>
    </main>
  );
}

export function FormAlert({ error, ok }: { error?: string; ok?: string }) {
  if (!error && !ok) return null;
  return (
    <p role={error ? "alert" : "status"} aria-live="polite" className={`rounded-md border px-3 py-2.5 text-sm ${error ? "border-danger/40 text-danger" : "border-ok/40 text-ok"}`}>
      {error ?? ok}
    </p>
  );
}
