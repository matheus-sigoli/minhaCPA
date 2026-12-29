-- Modelo da prova 2026 (ANBIMA): CPA com 50 questões em 2h30, sendo 40 de múltipla escolha contextualizada
-- e 10 de decisão (cases e questões interativas, em que a escolha muda o passo seguinte). C-Pro R: 45 (30 + 15).
-- Fontes: notícia ANBIMA "Definidas as estruturas das provas", Guia de elaboração de questões ANBIMA,
-- Caderno de questões CPA (ANBIMA) e guias da TopInvest.

-- ---------------------------------------------------------------------------
-- Questões: formato, grupo (case/interativa), código do Programa Detalhado e nível cognitivo
-- ---------------------------------------------------------------------------
alter table public.questions
  add column kind       text not null default 'multipla' check (kind in ('multipla', 'caso', 'interativa')),
  add column group_id   uuid,
  add column group_pos  smallint check (group_pos between 1 and 10),
  add column pd_code    text not null default '' check (char_length(pd_code) <= 20),
  add column cognitive  text not null default 'aplicacao' check (cognitive in ('compreensao', 'aplicacao', 'analise')),
  -- interativa: a mensagem do cliente neste passo depende da resposta do passo anterior (índice = alternativa escolhida)
  add column prompts    jsonb check (prompts is null or (jsonb_typeof(prompts) = 'array' and jsonb_array_length(prompts) between 2 and 6)),
  add constraint questions_group_chk check ((kind = 'multipla') = (group_id is null) and (group_id is null) = (group_pos is null));
create index questions_group_idx on public.questions (group_id, group_pos) where group_id is not null;
create unique index questions_group_pos_uq on public.questions (group_id, group_pos) where group_id is not null;

-- Interativa: cada alternativa tem uma avaliação (melhor, boa, razoável, abaixo do ideal) e um porquê.
alter table public.question_keys
  add column ratings jsonb check (ratings is null or jsonb_typeof(ratings) = 'array'),
  add column notes   jsonb check (notes is null or jsonb_typeof(notes) = 'array');

-- Quantas questões de decisão (cases + interativas) cada prova tem.
alter table public.certifications
  add column exam_decision int not null default 0 check (exam_decision between 0 and 100);

update public.certifications set exam_questions = 50, exam_minutes = 150, pass_pct = 70, exam_decision = 10 where slug = 'cpa';
update public.certifications set exam_questions = 45, exam_minutes = 150, pass_pct = 71.11, exam_decision = 15 where slug = 'c-pro-r';
update public.certifications set exam_questions = 40, exam_minutes = 150 where slug = 'c-pro-i';

-- Vídeos de apoio por aula: [{title, url, channel, minutes?}]
alter table public.lessons
  add column videos jsonb not null default '[]' check (jsonb_typeof(videos) = 'array' and jsonb_array_length(videos) <= 8);

-- ---------------------------------------------------------------------------
-- Sorteio: simulado = decisão (grupos inteiros) + múltipla escolha pelo peso de cada módulo
-- ---------------------------------------------------------------------------
create or replace function public.start_attempt(p_cert_slug text, p_module_number int default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid      uuid := auth.uid();
  v_cert     public.certifications%rowtype;
  v_module   public.modules%rowtype;
  v_attempt  uuid;
  v_recent   int;
  v_total    int;
  v_dec      int := 0;
  v_mc       int;
  g          record;
  r          record;
begin
  if v_uid is null then
    raise exception 'não autenticado' using errcode = '28000';
  end if;

  select * into v_cert from public.certifications
   where slug = p_cert_slug and status = 'disponivel';
  if not found then
    raise exception 'certificação indisponível' using errcode = 'P0002';
  end if;

  select count(*) into v_recent from public.attempts
   where user_id = v_uid and started_at > now() - interval '1 hour';
  if v_recent >= 15 then
    raise exception 'muitas tentativas, aguarde alguns minutos' using errcode = 'P0001';
  end if;

  -- (questão, chave de ordem, passo no grupo): os passos de um grupo ficam juntos e em ordem
  create temp table if not exists pg_temp._sorteio (qid uuid, k double precision, gp smallint) on commit drop;
  truncate pg_temp._sorteio;

  if p_module_number is null then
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

    -- Questões de decisão: grupos inteiros, sorteados, até completar exam_decision.
    for g in
      select q.group_id, count(*)::int as n, random() as k
        from public.questions q
        join public.modules m on m.id = q.module_id
       where m.certification_id = v_cert.id and q.is_published and q.group_id is not null
       group by q.group_id
       order by random()
    loop
      exit when v_dec >= v_cert.exam_decision;
      if v_dec + g.n <= v_cert.exam_decision then
        insert into pg_temp._sorteio select q.id, g.k, q.group_pos from public.questions q where q.group_id = g.group_id;
        v_dec := v_dec + g.n;
      end if;
    end loop;

    -- Múltipla escolha contextualizada: o resto, pelo peso de cada módulo.
    v_mc := coalesce(v_cert.exam_questions, 50) - v_dec;
    for r in
      select m.id, round(v_mc * m.weight_pct / 100.0)::int as n
        from public.modules m
       where m.certification_id = v_cert.id
       order by m.number
    loop
      insert into pg_temp._sorteio
      select id, random(), 0 from public.questions
       where module_id = r.id and is_published and kind = 'multipla'
       order by random() limit r.n;
    end loop;
  else
    select * into v_module from public.modules
     where certification_id = v_cert.id and number = p_module_number;
    if not found then
      raise exception 'módulo inexistente' using errcode = 'P0002';
    end if;

    insert into public.attempts (user_id, certification_id, module_id, mode, expires_at)
    values (v_uid, v_cert.id, v_module.id, 'modulo', now() + interval '40 minutes')
    returning id into v_attempt;

    -- Treino do módulo: um case ou interativa do módulo (se houver) e múltipla escolha até 10.
    select q.group_id, count(*)::int as n into g
      from public.questions q
     where q.module_id = v_module.id and q.is_published and q.group_id is not null
     group by q.group_id order by random() limit 1;
    if g.group_id is not null then
      insert into pg_temp._sorteio select q.id, random(), q.group_pos from public.questions q where q.group_id = g.group_id;
      v_dec := g.n;
    end if;
    insert into pg_temp._sorteio
    select id, random(), 0 from public.questions
     where module_id = v_module.id and is_published and kind = 'multipla'
     order by random() limit greatest(0, 10 - v_dec);
  end if;

  insert into public.attempt_questions (attempt_id, position, question_id)
  select v_attempt, row_number() over (order by k, gp), qid from pg_temp._sorteio;
  get diagnostics v_total = row_count;

  if v_total = 0 then
    raise exception 'sem questões publicadas' using errcode = 'P0002';
  end if;

  update public.attempts set total = v_total where id = v_attempt;
  return v_attempt;
end;
$$;

-- Questões da tentativa, sem gabarito, só para o dono.
drop function if exists public.get_attempt_questions(uuid);
create function public.get_attempt_questions(p_attempt uuid)
returns table (
  "position"      int,
  case_text       text,
  stem            text,
  options         jsonb,
  selected_index  smallint,
  module_number   int,
  module_title    text,
  kind            text,
  group_id        uuid,
  group_pos       smallint,
  prompts         jsonb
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
           m.number, m.title, qu.kind, qu.group_id, qu.group_pos, qu.prompts
      from public.attempt_questions aq
      join public.questions qu on qu.id = aq.question_id
      join public.modules m on m.id = qu.module_id
     where aq.attempt_id = p_attempt
     order by aq.position;
end;
$$;

-- Autosave. Na interativa, cada passo só abre depois do anterior e fica fixo quando o seguinte é respondido.
create or replace function public.save_answer(p_attempt uuid, p_position int, p_selected int)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_opts  int;
  v_kind  text;
  v_group uuid;
  v_gpos  smallint;
begin
  select jsonb_array_length(qu.options), qu.kind, qu.group_id, qu.group_pos
    into v_opts, v_kind, v_group, v_gpos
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

  if v_kind = 'interativa' then
    if exists (
      select 1 from public.attempt_questions aq join public.questions qu on qu.id = aq.question_id
       where aq.attempt_id = p_attempt and qu.group_id = v_group
         and ((qu.group_pos < v_gpos and aq.selected_index is null)
           or (qu.group_pos > v_gpos and aq.selected_index is not null))
    ) then
      raise exception 'responda os passos da conversa em ordem' using errcode = 'P0001';
    end if;
  end if;

  update public.attempt_questions
     set selected_index = p_selected
   where attempt_id = p_attempt and position = p_position;
end;
$$;

-- Revisão com gabarito, avaliação de cada alternativa e explicação.
drop function if exists public.get_attempt_review(uuid);
create function public.get_attempt_review(p_attempt uuid)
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
  module_title    text,
  kind            text,
  group_id        uuid,
  group_pos       smallint,
  prompts         jsonb,
  ratings         jsonb,
  notes           jsonb,
  pd_code         text,
  cognitive       text,
  difficulty      smallint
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
           k.correct_index, aq.is_correct, k.explanation, m.number, m.title,
           qu.kind, qu.group_id, qu.group_pos, qu.prompts, k.ratings, k.notes, qu.pd_code, qu.cognitive, qu.difficulty
      from public.attempt_questions aq
      join public.questions qu on qu.id = aq.question_id
      join public.question_keys k on k.question_id = qu.id
      join public.modules m on m.id = qu.module_id
     where aq.attempt_id = p_attempt
     order by aq.position;
end;
$$;

revoke all on function public.start_attempt(text, int) from public, anon;
revoke all on function public.get_attempt_questions(uuid) from public, anon;
revoke all on function public.save_answer(uuid, int, int) from public, anon;
revoke all on function public.get_attempt_review(uuid) from public, anon;
grant execute on function public.start_attempt(text, int) to authenticated;
grant execute on function public.get_attempt_questions(uuid) to authenticated;
grant execute on function public.save_answer(uuid, int, int) to authenticated;
grant execute on function public.get_attempt_review(uuid) to authenticated;
