-- minhaCPA — esquema principal
-- Princípios: UUID em tudo, RLS em todas as tabelas, gabarito nunca exposto ao aluno,
-- escrita de tentativas apenas via funções (SECURITY DEFINER) que validam dono e prazo.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Perfis
-- ---------------------------------------------------------------------------
create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text not null default '' check (char_length(full_name) <= 120),
  role        text not null default 'aluno' check (role in ('aluno', 'admin')),
  created_at  timestamptz not null default now()
);

-- Cria o perfil automaticamente no cadastro. O papel é SEMPRE 'aluno';
-- o nome vem dos metadados, mas é truncado e nunca define o papel.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120));
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------------
-- Conteúdo
-- ---------------------------------------------------------------------------
create table public.certifications (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique check (slug ~ '^[a-z0-9-]{2,40}$'),
  name            text not null,
  tagline         text not null default '',
  description     text not null default '',
  exam_questions  int  check (exam_questions between 1 and 200),
  exam_minutes    int  check (exam_minutes between 1 and 600),
  pass_pct        numeric(5,2) check (pass_pct between 0 and 100),
  status          text not null default 'em_breve' check (status in ('disponivel', 'em_breve')),
  sort            int  not null default 0,
  created_at      timestamptz not null default now()
);

create table public.modules (
  id                uuid primary key default gen_random_uuid(),
  certification_id  uuid not null references public.certifications (id) on delete cascade,
  number            int  not null check (number between 1 and 20),
  title             text not null,
  weight_pct        int  not null check (weight_pct between 0 and 100),
  summary           text not null default '',
  unique (certification_id, number)
);
create index modules_certification_id_idx on public.modules (certification_id);

create table public.lessons (
  id            uuid primary key default gen_random_uuid(),
  module_id     uuid not null references public.modules (id) on delete cascade,
  sort          int  not null default 0,
  code          text not null default '',          -- ex.: "2.1" (tópico do Programa Detalhado)
  title         text not null,
  content_md    text not null default '' check (char_length(content_md) <= 60000),
  minutes       int  not null default 10 check (minutes between 1 and 240),
  is_published  boolean not null default true,
  updated_at    timestamptz not null default now()
);
create index lessons_module_id_idx on public.lessons (module_id, sort);

create table public.questions (
  id            uuid primary key default gen_random_uuid(),
  module_id     uuid not null references public.modules (id) on delete cascade,
  case_text     text check (char_length(case_text) <= 4000),
  stem          text not null check (char_length(stem) between 5 and 2000),
  options       jsonb not null check (
                  jsonb_typeof(options) = 'array'
                  and jsonb_array_length(options) between 2 and 6
                ),
  difficulty    smallint not null default 2 check (difficulty between 1 and 3),
  is_published  boolean not null default true,
  created_at    timestamptz not null default now()
);
create index questions_module_pub_idx on public.questions (module_id) where is_published;

-- Gabarito separado: nenhuma policy de leitura para alunos.
create table public.question_keys (
  question_id    uuid primary key references public.questions (id) on delete cascade,
  correct_index  smallint not null check (correct_index between 0 and 5),
  explanation    text not null default '' check (char_length(explanation) <= 4000)
);

-- ---------------------------------------------------------------------------
-- Estudo e avaliação
-- ---------------------------------------------------------------------------
create table public.lesson_progress (
  user_id       uuid not null references public.profiles (id) on delete cascade,
  lesson_id     uuid not null references public.lessons (id) on delete cascade,
  completed_at  timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index lesson_progress_lesson_idx on public.lesson_progress (lesson_id);

create table public.attempts (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references public.profiles (id) on delete cascade,
  certification_id  uuid not null references public.certifications (id) on delete cascade,
  module_id         uuid references public.modules (id) on delete set null,
  mode              text not null check (mode in ('simulado', 'modulo')),
  started_at        timestamptz not null default now(),
  expires_at        timestamptz not null,
  submitted_at      timestamptz,
  total             int not null default 0,
  correct           int,
  score_pct         numeric(5,2),
  passed            boolean
);
create index attempts_user_idx on public.attempts (user_id, started_at desc);
create index attempts_certification_idx on public.attempts (certification_id);
create index attempts_module_idx on public.attempts (module_id);

create table public.attempt_questions (
  attempt_id      uuid not null references public.attempts (id) on delete cascade,
  position        int  not null,
  question_id     uuid not null references public.questions (id) on delete restrict, -- preserva histórico
  selected_index  smallint,
  is_correct      boolean,
  primary key (attempt_id, position)
);
create index attempt_questions_question_idx on public.attempt_questions (question_id);
