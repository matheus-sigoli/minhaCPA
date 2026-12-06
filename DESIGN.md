# DESIGN — minhaCPA

## Mundo visual
"Caderno de mercado à noite": preto profundo, tipografia editorial de jornal financeiro e números tabulares. Azul-claro é ação; dourado é conquista e é raro de propósito.

## Cores (tokens em `src/app/globals.css`)
| Token | Hex | Uso |
|---|---|---|
| ink / ink-2 / ink-3 | #0a0b0d / #111317 / #181b21 | Fundo, superfície e hover. Um degrau por vez. |
| line / line-2 | #262a32 / #343944 | Divisórias e bordas de campo |
| paper | #eceef1 | Texto principal (16,9:1) |
| mute | #9aa2ae | Texto secundário (7,6:1) |
| mute-2 | #7f8693 | Metadados (≥4,7:1, AA) |
| sky | #8fd3fe | Botão primário, foco, progresso, links |
| gold | #d9b45a | Aprovação, "concluída", destaques editoriais, admin |
| danger / ok | #f08a7e / #8fd3a8 | Erro e acerto na correção |

Regra: o dourado nunca aparece como cor de ação comum. Ele marca que algo foi conquistado.

## Tipografia
- **Newsreader** (display, serifada): títulos, números grandes e o logotipo.
- **IBM Plex Sans** (UI e texto corrido).
- **IBM Plex Mono**: códigos de tópico, contadores, cronômetro e rótulos em caixa alta com tracking 0,18em.

## Componentes
Padrão shadcn/ui (`components.json`): Button (primary, gold, outline, ghost, danger), Input, Textarea, Select, Label, Card, Badge e Progress. Grades com `gap-px` sobre `bg-line` substituem cards empilhados.

## Movimento
- Lottie (`public/lottie`): `aprovado.json` (selo dourado, 1,6 s, roda uma vez) e `carregando.json` (três barras em loop).
- Usa o build "light" do lottie-web, sem eval, compatível com a CSP.
- `prefers-reduced-motion`: as animações param no último quadro e as transições CSS são zeradas.
