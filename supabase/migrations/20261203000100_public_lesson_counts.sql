-- Contagem pública de aulas publicadas por módulo (só números, nenhum conteúdo).
-- Usada pela home, que visitantes sem login acessam.
create or replace function public.module_lesson_counts()
returns table (module_id uuid, lessons int)
language sql
stable
security definer
set search_path = ''
as $$
  select m.id, count(l.id)::int
    from public.modules m
    left join public.lessons l on l.module_id = m.id and l.is_published
   group by m.id;
$$;

revoke execute on function public.module_lesson_counts() from public;
grant execute on function public.module_lesson_counts() to anon, authenticated;
