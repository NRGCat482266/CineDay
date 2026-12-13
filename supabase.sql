-- Run once in Supabase SQL Editor. Only signed-in owners may access their plans.
create table if not exists public.cineday_plans (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plans jsonb not null default '[]'::jsonb check (jsonb_typeof(plans) = 'array'),
  updated_at timestamptz not null default now()
);
alter table public.cineday_plans enable row level security;
revoke all on public.cineday_plans from anon;
grant select, insert, update, delete on public.cineday_plans to authenticated;
drop policy if exists "CineDay owner" on public.cineday_plans;
create policy "CineDay owner" on public.cineday_plans for all to authenticated
using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
