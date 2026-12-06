"use client";

import { useActionState, useState } from "react";
import { saveQuestion, type AdminState } from "../../actions";
import { Input, Textarea, Label, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";
import type { ModuleOption } from "../../modules";

export type QuestionData = {
  id: string; moduleId: string; caseText: string; stem: string; options: string[];
  correct: number; explanation: string; difficulty: number; published: boolean;
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

export function QuestionForm({ modules, initial }: { modules: ModuleOption[]; initial: QuestionData | null }) {
  const [state, action] = useActionState<AdminState, FormData>(saveQuestion, {});
  const [count, setCount] = useState(Math.max(4, initial?.options.length ?? 4));
  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="id" value={initial?.id ?? ""} />
      <div className="grid gap-4 sm:grid-cols-[1fr_160px]">
        <div>
          <Label htmlFor="moduleId">Módulo</Label>
          <Select id="moduleId" name="moduleId" defaultValue={initial?.moduleId} required>
            {modules.map((m) => <option key={m.id} value={m.id}>{m.cert} · M{m.number} {m.title}</option>)}
          </Select>
        </div>
        <div>
          <Label htmlFor="difficulty">Dificuldade</Label>
          <Select id="difficulty" name="difficulty" defaultValue={String(initial?.difficulty ?? 2)}>
            <option value="1">Fácil</option><option value="2">Média</option><option value="3">Difícil</option>
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="caseText">Caso (opcional)</Label>
        <Textarea id="caseText" name="caseText" rows={3} maxLength={4000} defaultValue={initial?.caseText} placeholder="Situação do cliente que contextualiza a pergunta" />
      </div>
      <div>
        <Label htmlFor="stem">Enunciado</Label>
        <Textarea id="stem" name="stem" rows={3} required maxLength={2000} defaultValue={initial?.stem} />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium">Alternativas: marque a correta</legend>
        <div className="space-y-2">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <input type="radio" name="correct" value={i} defaultChecked={(initial?.correct ?? 0) === i} aria-label={`Alternativa ${LETTERS[i]} é a correta`} className="size-4 accent-[#d9b45a]" />
              <span className="w-4 font-mono text-sm text-mute">{LETTERS[i]}</span>
              <Input name="option" defaultValue={initial?.options[i] ?? ""} maxLength={500} aria-label={`Alternativa ${LETTERS[i]}`} />
            </div>
          ))}
        </div>
        {count < 6 && <button type="button" onClick={() => setCount((c) => c + 1)} className="mt-2 text-sm text-sky hover:underline">+ alternativa</button>}
      </fieldset>
      <div>
        <Label htmlFor="explanation">Explicação (aparece na correção)</Label>
        <Textarea id="explanation" name="explanation" rows={3} maxLength={4000} defaultValue={initial?.explanation} />
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={initial?.published ?? true} className="size-4 accent-[#8fd3fe]" />
        Publicada (entra no sorteio dos simulados)
      </label>
      {state.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      <SubmitButton pendingText="Salvando…">Salvar questão</SubmitButton>
    </form>
  );
}
