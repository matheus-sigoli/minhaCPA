import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Markdown } from "@/components/markdown";

export function LegalPage({ kicker, title, updated, body }: { kicker: string; title: string; updated: string; body: string }) {
  return (
    <>
      <SiteHeader />
      <main id="conteudo" className="mx-auto max-w-3xl px-5 pb-24 pt-12">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute-2">{kicker}</p>
        <h1 className="mt-2 font-display text-5xl tracking-tight">{title}</h1>
        <p className="mt-3 text-sm text-mute-2">Última atualização: {updated}</p>
        <div className="mt-10">
          <Markdown>{body}</Markdown>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
