-- ZERO LABS / consent-based site traffic analytics
-- Guest visitors are represented only by random, first-party browser IDs.
-- No IP address, full referrer, device fingerprint or location is stored.

begin;

create table if not exists public.site_visits (
  id bigint generated always as identity primary key,
  visitor_id uuid not null,
  user_id uuid references auth.users(id) on delete set null,
  page_path text not null,
  visit_day date not null,
  created_at timestamptz not null default pg_catalog.now(),
  constraint site_visits_page_path_length
    check (char_length(page_path) between 1 and 240),
  constraint site_visits_zero_labs_path
    check (page_path = '/zero-labs' or page_path like '/zero-labs/%'),
  constraint site_visits_browser_page_day_key
    unique (visitor_id, page_path, visit_day)
);

create index if not exists site_visits_day_created_idx
  on public.site_visits (visit_day, created_at desc);
create index if not exists site_visits_member_day_idx
  on public.site_visits (user_id, visit_day)
  where user_id is not null;

alter table public.site_visits enable row level security;
revoke all on table public.site_visits from public, anon, authenticated;
grant insert (visitor_id, page_path)
  on table public.site_visits to anon, authenticated;

drop policy if exists "Record consented browser visits" on public.site_visits;
create policy "Record consented browser visits"
  on public.site_visits
  for insert
  to anon, authenticated
  with check (
    visitor_id is not null
    and char_length(page_path) between 1 and 240
    and (page_path = '/zero-labs' or page_path like '/zero-labs/%')
  );

create or replace function app_private.prepare_site_visit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $function$
begin
  -- Never trust a browser-supplied member identity or timestamp.
  new.user_id := auth.uid();
  new.created_at := pg_catalog.now();
  new.visit_day := (new.created_at at time zone 'Asia/Karachi')::date;
  return new;
end;
$function$;

revoke all on function app_private.prepare_site_visit()
  from public, anon, authenticated;

drop trigger if exists prepare_site_visit_before_insert on public.site_visits;
create trigger prepare_site_visit_before_insert
  before insert on public.site_visits
  for each row execute function app_private.prepare_site_visit();

create or replace function app_private.get_admin_site_traffic()
returns jsonb
language plpgsql
stable
security definer
set search_path = ''
as $function$
declare
  v_today date := (pg_catalog.now() at time zone 'Asia/Karachi')::date;
  v_result jsonb;
begin
  if auth.uid() is null or not app_private.is_admin() then
    raise exception 'Founder administrator access is required';
  end if;

  select pg_catalog.jsonb_build_object(
    'report_date', v_today,
    'timezone', 'Asia/Karachi',
    'page_entries_today', (
      select pg_catalog.count(*)
      from public.site_visits sv
      where sv.visit_day = v_today
    ),
    'unique_browsers_today', (
      select pg_catalog.count(distinct sv.visitor_id)
      from public.site_visits sv
      where sv.visit_day = v_today
    ),
    'signed_in_members_today', (
      select pg_catalog.count(distinct sv.user_id)
      from public.site_visits sv
      where sv.visit_day = v_today
        and sv.user_id is not null
    ),
    'recent_visits', coalesce((
      select pg_catalog.jsonb_agg(
        pg_catalog.jsonb_build_object(
          'who',
            case
              when rv.user_id is not null
                then coalesce(nullif(pg_catalog.btrim(p.display_name), ''), 'Member account')
              else 'Guest browser · ' || pg_catalog.left(rv.visitor_id::text, 8)
            end,
          'visitor_type',
            case when rv.user_id is not null then 'SIGNED-IN MEMBER' else 'GUEST / BROWSER ID' end,
          'page_path', rv.page_path,
          'visited_at', rv.created_at
        )
        order by rv.created_at desc
      )
      from (
        select sv.visitor_id, sv.user_id, sv.page_path, sv.created_at
        from public.site_visits sv
        where sv.visit_day = v_today
        order by sv.created_at desc
        limit 50
      ) rv
      left join public.profiles p on p.id = rv.user_id
    ), '[]'::jsonb)
  ) into v_result;

  return v_result;
end;
$function$;

revoke all on function app_private.get_admin_site_traffic()
  from public, anon, authenticated;
grant execute on function app_private.get_admin_site_traffic()
  to authenticated;

create or replace function public.get_admin_site_traffic()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $function$
  select app_private.get_admin_site_traffic();
$function$;

revoke all on function public.get_admin_site_traffic()
  from public, anon;
grant execute on function public.get_admin_site_traffic()
  to authenticated;

comment on table public.site_visits is
  'Consent-based first-party traffic records. Guest IDs are random browser identifiers, not verified people.';
comment on column public.site_visits.visitor_id is
  'Random first-party browser UUID created only after analytics consent; not a real-world identity.';
comment on column public.site_visits.visit_day is
  'Calendar day in Asia/Karachi, assigned by a database trigger.';

commit;