// Extrai a seção "## Na prova" de uma aula em Markdown (até o próximo "## " ou o fim).
export function extractExamTips(md: string): string | null {
  const match = md.match(/^##\s+Na prova\s*$/im);
  if (!match || match.index == null) return null;
  const rest = md.slice(match.index + match[0].length);
  const next = rest.search(/^##\s+/m);
  const body = (next === -1 ? rest : rest.slice(0, next)).trim();
  return body || null;
}
