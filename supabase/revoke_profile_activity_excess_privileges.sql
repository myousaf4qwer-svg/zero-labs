-- ZERO LABS / Restrict profile and activity table privileges
-- Applied to production on 2026-12-13.
-- Preserve the RLS-based member/admin SELECT model and authenticated activity inserts,
-- while removing table-level powers that bypass row-level security.
begin;
revoke all privileges on table public.profiles, public.activity_events
  from public, anon, authenticated;
grant select on table public.profiles to authenticated;
grant select, insert on table public.activity_events to authenticated;
alter default privileges for role postgres in schema public
  revoke all privileges on tables from anon, authenticated;
commit;
