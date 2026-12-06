# minhaCPA

Plataforma de estudo para as certificações ANBIMA (CPA, C-Pro R e C-Pro I). Tem aulas organizadas pelos tópicos do Programa Detalhado, treino por módulo, simulado completo no formato da prova, painel de desempenho e área admin para cadastrar aulas e questões.

**No ar:** https://minhacpa.vercel.app

**Stack:** Next.js 15.5 (App Router, Server Actions), Supabase (Auth + Postgres com RLS), Tailwind v4 com componentes no padrão shadcn/ui, lottie-web e zod.

## O que já vem pronto

- **CPA completa:** 4 módulos com os pesos oficiais (20/40/30/10), 19 aulas autorais e 58 questões comentadas no estilo de caso de atendimento.
- **Na prova:** toda aula termina com uma seção `## Na prova` (em dourado) com os pontos que mais caem. A página **Revisão** (`/cursos/cpa/revisao`) junta todos eles por módulo.
- **Conta do aluno:** perfil, histórico de simulados e treinos com evolução e acertos por módulo, links úteis (ANBIMA, reguladores, ferramentas) e central de privacidade.
- **LGPD:** Política de Privacidade e Termos de Uso, aceite registrado no cadastro, download dos dados em JSON, exclusão da conta pelo próprio aluno e saída de todos os dispositivos.
- **Simulado:** 50 questões em 2h30, sorteadas por peso e embaralhadas, com salvamento automático. Ao fim do tempo, o simulado é entregue sozinho.
- **Treino por módulo:** 10 questões em 30 minutos.
- **C-Pro R e C-Pro I:** já cadastradas como "em breve". O C-Pro R vem com os módulos e pesos; falta preencher aulas e questões pelo admin.

## Como rodar

O banco já está criado no Supabase: projeto **minhaCPA**, região São Paulo. Ele já tem o esquema, as regras de segurança (RLS) e o conteúdo da CPA. Crie o arquivo `.env.local` na raiz do projeto com a URL e a chave pública (veja `.env.example`):

```
NEXT_PUBLIC_SUPABASE_URL=https://vmcxynhzljidamdtnzvh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_SslkoMC9ekDBiaMDgTIlsw_kVWZMYic
NEXT_PUBLIC_SITE_URL=http://localhost:3000
# opcional: e-mail do encarregado de dados (LGPD), exibido na Política e na Conta
PRIVACY_CONTACT_EMAIL=
```

A chave publishable é pública por design: quem protege os dados são as políticas RLS do banco. Nunca use a `service_role` aqui.

```bash
npm install
npm run dev        # http://localhost:3000
```

### Configurações do painel do Supabase (Authentication)

- **URL Configuration:** em *Site URL*, coloque `http://localhost:3000` enquanto estiver desenvolvendo e o seu domínio quando publicar. Em *Redirect URLs*, adicione `http://localhost:3000/auth/confirm` e `https://seu-dominio/auth/confirm`.
- **Sign In / Providers → Email:** mantenha *Confirm email* ligado e defina o mínimo de senha em 10.
- Os templates de e-mail padrão já funcionam, porque a rota `/auth/confirm` aceita tanto `?code=` quanto `?token_hash=`.
- Recomendado: ligar o CAPTCHA (Turnstile) e a *Leaked password protection*.

### Tornar-se admin

Crie sua conta pelo site e confirme o e-mail. Depois, no **SQL Editor** do Supabase, rode:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'seu@email.com');
```

Não existe nenhuma forma de virar admin pela interface, de propósito.

### Deploy (Vercel)

Importe o projeto e cadastre as variáveis acima. Em `NEXT_PUBLIC_SITE_URL`, use o domínio final.

### Plano gratuito do Supabase

- A conta tem limite de **2 projetos ativos**. O MyGrana foi pausado para abrir espaço; para reativá-lo, pause outro projeto antes.
- Projetos gratuitos são pausados depois de **1 semana sem uso**. Basta reativar pelo painel.

## Estrutura

```
supabase/migrations   esquema, RLS, funções (sorteio, correção, revisão) e LGPD (exportar/excluir)
supabase/seed         catálogo, aulas e questões da CPA (já aplicados no projeto)
src/middleware.ts     CSP com nonce, renovação de sessão, proteção de rotas
src/app/(auth)        entrar, cadastro, recuperar senha
src/app/(app)         painel, cursos/aulas, revisão, simulados, conta, admin
src/app/privacidade   Política de Privacidade (pública); src/app/termos: Termos de Uso
src/lib/site.ts       versão da política e links úteis
public/lottie         animação do selo de aprovação
```

### Arquivos antigos (versão SQLite)

Não fazem parte do repositório. Se ainda estiverem na sua pasta local, pode apagar: `scripts/`, `src/lib/db/`, `src/lib/data.ts` e `src/lib/password.ts`.

## Conteúdo

A estrutura de módulos e pesos segue o **Programa Detalhado da CPA** (ANBIMA, vigência a partir de 01/01/2026). Os tópicos foram cruzados com os materiais públicos da TopInvest. Aulas e questões foram **escritas do zero**: nada foi copiado das fontes. Regras de tributação e de regulação mudam, então revise o conteúdo com o Programa Detalhado vigente no ANBIMA Edu antes de cada ciclo de provas.

O minhaCPA é um projeto independente, sem vínculo com a ANBIMA ou com a TopInvest.
