"use client";

import { useActionState } from "react";
import { saveLesson, type AdminState } from "../../actions";
import { Input, Textarea, Label, Select } from "@/components/ui/input";
import { SubmitButton } from "@/components/submit-button";
import type { ModuleOption } from "../../modules";

export type LessonData = { id: string; moduleId: string; code: string; title: string; minutes: number; sort: number; content: string; published: boolean };

export function LessonForm({ modules, initial }: { modules: ModuleOption[]; initial: LessonData | null }) {
  const [state, action] = useActionState<AdminState, FormData>(saveLesson, {});
  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="id" value={initial?.id ?? ""} />
      <div className="grid gap-4 sm:grid-cols-[1fr_110px_110px_110px]">
        <div>
          <Label htmlFor="moduleId">Módulo</Label>
          <Select id="moduleId" name="moduleId" defaultValue={initial?.moduleId} required>
            {modules.map((m) => <option key={m.id} value={m.id}>{m.cert} · M{m.number} {m.title}</option>)}
          </Select>
        </div>
        <div><Label htmlFor="code">Tópico</Label><Input id="code" name="code" maxLength={20} defaultValue={initial?.code} placeholder="2.1" /></div>
        <div><Label htmlFor="sort">Ordem</Label><Input id="sort" name="sort" type="number" min={0} max={1000} defaultValue={initial?.sort ?? 0} /></div>
        <div><Label htmlFor="minutes">Minutos</Label><Input id="minutes" name="minutes" type="number" min={1} max={240} defaultValue={initial?.minutes ?? 10} /></div>
      </div>
      <div><Label htmlFor="title">Título</Label><Input id="title" name="title" required maxLength={200} defaultValue={initial?.title} /></div>
      <div>
        <Label htmlFor="content">Conteúdo (Markdown)</Label>
        <Textarea id="content" name="content" rows={24} maxLength={60000} defaultValue={initial?.content} className="font-mono text-sm" />
        <p className="mt-1.5 text-xs text-mute-2">Use ## para seções, tabelas e &gt; para destaques. HTML é ignorado por segurança.</p>
      </div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="published" defaultChecked={initial?.published ?? true} className="size-4 accent-[#8fd3fe]" /> Publicada
      </label>
      {state.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
      <SubmitButton pendingText="Salvando…">Salvar aula</SubmitButton>
    </form>
  );
}
