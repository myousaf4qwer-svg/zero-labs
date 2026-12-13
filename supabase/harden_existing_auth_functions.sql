-- ZERO LABS / Existing authentication and admin policy hardening
-- Applied to Supabase project zzteqqeidiznjvjvpimy.
-- This file contains schema/security DDL only; no secrets or private course content.

begin;

create schema if not exists app_private;
revoke all on schema app_private from public, anon;
grant usage on schema app_private to authenticated;

create or replace function app_private.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
  select exists (
    select 1
    from public.profiles
    where id = (select auth.uid())
      and role = 'admin'
  );
$function$;

revoke all on function app_private.is_admin() from public, anon;
grant execute on function app_private.is_admin() to authenticated;
revoke all on function public.is_admin() from public, anon, authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;
revoke all on function public.rls_auto_enable() from public, anon, authenticated;

drop policy if exists "Admins read all activity" on public.activity_events;
drop policy if exists "Members read own activity" on public.activity_events;
create policy "Members and admins read permitted activity"
  on public.activity_events
  for select to authenticated
  using (
    (select auth.uid()) is not null
    and (
      (select auth.uid()) = user_id
      or (select app_private.is_admin())
    )
  );

drop policy if exists "Admins read all profiles" on public.profiles;
drop policy if exists "Members read own profile" on public.profiles;
create policy "Members and admins read permitted profiles"
  on public.profiles
  for select to authenticated
  using (
    (select auth.uid()) is not null
    and (
      (select auth.uid()) = id
      or (select app_private.is_admin())
    )
  );

commit;
