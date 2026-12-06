"use client";

// Nunca exibe detalhes do erro ao usuário (sem stack trace nem mensagens internas).
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="conteudo" className="grid min-h-[60dvh] place-items-center px-5">
      <div className="text-center">
        <h1 className="font-display text-4xl">Algo deu errado</h1>
        <p className="mt-3 text-mute">Tente de novo em instantes.</p>
        <button onClick={reset} className="mt-6 text-sky hover:underline">Tentar novamente</button>
      </div>
    </main>
  );
}
