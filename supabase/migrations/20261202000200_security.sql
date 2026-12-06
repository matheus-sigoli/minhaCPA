-- minhaCPA — RLS, privilégios e funções de avaliação
-- Regra geral: negar por padrão. Cada acesso é liberado de forma explícita.

alter table public.profiles          enable row level security;
alter table public.certifications    enable row level security;
alter table public.modules           enable row level security;
alter table public.lessons           enable row level security;
alter table public.questions         enable row level security;
alter table public.question_keys     enable row level security;
alter table public.lesson_progress   enable row level security;
alter table public.attempts          enable row level security;
alter table public.attempt_questions enable row level security;

-- Remove privilégios amplos padrão e concede só o necessário.
revoke all on all tables in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

-- ---------------------------------------------------------------------------
-- profiles: cada um lê o próprio; só o nome é editável (papel nunca).
-- ---------------------------------------------------------------------------
grant select on public.profiles to authenticated;
grant update (full_name) on public.profiles to authenticated;

create policy profiles_select_own on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

create policy profiles_update_own on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Catálogo público (landing page): certificações e módulos.
-- ---------------------------------------------------------------------------
grant select on public.certifications, public.modules to anon, authenticated;
grant insert, update, delete on public.certifications, public.modules to authenticated;

create policy certifications_read on public.certifications
  for select to anon, authenticated using (true);
create policy certifications_admin_write on public.certifications
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

create policy modules_read on public.modules
  for select to anon, authenticated using (true);
create policy modules_admin_write on public.modules
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Aulas: só para alunos logados; rascunhos só para admin.
-- ---------------------------------------------------------------------------
grant select, insert, update, delete on public.lessons to authenticated;

create policy lessons_read on public.lessons
  for select to authenticated
  using (is_published or (select public.is_admin()));
create policy lessons_admin_insert on public.lessons
  for insert to authenticated with check ((select public.is_admin()));
create policy lessons_admin_update on public.lessons
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy lessons_admin_delete on public.lessons
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Banco de questões e gabarito: somente admin acessa direto.
-- Alunos recebem questões apenas via get_attempt_questions (sem gabarito).
-- ---------------------------------------------------------------------------
grant select, insert, update, delete on public.questions, public.question_keys to authenticated;

create policy questions_admin_all on public.questions
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy question_keys_admin_all on public.question_keys
  for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------------------
-- Progresso nas aulas: dono apenas.
-- ---------------------------------------------------------------------------
grant select, insert, delete on public.lesson_progress to authenticated;

create policy lesson_progress_own_select on public.lesson_progress
  for select to authenticated using (user_id = (select auth.uid()));
create policy lesson_progress_own_insert on public.lesson_progress
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy lesson_progress_own_delete on public.lesson_progress
  for delete to authenticated using (user_id = (select auth.uid()));

-- ---------------------------------------------------------------------------
-- Tentativas: leitura do próprio histórico; escrita só pelas funções abaixo.
-- ---------------------------------------------------------------------------
grant select on public.attempts to authenticated;

create policy attempts_own_select on public.attempts
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));

-- attempt_questions não recebe GRANT: o aluno nunca lê is_correct antes da hora.

-- ===========================================================================
-- Funções
-- ===========================================================================

-- Inicia simulado completo (p_module_number nulo) ou treino por módulo.
create or replace function public.start_attempt(p_cert_slug text, p_module_number int default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid     uuid := auth.uid();
  v_cert    public.certifications%rowtype;
  v_module  public.modules%rowtype;
  v_attempt uuid;
  v_recent  int;
  v_pos     int := 0;
  v_ids     uuid[] := '{}';
  r         record;
begin
  if v_uid is null then
    raise exception 'não autenticado' using errcode = '28000';
  end if;

  select * into v_cert from public.certifications
   where slug = p_cert_slug and status = 'disponivel';
  if not found then
    raise exception 'certificação indisponível' using errcode = 'P0002';
  end if;

  -- Limite de abuso: no máximo 15 tentativas iniciadas por hora.
  select count(*) into v_recent from public.attempts
   where user_id = v_uid and started_at > now() - interval '1 hour';
  if v_recent >= 15 then
    raise exception 'muitas tentativas, aguarde alguns minutos' using errcode = 'P0001';
  end if;

  if p_module_number is null then
    -- Reaproveita simulado aberto e dentro do prazo.
    select id into v_attempt from public.attempts
     where user_id = v_uid and certification_id = v_cert.id and mode = 'simulado'
       and submitted_at is null and expires_at > now()
     order by started_at desc limit 1;
    if v_attempt is not null then
      return v_attempt;
    end if;

    insert into public.attempts (user_id, certification_id, mode, expires_at)
    values (v_uid, v_cert.id, 'simulado', now() + make_interval(mins => v_cert.exam_minutes))
    returning id into v_attempt;

    -- Sorteio proporcional ao peso de cada módulo no Programa Detalhado.
    for r in
      select m.id, round(v_cert.exam_questions * m.weight_pct / 100.0)::int as n
        from public.modules m
       where m.certification_id = v_cert.id
       order by m.number
    loop
      v_ids := v_ids || array(
        select id from public.questions
         where module_id = r.id and is_published
         order by random() limit r.n);
    end loop;
  else
    select * into v_module from public.modules
     where certification_id = v_cert.id and number = p_module_number;
    if not found then
      raise exception 'módulo inexistente' using errcode = 'P0002';
    end if;

    insert into public.attempts (user_id, certification_id, module_id, mode, expires_at)
    values (v_uid, v_cert.id, v_module.id, 'modulo', now() + interval '30 minutes')
    returning id into v_attempt;

    v_ids := array(
      select id from public.questions
       where module_id = v_module.id and is_published
       order by random() limit 10);
  end if;

  -- Grava em ordem aleatória (módulos misturados, como na prova).
  insert into public.attempt_questions (attempt_id, position, question_id)
  select v_attempt, row_number() over (order by random()), x.qid
    from unnest(v_ids) as x(qid);
  v_pos := coalesce(array_length(v_ids, 1), 0);

  if v_pos = 0 then
    raise exception 'sem questões publicadas' using errcode = 'P0002';
  end if;

  update public.attempts set total = v_pos where id = v_attempt;
  return v_attempt;
end;
$$;

-- Questões de uma tentativa, SEM gabarito, só para o dono.
create or replace function public.get_attempt_questions(p_attempt uuid)
returns table (
  "position"      int,
  case_text       text,
  stem            text,
  options         jsonb,
  selected_index  smallint,
  module_number   int,
  module_title    text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not exists (
    select 1 from public.attempts a
     where a.id = p_attempt and a.user_id = auth.uid()
  ) then
    raise exception 'tentativa não encontrada' using errcode = 'P0002';
  end if;

  return query
    select aq.position, qu.case_text, qu.stem, qu.options, aq.selected_index,
           m.number, m.title
      from public.attempt_questions aq
      join public.questions qu on qu.id = aq.question_id
      join public.modules m on m.id = qu.module_id
     where aq.attempt_id = p_attempt
     order by aq.position;
end;
$$;

-- Salva resposta individual (autosave). Recusa após envio ou fim do prazo.
create or replace function public.save_answer(p_attempt uuid, p_position int, p_selected int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_opts int;
begin
  select jsonb_array_length(qu.options) into v_opts
    from public.attempts a
    join public.attempt_questions aq on aq.attempt_id = a.id
    join public.questions qu on qu.id = aq.question_id
   where a.id = p_attempt
     and a.user_id = auth.uid()
     and a.submitted_at is null
     and a.expires_at + interval '15 seconds' > now()
     and aq.position = p_position;

  if v_opts is null then
    raise exception 'tentativa encerrada ou inválida' using errcode = 'P0001';
  end if;
  if p_selected is not null and (p_selected < 0 or p_selected >= v_opts) then
    raise exception 'alternativa inválida' using errcode = '22023';
  end if;

  update public.attempt_questions
     set selected_index = p_selected
   where attempt_id = p_attempt and position = p_position;
end;
$$;

-- Corrige e encerra. Pode ser chamada após o prazo (corrige o que foi salvo).
create or replace function public.submit_attempt(p_attempt uuid)
returns table (correct int, total int, score_pct numeric, passed boolean)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_attempt public.attempts%rowtype;
  v_pass    numeric;
  v_correct int;
begin
  select * into v_attempt from public.attempts
   where id = p_attempt and user_id = auth.uid()
   for update;
  if not found then
    raise exception 'tentativa não encontrada' using errcode = 'P0002';
  end if;

  if v_attempt.submitted_at is null then
    update public.attempt_questions aq
       set is_correct = (aq.selected_index is not null and aq.selected_index = k.correct_index)
      from public.question_keys k
     where k.question_id = aq.question_id and aq.attempt_id = p_attempt;

    select count(*) filter (where aq.is_correct) into v_correct
      from public.attempt_questions aq where aq.attempt_id = p_attempt;

    select coalesce(c.pass_pct, 70) into v_pass
      from public.certifications c where c.id = v_attempt.certification_id;

    update public.attempts a
       set submitted_at = least(now(), a.expires_at),
           correct      = v_correct,
           score_pct    = round(100.0 * v_correct / greatest(a.total, 1), 2),
           passed       = (100.0 * v_correct / greatest(a.total, 1)) >= v_pass
     where a.id = p_attempt
     returning * into v_attempt;
  end if;

  return query select v_attempt.correct, v_attempt.total, v_attempt.score_pct, v_attempt.passed;
end;
$$;

-- Revisão com gabarito e explicação: só depois de enviada, só para o dono.
create or replace function public.get_attempt_review(p_attempt uuid)
returns table (
  "position"      int,
  case_text       text,
  stem            text,
  options         jsonb,
  selected_index  smallint,
  correct_index   smallint,
  is_correct      boolean,
  explanation     text,
  module_number   int,
  module_title    text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
#variable_conflict use_column
begin
  if not exists (
    select 1 from public.attempts a
     where a.id = p_attempt and a.user_id = auth.uid() and a.submitted_at is not null
  ) then
    raise exception 'revisão indisponível' using errcode = 'P0002';
  end if;

  return query
    select aq.position, qu.case_text, qu.stem, qu.options, aq.selected_index,
           k.correct_index, aq.is_correct, k.explanation, m.number, m.title
      from public.attempt_questions aq
      join public.questions qu on qu.id = aq.question_id
      join public.question_keys k on k.question_id = qu.id
      join public.modules m on m.id = qu.module_id
     where aq.attempt_id = p_attempt
     order by aq.position;
end;
$$;

-- Desempenho por módulo do próprio aluno (painel).
create or replace function public.my_module_stats(p_cert_slug text)
returns table (module_number int, module_title text, answered int, correct int)
language sql
stable
security definer
set search_path = ''
as $$
  select m.number, m.title, coalesce(s.answered, 0)::int, coalesce(s.correct, 0)::int
    from public.modules m
    join public.certifications c on c.id = m.certification_id and c.slug = p_cert_slug
    left join (
      select qu.module_id,
             count(*) as answered,
             count(*) filter (where aq.is_correct) as correct
        from public.attempt_questions aq
        join public.attempts a on a.id = aq.attempt_id and a.user_id = auth.uid()
        join public.questions qu on qu.id = aq.question_id
       where aq.is_correct is not null
       group by qu.module_id
    ) s on s.module_id = m.id
   order by m.number;
$$;

-- Admin: cria/edita questão + gabarito numa transação.
create or replace function public.admin_upsert_question(
  p_id uuid, p_module_id uuid, p_case_text text, p_stem text, p_options jsonb,
  p_correct int, p_explanation text, p_difficulty int, p_published boolean
)
returns uuid
language plpgsql
security invoker            -- roda com as permissões do chamador: RLS de admin se aplica
set search_path = ''
as $$
declare
  v_id uuid;
begin
  if not public.is_admin() then
    raise exception 'acesso negado' using errcode = '42501';
  end if;
  if p_correct < 0 or p_correct >= jsonb_array_length(p_options) then
    raise exception 'gabarito fora das alternativas' using errcode = '22023';
  end if;

  if p_id is null then
    insert into public.questions (module_id, case_text, stem, options, difficulty, is_published)
    values (p_module_id, nullif(p_case_text, ''), p_stem, p_options, p_difficulty, p_published)
    returning id into v_id;
    insert into public.question_keys (question_id, correct_index, explanation)
    values (v_id, p_correct, p_explanation);
  else
    update public.questions
       set module_id = p_module_id, case_text = nullif(p_case_text, ''), stem = p_stem,
           options = p_options, difficulty = p_difficulty, is_published = p_published
     where id = p_id
     returning id into v_id;
    if v_id is null then
      raise exception 'questão não encontrada' using errcode = 'P0002';
    end if;
    insert into public.question_keys (question_id, correct_index, explanation)
    values (v_id, p_correct, p_explanation)
    on conflict (question_id) do update
      set correct_index = excluded.correct_index, explanation = excluded.explanation;
  end if;
  return v_id;
end;
$$;

-- Default privileges por schema não removem o EXECUTE global de PUBLIC:
-- revogamos explicitamente depois de criar as funções.
revoke execute on all functions in schema public from public, anon, authenticated;

grant execute on function
  public.is_admin(),
  public.start_attempt(text, int),
  public.get_attempt_questions(uuid),
  public.save_answer(uuid, int, int),
  public.submit_attempt(uuid),
  public.get_attempt_review(uuid),
  public.my_module_stats(text),
  public.admin_upsert_question(uuid, uuid, text, text, jsonb, int, text, int, boolean)
to authenticated;
