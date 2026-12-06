-- LGPD: registro do aceite da política, exportação (portabilidade/acesso)
-- e exclusão da conta pelo próprio titular.

alter table public.profiles
  add column if not exists privacy_version     text,
  add column if not exists privacy_accepted_at timestamptz;

-- O aceite vem dos metadados do cadastro; só a versão é lida, a data é do servidor.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_privacy text := left(new.raw_user_meta_data ->> 'privacy_version', 20);
begin
  insert into public.profiles (id, full_name, privacy_version, privacy_accepted_at)
  values (
    new.id,
    left(coalesce(new.raw_user_meta_data ->> 'full_name', ''), 120),
    v_privacy,
    case when v_privacy is not null then now() end
  );
  return new;
end;
$$;

-- Aceite de nova versão da política por quem já tem conta.
create or replace function public.accept_privacy(p_version text)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.profiles
     set privacy_version = left(p_version, 20), privacy_accepted_at = now()
   where id = auth.uid();
$$;

-- Exporta todos os dados pessoais do titular em JSON (art. 18, II e V).
-- Gabarito só aparece para tentativas já entregues, como na tela de resultado.
create or replace function public.export_my_data()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_out jsonb;
begin
  if v_uid is null then
    raise exception 'não autenticado' using errcode = '42501';
  end if;

  select jsonb_build_object(
    'gerado_em', now(),
    'controlador', 'minhaCPA',
    'conta', (
      select jsonb_build_object(
        'id', u.id, 'email', u.email, 'criada_em', u.created_at,
        'email_confirmado_em', u.email_confirmed_at, 'ultimo_acesso', u.last_sign_in_at)
        from auth.users u where u.id = v_uid),
    'perfil', (
      select jsonb_build_object(
        'nome', p.full_name, 'papel', p.role, 'criado_em', p.created_at,
        'politica_privacidade_versao', p.privacy_version,
        'politica_privacidade_aceita_em', p.privacy_accepted_at)
        from public.profiles p where p.id = v_uid),
    'aulas_concluidas', coalesce((
      select jsonb_agg(jsonb_build_object(
               'certificacao', c.slug, 'modulo', m.number, 'topico', l.code,
               'aula', l.title, 'concluida_em', lp.completed_at) order by lp.completed_at)
        from public.lesson_progress lp
        join public.lessons l on l.id = lp.lesson_id
        join public.modules m on m.id = l.module_id
        join public.certifications c on c.id = m.certification_id
       where lp.user_id = v_uid), '[]'::jsonb),
    'tentativas', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', a.id, 'tipo', a.mode, 'certificacao', c.slug, 'modulo', m.number,
               'iniciada_em', a.started_at, 'expira_em', a.expires_at, 'entregue_em', a.submitted_at,
               'questoes', a.total, 'acertos', a.correct, 'nota_pct', a.score_pct, 'aprovado', a.passed,
               'respostas', coalesce((
                 select jsonb_agg(jsonb_build_object(
                          'posicao', aq.position, 'enunciado', q.stem,
                          'alternativa_marcada', aq.selected_index,
                          'alternativa_correta', case when a.submitted_at is not null then k.correct_index end,
                          'acertou', aq.is_correct) order by aq.position)
                   from public.attempt_questions aq
                   join public.questions q on q.id = aq.question_id
                   left join public.question_keys k on k.question_id = q.id
                  where aq.attempt_id = a.id), '[]'::jsonb)
             ) order by a.started_at)
        from public.attempts a
        join public.certifications c on c.id = a.certification_id
        left join public.modules m on m.id = a.module_id
       where a.user_id = v_uid), '[]'::jsonb)
  ) into v_out;

  return v_out;
end;
$$;

-- Exclui a conta do próprio titular (art. 18, VI). O cascade a partir de
-- auth.users apaga perfil, progresso, tentativas e respostas.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
begin
  if v_uid is null then
    raise exception 'não autenticado' using errcode = '42501';
  end if;

  -- Não deixa o sistema sem nenhum administrador.
  if exists (select 1 from public.profiles where id = v_uid and role = 'admin')
     and (select count(*) from public.profiles where role = 'admin') <= 1 then
    raise exception 'último administrador' using errcode = 'P0001';
  end if;

  delete from auth.users where id = v_uid;
end;
$$;

revoke execute on function public.accept_privacy(text), public.export_my_data(), public.delete_my_account()
  from public, anon;
grant execute on function public.accept_privacy(text), public.export_my_data(), public.delete_my_account()
  to authenticated;
