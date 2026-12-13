-- ZERO LABS / Academy platform extensions
-- Mirrors the Supabase migrations:
-- 20261213150317_academy_study_certificates_admin_dashboard
-- 20261213150343_certificate_public_verification_invoker
-- 20261213150851_certificate_require_distinct_completed_lessons
--
-- Run once in the Supabase SQL editor only when restoring a project that does
-- not already contain these objects. Live project zzteqqeidiznjvjvpimy has
-- already received these migrations.

begin;

create table if not exists public.academy_bookmarks (
  bookmark_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  lesson_id text not null references public.academy_lessons(lesson_id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, course_id, lesson_id)
);
create table if not exists public.academy_notes (
  note_id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  lesson_id text not null references public.academy_lessons(lesson_id) on delete cascade,
  note text not null check (char_length(note) <= 5000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id, course_id, lesson_id)
);
create index if not exists academy_bookmarks_user_created_idx
  on public.academy_bookmarks(user_id, created_at desc);
create index if not exists academy_notes_user_updated_idx
  on public.academy_notes(user_id, updated_at desc);

alter table public.academy_bookmarks enable row level security;
alter table public.academy_notes enable row level security;
revoke all on table public.academy_bookmarks from public, anon, authenticated;
revoke all on table public.academy_notes from public, anon, authenticated;
grant select, insert, delete on table public.academy_bookmarks to authenticated;
grant select, insert, update, delete on table public.academy_notes to authenticated;

drop policy if exists academy_bookmarks_read_own on public.academy_bookmarks;
create policy academy_bookmarks_read_own on public.academy_bookmarks
 for select to authenticated using (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
  and exists (
    select 1 from public.academy_lessons l
    where l.lesson_id = academy_bookmarks.lesson_id
      and l.course_id = academy_bookmarks.course_id
  )
);
drop policy if exists academy_bookmarks_insert_own on public.academy_bookmarks;
create policy academy_bookmarks_insert_own on public.academy_bookmarks
 for insert to authenticated with check (
  (select auth.uid()) = user_id
  and coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false) = false
  and (select app_private.has_academy_course_access(course_id))
  and exists (
    select 1 from public.academy_lessons l
    where l.lesson_id = academy_bookmarks.lesson_id
      and l.course_id = academy_bookmarks.course_id
  )
);
drop policy if exists academy_bookmarks_delete_own on public.academy_bookmarks;
create policy academy_bookmarks_delete_own on public.academy_bookmarks
 for delete to authenticated using (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
);

drop policy if exists academy_notes_read_own on public.academy_notes;
create policy academy_notes_read_own on public.academy_notes
 for select to authenticated using (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
  and exists (
    select 1 from public.academy_lessons l
    where l.lesson_id = academy_notes.lesson_id
      and l.course_id = academy_notes.course_id
  )
);
drop policy if exists academy_notes_insert_own on public.academy_notes;
create policy academy_notes_insert_own on public.academy_notes
 for insert to authenticated with check (
  (select auth.uid()) = user_id
  and coalesce(((select auth.jwt())->>'is_anonymous')::boolean, false) = false
  and (select app_private.has_academy_course_access(course_id))
  and exists (
    select 1 from public.academy_lessons l
    where l.lesson_id = academy_notes.lesson_id
      and l.course_id = academy_notes.course_id
  )
);
drop policy if exists academy_notes_update_own on public.academy_notes;
create policy academy_notes_update_own on public.academy_notes
 for update to authenticated using (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
) with check (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
  and exists (
    select 1 from public.academy_lessons l
    where l.lesson_id = academy_notes.lesson_id
      and l.course_id = academy_notes.course_id
  )
);
drop policy if exists academy_notes_delete_own on public.academy_notes;
create policy academy_notes_delete_own on public.academy_notes
 for delete to authenticated using (
  (select auth.uid()) = user_id
  and (select app_private.has_academy_course_access(course_id))
);

create table if not exists app_private.academy_certificates (
  certificate_id uuid primary key default gen_random_uuid(),
  verification_code text not null unique,
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  holder_name text not null,
  course_title text not null,
  lesson_count integer not null check (lesson_count > 0),
  assessment_score integer not null check (assessment_score >= 0),
  assessment_total integer not null check (
    assessment_total > 0 and assessment_score <= assessment_total
  ),
  issued_at timestamptz not null default now(),
  unique(user_id, course_id),
  check (verification_code ~ '^ZL-[A-F0-9]{20}$')
);
alter table app_private.academy_certificates enable row level security;
revoke all on table app_private.academy_certificates from public, anon, authenticated;
create index if not exists academy_certificates_user_issued_idx
  on app_private.academy_certificates(user_id, issued_at desc);

create or replace function app_private.issue_academy_certificate(p_course_id text)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
  v_user uuid := auth.uid();
  v_course public.academy_courses%rowtype;
  v_completed jsonb;
  v_total_lessons integer;
  v_valid_completed integer;
  v_score integer;
  v_quiz_total integer;
  v_passed boolean;
  v_holder text;
  v_code text;
  v_certificate app_private.academy_certificates%rowtype;
begin
  if v_user is null or coalesce(((auth.jwt())->>'is_anonymous')::boolean, false) then
    raise exception 'A signed-in member account is required';
  end if;
  if not app_private.has_academy_course_access(p_course_id) then
    raise exception 'This account does not have access to the course';
  end if;
  select * into v_course from public.academy_courses c where c.course_id = p_course_id;
  if not found then raise exception 'Course not found'; end if;
  select count(*)::integer into v_total_lessons
    from public.academy_lessons l where l.course_id = p_course_id;
  if v_total_lessons < 1 or v_total_lessons <> v_course.lesson_count then
    raise exception 'The course lesson structure is incomplete';
  end if;
  select p.completed_lessons into v_completed
    from public.academy_progress p
   where p.user_id = v_user and p.course_id = p_course_id;
  if v_completed is null or pg_catalog.jsonb_typeof(v_completed) <> 'array' then
    raise exception 'Complete every lesson before requesting a certificate';
  end if;
  select count(distinct item.lesson_id)::integer into v_valid_completed
    from pg_catalog.jsonb_array_elements_text(v_completed) as item(lesson_id)
   where exists (
     select 1 from public.academy_lessons l
      where l.course_id = p_course_id and l.lesson_id = item.lesson_id
   );
  if pg_catalog.jsonb_array_length(v_completed) <> v_total_lessons
     or v_valid_completed <> v_total_lessons then
    raise exception 'Complete every distinct lesson before requesting a certificate';
  end if;
  select a.score, a.total_questions, a.passed
    into v_score, v_quiz_total, v_passed
    from public.academy_quiz_attempts a
   where a.user_id = v_user and a.course_id = p_course_id
   order by a.submitted_at desc limit 1;
  if not found or v_passed is not true or v_quiz_total < 1 then
    raise exception 'Pass the latest course assessment before requesting a certificate';
  end if;
  select coalesce(nullif(pg_catalog.btrim(p.display_name), ''), 'ZERO LABS Learner')
    into v_holder from public.profiles p where p.id = v_user;
  if v_holder is null then v_holder := 'ZERO LABS Learner'; end if;
  v_code := 'ZL-' || pg_catalog.upper(
    pg_catalog.substr(pg_catalog.replace(gen_random_uuid()::text, '-', ''), 1, 20)
  );
  insert into app_private.academy_certificates(
    verification_code,user_id,course_id,holder_name,course_title,
    lesson_count,assessment_score,assessment_total
  ) values (
    v_code,v_user,p_course_id,v_holder,v_course.title,
    v_total_lessons,v_score,v_quiz_total
  ) on conflict(user_id,course_id) do nothing;
  select * into v_certificate
    from app_private.academy_certificates c
   where c.user_id = v_user and c.course_id = p_course_id;
  return pg_catalog.jsonb_build_object(
    'verification_code',v_certificate.verification_code,
    'holder_name',v_certificate.holder_name,
    'course_title',v_certificate.course_title,
    'lesson_count',v_certificate.lesson_count,
    'assessment_score',v_certificate.assessment_score,
    'assessment_total',v_certificate.assessment_total,
    'issued_at',v_certificate.issued_at
  );
end;
$function$;
revoke all on function app_private.issue_academy_certificate(text) from public, anon;
grant execute on function app_private.issue_academy_certificate(text) to authenticated;

create or replace function public.issue_academy_certificate(p_course_id text)
returns jsonb language sql security invoker set search_path = ''
as $function$ select app_private.issue_academy_certificate(p_course_id); $function$;
revoke all on function public.issue_academy_certificate(text) from public, anon;
grant execute on function public.issue_academy_certificate(text) to authenticated;

-- Public lookups expose only the fields needed to validate a shared record.
create or replace function app_private.verify_academy_certificate(p_code text)
returns table (
  verification_code text, holder_name text, course_title text,
  lesson_count integer, assessment_score integer, assessment_total integer,
  issued_at timestamptz
)
language sql stable security definer set search_path = ''
as $function$
  select c.verification_code, c.holder_name, c.course_title, c.lesson_count,
         c.assessment_score, c.assessment_total, c.issued_at
    from app_private.academy_certificates c
   where p_code ~* '^ZL-[A-F0-9]{20}$'
     and c.verification_code = pg_catalog.upper(pg_catalog.btrim(p_code))
   limit 1;
$function$;
revoke all on function app_private.verify_academy_certificate(text) from public;
grant usage on schema app_private to anon, authenticated;
grant execute on function app_private.verify_academy_certificate(text) to anon, authenticated;

create or replace function public.verify_academy_certificate(p_code text)
returns table (
  verification_code text, holder_name text, course_title text,
  lesson_count integer, assessment_score integer, assessment_total integer,
  issued_at timestamptz
)
language sql stable security invoker set search_path = ''
as $function$ select * from app_private.verify_academy_certificate(p_code); $function$;
revoke all on function public.verify_academy_certificate(text) from public;
grant execute on function public.verify_academy_certificate(text) to anon, authenticated;

create or replace function app_private.get_admin_academy_dashboard()
returns jsonb language plpgsql stable security definer set search_path = ''
as $function$
declare v_result jsonb;
begin
  if auth.uid() is null or not app_private.is_admin() then
    raise exception 'Founder administrator access is required';
  end if;
  select pg_catalog.jsonb_build_object(
    'total_members',(select count(*) from auth.users),
    'new_members_30d',(select count(*) from auth.users u where u.created_at >= now()-interval '30 days'),
    'active_members_30d',(select count(distinct e.user_id) from public.activity_events e where e.created_at >= now()-interval '30 days'),
    'activity_events_7d',(select count(*) from public.activity_events e where e.created_at >= now()-interval '7 days'),
    'courses',(select count(*) from public.academy_courses),
    'premium_courses',(select count(*) from public.academy_courses c where c.is_premium),
    'active_premium_entitlements',(select count(*) from app_private.academy_entitlements e where e.expires_at is null or e.expires_at > now()),
    'pending_purchase_requests',(select count(*) from app_private.academy_purchase_requests r where r.status='pending'),
    'completed_lesson_marks',(select coalesce(sum(pg_catalog.jsonb_array_length(p.completed_lessons)),0) from public.academy_progress p),
    'active_learning_records',(select count(*) from public.academy_progress p),
    'quiz_attempts',(select count(*) from public.academy_quiz_attempts),
    'quiz_passes',(select count(*) from public.academy_quiz_attempts a where a.passed),
    'quiz_pass_rate',(select coalesce(pg_catalog.round(100.0*count(*) filter(where a.passed)/nullif(count(*),0),1),0) from public.academy_quiz_attempts a),
    'certificates_issued',(select count(*) from app_private.academy_certificates)
  ) into v_result;
  return v_result;
end;
$function$;
revoke all on function app_private.get_admin_academy_dashboard() from public, anon;
grant execute on function app_private.get_admin_academy_dashboard() to authenticated;

create or replace function public.get_admin_academy_dashboard()
returns jsonb language sql security invoker set search_path = ''
as $function$ select app_private.get_admin_academy_dashboard(); $function$;
revoke all on function public.get_admin_academy_dashboard() from public, anon;
grant execute on function public.get_admin_academy_dashboard() to authenticated;

commit;
