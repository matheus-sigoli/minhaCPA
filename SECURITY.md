# Segurança do minhaCPA

Revisão feita em 02/12/2026 sobre o código deste repositório (Next.js 15.5 + Supabase).

**Sobre "certificações de segurança":** selos como ISO 27001, SOC 2 ou PCI são auditorias da organização e da operação, não algo que um código possa "ter". O que este projeto entrega é a base técnica para isso: os controles do **OWASP Top 10 / ASVS nível 2** e as práticas de **LGPD** (mínimo de dados pessoais, acesso só do titular e exclusão em cascata).

## Como o projeto se protege

| Ameaça | Controle | Onde |
|---|---|---|
| Aluno lê dados de outro aluno (IDOR) | RLS em todas as tabelas, `user_id = auth.uid()`; IDs UUID | `supabase/migrations/*_security.sql` |
| Aluno vê o gabarito antes de responder | Gabarito em `question_keys`, sem policy de leitura para aluno. A tabela `questions` não é legível e as questões chegam só por `get_attempt_questions` (sem resposta) | idem |
| Aluno se promove a admin | Só `full_name` tem `GRANT UPDATE`; o papel vem do banco, nunca dos metadados do cadastro | idem + `handle_new_user` |
| Responder depois do tempo | `save_answer` recusa após `expires_at` (+15 s de tolerância); a correção é feita no banco | `submit_attempt` |
| Acesso a funções sem login | `EXECUTE` revogado de `PUBLIC`/`anon`; cada função checa `auth.uid()` | final do arquivo de segurança |
| Abuso do sorteio | Limite de 15 tentativas por hora por aluno | `start_attempt` |
| Apagar histórico ao excluir questão | FK `on delete restrict`; questão usada é despublicada | schema + `admin/actions.ts` |
| XSS | Escape do React; Markdown sem HTML bruto (`skipHtml`), links só `http(s)` ou `/`; CSP com nonce e `strict-dynamic`, sem `unsafe-eval` em produção | `middleware.ts`, `components/markdown.tsx` |
| Roubo de sessão por script | Cookies de sessão `HttpOnly`, `Secure`, `SameSite=Lax`; sem cliente Supabase no navegador | `lib/supabase/*` |
| CSRF | Server Actions (checagem de Origin pelo Next) + `SameSite=Lax`; nenhum GET altera dados do aluno | — |
| Open redirect | `safeRedirectPath` aceita só caminhos internos (testado com `//`, `/\`, `javascript:`, URL absoluta e `%2F%2F`) | `lib/utils.ts` |
| Clickjacking | `frame-ancestors 'none'` + `X-Frame-Options: DENY` | middleware + `next.config.ts` |
| Enumeração de contas | Mensagens iguais para e-mail existente/inexistente no login, no cadastro e na recuperação | `(auth)/actions.ts` |
| Senhas fracas | Mínimo de 10 e máximo de 128 caracteres, qualquer caractere aceito; hash bcrypt feito pelo Supabase Auth | `lib/validation.ts` |
| Sessões após troca de senha | `signOut({ scope: "others" })` | `updatePassword` |
| Vazamento de segredos | Só a chave publishable no app; sem `service_role`; sem source maps em produção; erros genéricos | `.env.example`, `next.config.ts`, `error.tsx` |
| Área admin | `requireAdmin()` no servidor (responde 404 para não-admin) + RLS/`is_admin()` no banco | `admin/layout.tsx`, `admin/actions.ts` |
| Mass assignment | Campos explícitos e validados com zod em toda escrita | todas as `actions.ts` |
| Dependências vulneráveis | `next ^15.5.29` (security release de 03/11/2026) e `react ^19.2.6` | `package.json` |

## Testes feitos

As migrações e o seed foram aplicados em um PostgreSQL 16 local, com os papéis `anon` e `authenticated` simulados. Resultados:

- O aluno A não lê `questions`, `question_keys` nem `attempt_questions` (retorna 0 linhas ou permissão negada).
- O aluno A não consegue mudar o próprio `role` (permissão negada). Enviar `role: admin` nos metadados do cadastro é ignorado.
- O aluno B não lê, não responde e não entrega a tentativa do aluno A ("tentativa não encontrada").
- A revisão com gabarito só fica disponível depois da entrega. Depois de entregue, `save_answer` é recusado.
- `anon` não executa as funções (permissão negada) e não lê as aulas.
- Um aluno comum chamando `admin_upsert_question` recebe "acesso negado", e um insert direto em `lessons` é bloqueado pela RLS.
- O simulado sorteia 50 questões nos pesos 10/20/15/5, embaralhadas entre os módulos.

O app Next.js não foi compilado aqui porque o ambiente não tinha acesso ao npm. Rode `npm run typecheck` e `npm run build` antes do deploy.

## Security Advisor do Supabase (02/12/2026)

- **"Signed-In Users Can Execute SECURITY DEFINER Function" (7 avisos):** intencional. São as funções do simulado e do painel. Cada uma confere `auth.uid()` e o dono da tentativa antes de agir, e foi testada com dois alunos diferentes.
- **"RLS Enabled No Policy" em `attempt_questions`:** intencional. Sem nenhuma policy, ninguém lê a tabela direto; os dados só saem pelas funções, que escondem o gabarito.

## Itens que dependem da sua configuração (não estão no código)

Configure no painel do Supabase (Authentication):

1. **Confirm email** ligado.
2. **Minimum password length** de 10 e **Leaked password protection** ligado. Este último exige plano Pro.
3. **CAPTCHA (Cloudflare Turnstile)** no cadastro, no login e na recuperação de senha, contra força bruta e contas falsas. Os limites de taxa padrão do Auth ajudam, mas não substituem o CAPTCHA.
4. **Site URL** e **Redirect URLs** apenas com o seu domínio.
5. Templates de e-mail no formato `token_hash` (veja o README).
6. **MFA** para as contas admin.
7. Depois de aplicar as migrações, rodar o **Security Advisor** do Supabase.

## Observações de baixo risco (aceitas)

- **Login CSRF no `/auth/confirm`:** alguém pode enviar a uma vítima um link de confirmação da própria conta e deixá-la logada nessa conta. O impacto é baixo (a vítima estudaria numa conta alheia) e esse é o fluxo padrão do Supabase.
- **Coleta do banco de questões:** um aluno que faz muitas tentativas acaba vendo os gabaritos nas revisões. Isso é inerente a mostrar a correção, e o limite por hora deixa a coleta mais lenta.
- **`style-src 'unsafe-inline'`:** necessário para larguras dinâmicas (barras de progresso) e para o SVG do Lottie. Scripts continuam bloqueados.
