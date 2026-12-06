"use client";

import { useState } from "react";
import Link from "next/link";
import { LottiePlayer } from "@/components/lottie-player";
import { cn } from "@/lib/utils";

const Q = {
  caso: "Uma cliente com R$ 8 mil no rotativo do cartão recebeu R$ 5 mil e pergunta qual investimento fazer.",
  pergunta: "Qual é a melhor orientação?",
  opcoes: [
    "Investir em CDB para ganhar com juros compostos",
    "Usar o dinheiro para reduzir a dívida do rotativo",
    "Aplicar em ações para buscar retorno maior",
    "Contratar um plano de previdência",
  ],
  certa: 1,
  porque: "O rotativo cobra juros muito maiores que qualquer aplicação conservadora. Quitar a dívida vem primeiro.",
};

const LETTERS = ["A", "B", "C", "D"];

export function HeroQuestion() {
  const [chosen, setChosen] = useState<number | null>(null);
  const answered = chosen !== null;
  const right = chosen === Q.certa;

  return (
    <div className="hero-card w-full max-w-[370px] bg-paper p-5 text-ink sm:p-6">
      <div className="flex items-baseline justify-between gap-3 text-[13px] font-medium text-[#4b5260]">
        <span>Questão de treino · Módulo 2</span>
        <span>Responda</span>
      </div>
      <p className="mt-3 border-l-[3px] border-gold pl-3 text-[14px] leading-snug text-[#30353f]">{Q.caso}</p>
      <p className="mt-3 text-[17px] font-semibold leading-snug">{Q.pergunta}</p>
      <fieldset className="mt-4 space-y-1.5" disabled={answered}>
        <legend className="sr-only">Alternativas</legend>
        {Q.opcoes.map((o, i) => {
          const isRight = answered && i === Q.certa;
          const isWrong = answered && i === chosen && !right;
          return (
            <button
              key={o}
              type="button"
              onClick={() => setChosen(i)}
              aria-pressed={chosen === i}
              className={cn(
                "flex w-full items-start gap-3 px-3 py-2.5 text-left text-[14px] leading-snug transition-colors duration-150",
                !answered && "bg-[#dfe2e7] hover:bg-sky active:translate-y-px",
                isRight && "bg-sky text-ink",
                isWrong && "bg-[#f3c9c3] text-ink",
                answered && !isRight && !isWrong && "bg-[#dfe2e7] text-[#6b7280]",
              )}
            >
              <span className="w-4 shrink-0 font-semibold">{LETTERS[i]}</span>
              <span>{o}</span>
            </button>
          );
        })}
      </fieldset>
      <div aria-live="polite">
        {answered && (
          <div className="mt-4 flex items-start gap-3">
            {right ? (
              <LottiePlayer src="/lottie/aprovado.json" label="Resposta certa" className="-my-2 size-14 shrink-0 rounded-full bg-ink" />
            ) : null}
            <p className="text-[14px] leading-snug text-[#30353f]">
              <span className="font-semibold text-ink">{right ? "Isso. " : "Quase. A certa é a B. "}</span>
              {Q.porque}{" "}
              <Link href="/cadastro" className="font-medium text-ink underline underline-offset-2">Treinar com outras questões</Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
