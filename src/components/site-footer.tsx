import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 md:px-8">
        <div className="flex flex-col gap-8 text-[14px] md:flex-row md:justify-between">
          <p className="max-w-[56ch] leading-relaxed text-[#30353f]">
            minhaCPA é um projeto de estudo independente, sem vínculo com a ANBIMA. O conteúdo segue os Programas Detalhados
            oficiais; confira sempre a versão vigente no site da ANBIMA antes da prova.
          </p>
          <nav aria-label="Rodapé" className="flex shrink-0 flex-wrap gap-x-6 gap-y-2 font-medium">
            <Link href="/cursos/cpa/revisao" className="hover:underline">Revisão</Link>
            <Link href="/simulados" className="hover:underline">Simulados</Link>
            <Link href="/privacidade" className="hover:underline">Política de Privacidade</Link>
            <Link href="/termos" className="hover:underline">Termos de Uso</Link>
          </nav>
        </div>
        <p className="mt-6 text-[12px] text-[#5b6270]">
          Foto da Bolsa de Valores de São Paulo: rednuht (Flickr), licença{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer" className="underline">CC BY 2.0</a>, via Wikimedia Commons, em preto e branco.
        </p>
        <p aria-hidden className="mt-8 select-none whitespace-nowrap text-center font-semibold leading-[0.74] tracking-[-0.07em] text-[clamp(64px,21vw,320px)]">
          minhaCPA
        </p>
      </div>
    </footer>
  );
}
