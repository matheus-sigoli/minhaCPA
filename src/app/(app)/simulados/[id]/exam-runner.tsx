"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { saveAnswer, submitAttempt } from "../actions";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ExamQuestion = {
  position: number;
  case_text: string | null;
  stem: string;
  options: string[];
  selected_index: number | null;
  module_number: number;
  module_title: string;
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function useCountdown(expiresAt: string) {
  const end = useMemo(() => new Date(expiresAt).getTime(), [expiresAt]);
  const [left, setLeft] = useState(() => Math.max(0, end - Date.now()));
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, end - Date.now())), 1000);
    return () => clearInterval(t);
  }, [end]);
  return left;
}

function fmt(ms: number) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function ExamRunner({ attemptId, title, expiresAt, questions }: { attemptId: string; title: string; expiresAt: string; questions: ExamQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, number | null>>(() =>
    Object.fromEntries(questions.map((q) => [q.position, q.selected_index])),
  );
  const [current, setCurrent] = useState(0);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "error">("idle");
  const [confirming, setConfirming] = useState(false);
  const [, startTransition] = useTransition();
  const formRef = useRef<HTMLFormElement>(null);
  const autoSubmitted = useRef(false);
  const left = useCountdown(expiresAt);

  const q = questions[current];
  const answered = Object.values(answers).filter((v) => v != null).length;

  useEffect(() => {
    if (left === 0 && !autoSubmitted.current) {
      autoSubmitted.current = true;
      formRef.current?.requestSubmit();
    }
  }, [left]);

  const choose = useCallback(
    (position: number, idx: number) => {
      setAnswers((a) => ({ ...a, [position]: idx }));
      setSaveState("saving");
      startTransition(async () => {
        const res = await saveAnswer(attemptId, position, idx);
        setSaveState(res.ok ? "idle" : "error");
      });
    },
    [attemptId],
  );

  // Atalhos: 1–5 escolhem alternativa, ←/→ navegam.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLElement && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName) && (e.target as HTMLInputElement).type !== "radio") return;
      if (e.key === "ArrowRight") setCurrent((c) => Math.min(questions.length - 1, c + 1));
      if (e.key === "ArrowLeft") setCurrent((c) => Math.max(0, c - 1));
      const n = Number(e.key);
      if (q && n >= 1 && n <= q.options.length) choose(q.position, n - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [q, questions.length, choose]);

  if (!q) return <p className="text-mute">Nenhuma questão encontrada para esta tentativa.</p>;
  const lowTime = left < 5 * 60 * 1000;

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
      <section aria-labelledby="q-title" className="min-w-0">
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="text-sm text-mute">{title}</p>
            <p className="mt-1 font-mono text-xs text-mute-2">M{q.module_number} · {q.module_title}</p>
          </div>
          <p className={cn("font-mono text-2xl tabular-nums", lowTime ? "text-danger" : "text-paper")} aria-live={lowTime ? "polite" : "off"}>
            <span className="sr-only">Tempo restante: </span>{fmt(left)}
          </p>
        </div>

        <h1 id="q-title" className="font-mono text-sm text-sky">Questão {current + 1} de {questions.length}</h1>
        {q.case_text && (
          <p className="mt-4 rounded-md border-l-2 border-gold bg-ink-2 px-4 py-3 text-[15px] leading-relaxed text-[#d6d9de]">{q.case_text}</p>
        )}
        <p className="mt-5 text-xl leading-relaxed text-paper">{q.stem}</p>

        <fieldset className="mt-7 space-y-2.5">
          <legend className="sr-only">Alternativas</legend>
          {q.options.map((opt, i) => {
            const selected = answers[q.position] === i;
            return (
              <label
                key={i}
                className={cn(
                  "flex cursor-pointer items-start gap-4 rounded-lg border px-4 py-3.5 transition-colors",
                  selected ? "border-sky bg-sky-wash" : "border-line hover:border-line-2 hover:bg-ink-2",
                )}
              >
                <input
                  type="radio"
                  name={`q-${q.position}`}
                  className="sr-only"
                  checked={selected}
                  onChange={() => choose(q.position, i)}
                />
                <span className={cn("grid size-7 shrink-0 place-items-center rounded-md border font-mono text-sm", selected ? "border-sky bg-sky text-ink" : "border-line-2 text-mute")}>
                  {LETTERS[i]}
                </span>
                <span className="pt-0.5 text-[15px] leading-relaxed">{opt}</span>
              </label>
            );
          })}
        </fieldset>

        <div className="mt-8 flex items-center justify-between">
          <Button variant="ghost" onClick={() => setCurrent((c) => Math.max(0, c - 1))} disabled={current === 0}>← Anterior</Button>
          <span className="text-xs text-mute-2" aria-live="polite">
            {saveState === "saving" ? "Salvando…" : saveState === "error" ? "Falha ao salvar. Tente marcar de novo." : "Resposta salva"}
          </span>
          {current < questions.length - 1 ? (
            <Button variant="outline" onClick={() => setCurrent((c) => c + 1)}>Próxima →</Button>
          ) : (
            <Button variant="gold" onClick={() => setConfirming(true)}>Entregar</Button>
          )}
        </div>
      </section>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="mb-3 text-sm text-mute">{answered} de {questions.length} respondidas</p>
        <nav aria-label="Navegar entre questões" className="grid grid-cols-10 gap-1.5 lg:grid-cols-7">
          {questions.map((qq, i) => (
            <button
              key={qq.position}
              type="button"
              onClick={() => setCurrent(i)}
              aria-current={i === current ? "step" : undefined}
              aria-label={`Questão ${i + 1}${answers[qq.position] != null ? ", respondida" : ""}`}
              className={cn(
                "aspect-square rounded-[4px] font-mono text-[11px] tabular-nums transition-colors",
                i === current ? "bg-paper text-ink" : answers[qq.position] != null ? "bg-sky/25 text-sky" : "bg-ink-3 text-mute-2 hover:text-paper",
              )}
            >
              {i + 1}
            </button>
          ))}
        </nav>

        <form ref={formRef} action={submitAttempt} className="mt-6">
          <input type="hidden" name="attemptId" value={attemptId} />
          {confirming ? (
            <div className="rounded-lg border border-gold/40 bg-gold-wash p-4" role="alertdialog" aria-labelledby="confirm-title">
              <p id="confirm-title" className="text-sm text-[#efe3c2]">
                {answered < questions.length ? `Faltam ${questions.length - answered} questões. ` : ""}Entregar agora? Não dá para alterar depois.
              </p>
              <div className="mt-3 flex gap-2">
                <Button type="submit" variant="gold" size="sm">Sim, entregar</Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => setConfirming(false)}>Voltar</Button>
              </div>
            </div>
          ) : (
            <Button type="button" variant="outline" className="w-full" onClick={() => setConfirming(true)}>Entregar simulado</Button>
          )}
        </form>
      </aside>
    </div>
  );
}
