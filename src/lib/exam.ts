// Modelo da prova 2026: múltipla escolha contextualizada, estudo de caso e questão interativa.
export type QuestionKind = "multipla" | "caso" | "interativa";

export const KIND_LABEL: Record<QuestionKind, string> = {
  multipla: "Múltipla escolha",
  caso: "Estudo de caso",
  interativa: "Questão interativa",
};

export const RATING_LABEL: Record<string, string> = {
  melhor: "Melhor escolha",
  boa: "Boa escolha",
  razoavel: "Escolha razoável",
  abaixo: "Abaixo do ideal",
};

/** Na interativa, a mensagem do cliente depende da resposta dada no passo anterior. */
export function clientMessage(q: { kind: QuestionKind; prompts: string[] | null; stem: string }, prevSelected: number | null | undefined) {
  if (q.kind === "interativa" && q.prompts && prevSelected != null) return q.prompts[prevSelected] ?? q.stem;
  return q.stem;
}

/** O texto do case começa com o título, separado do cenário por uma linha em branco. */
export function splitCase(text: string | null) {
  if (!text) return { title: null as string | null, body: null as string | null };
  const [first, ...rest] = text.split(/\n\s*\n/);
  return rest.length ? { title: first, body: rest.join("\n\n") } : { title: null, body: text };
}
