import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-xs leading-relaxed text-mute-2 md:flex-row md:items-start md:justify-between">
        <p className="max-w-2xl">
          minhaCPA é um projeto de estudo independente, sem vínculo com a ANBIMA. Conteúdo organizado com base nos Programas
          Detalhados oficiais; confira sempre a versão vigente no site da ANBIMA antes da prova.
        </p>
        <nav aria-label="Legal" className="flex shrink-0 gap-4">
          <Link href="/privacidade" className="hover:text-paper">Política de Privacidade</Link>
          <Link href="/termos" className="hover:text-paper">Termos de Uso</Link>
        </nav>
      </div>
    </footer>
  );
}
