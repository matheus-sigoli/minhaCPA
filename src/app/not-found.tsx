import Link from "next/link";

export default function NotFound() {
  return (
    <main id="conteudo" className="grid min-h-dvh place-items-center px-5">
      <div className="text-center">
        <p className="font-mono text-sm text-gold">404</p>
        <h1 className="mt-3 font-display text-5xl">Página não encontrada</h1>
        <Link href="/" className="mt-6 inline-block text-sky hover:underline">Voltar ao início</Link>
      </div>
    </main>
  );
}
