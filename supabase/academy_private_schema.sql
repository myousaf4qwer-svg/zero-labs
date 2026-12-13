-- ZERO LABS / Private Academy schema
-- Apply this file in the Supabase SQL Editor for project zzteqqeidiznjvjvpimy.
-- This migration intentionally contains NO lesson or quiz answers. Course content
-- must be seeded directly into the private database, never committed to this public repo.

begin;

create table if not exists public.academy_courses (
  course_id text primary key,
  title text not null,
  level text not null check (level in ('BEGINNER','INTERMEDIATE')),
  estimated_time text not null,
  lesson_count integer not null check (lesson_count > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.academy_lessons (
  lesson_id text primary key,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  lesson_order integer not null check (lesson_order > 0),
  title text not null check (char_length(title) between 3 and 160),
  content jsonb not null check (pg_catalog.jsonb_typeof(content) = 'array'),
  practice text not null check (char_length(practice) between 3 and 2000),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (course_id, lesson_order)
);

create table if not exists public.academy_quizzes (
  course_id text primary key references public.academy_courses(course_id) on delete cascade,
  question text not null check (char_length(question) between 5 and 500),
  options jsonb not null check (
    pg_catalog.jsonb_typeof(options) = 'array'
    and pg_catalog.jsonb_array_length(options) between 2 and 6
  ),
  correct_index integer not null check (
    correct_index >= 0 and correct_index < pg_catalog.jsonb_array_length(options)
  ),
  explanation text not null check (char_length(explanation) between 3 and 1200),
  updated_at timestamptz not null default now()
);

create table if not exists public.academy_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null references public.academy_courses(course_id) on delete cascade,
  completed_lessons jsonb not null default '[]'::jsonb
    check (pg_catalog.jsonb_typeof(completed_lessons) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, course_id)
);

create index if not exists academy_lessons_course_order_idx
  on public.academy_lessons(course_id, lesson_order);
create index if not exists academy_progress_user_updated_idx
  on public.academy_progress(user_id, updated_at desc);

-- Every completion must refer to a real lesson in this course, without duplicates.
-- SECURITY INVOKER keeps validation within the caller's table grants and RLS policies.
create or replace function public.validate_academy_progress()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
declare
  distinct_count integer;
  invalid_count integer;
begin
  if pg_catalog.jsonb_typeof(new.completed_lessons) is distinct from 'array' then
    raise exception 'completed_lessons must be a JSON array';
  end if;

  select count(distinct submitted.lesson_id)
    into distinct_count
    from pg_catalog.jsonb_array_elements_text(new.completed_lessons) as submitted(lesson_id);

  if distinct_count <> pg_catalog.jsonb_array_length(new.completed_lessons) then
    raise exception 'completed_lessons cannot contain duplicate lesson IDs';
  end if;

  select count(*)
    into invalid_count
    from pg_catalog.jsonb_array_elements_text(new.completed_lessons) as submitted(lesson_id)
    left join public.academy_lessons as lesson
      on lesson.lesson_id = submitted.lesson_id
     and lesson.course_id = new.course_id
   where lesson.lesson_id is null;

  if invalid_count > 0 then
    raise exception 'Progress contains a lesson that does not belong to this course';
  end if;

  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.validate_academy_progress() from public, anon, authenticated;

drop trigger if exists academy_progress_validate on public.academy_progress;
create trigger academy_progress_validate
before insert or update on public.academy_progress
for each row execute function public.validate_academy_progress();

-- Enable RLS and default-deny access to the internal course catalogue.
alter table public.academy_courses enable row level security;
alter table public.academy_lessons enable row level security;
alter table public.academy_quizzes enable row level security;
alter table public.academy_progress enable row level security;

grant usage on schema public to authenticated;
revoke all on table public.academy_courses from public, anon, authenticated;
revoke all on table public.academy_lessons from public, anon, authenticated;
revoke all on table public.academy_quizzes from public, anon, authenticated;
revoke all on table public.academy_progress from public, anon, authenticated;

grant select on table public.academy_lessons, public.academy_quizzes to authenticated;
grant select, insert, update on table public.academy_progress to authenticated;

drop policy if exists academy_lessons_member_read on public.academy_lessons;
create policy academy_lessons_member_read
  on public.academy_lessons
  for select to authenticated
  using (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
  );

drop policy if exists academy_quizzes_member_read on public.academy_quizzes;
create policy academy_quizzes_member_read
  on public.academy_quizzes
  for select to authenticated
  using (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
  );

drop policy if exists academy_progress_read_own on public.academy_progress;
create policy academy_progress_read_own
  on public.academy_progress
  for select to authenticated
  using (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
    and (select auth.uid()) = user_id
  );

drop policy if exists academy_progress_insert_own on public.academy_progress;
create policy academy_progress_insert_own
  on public.academy_progress
  for insert to authenticated
  with check (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
    and (select auth.uid()) = user_id
  );

drop policy if exists academy_progress_update_own on public.academy_progress;
create policy academy_progress_update_own
  on public.academy_progress
  for update to authenticated
  using (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
    and (select auth.uid()) = user_id
  )
  with check (
    (select auth.uid()) is not null
    and ((select auth.jwt())->>'is_anonymous') is distinct from 'true'
    and (select auth.uid()) = user_id
  );

-- These public catalogue fields are already displayed on the public Academy page.
insert into public.academy_courses (course_id, title, level, estimated_time, lesson_count)
values
  ('foundations', 'Cybersecurity Foundations', 'BEGINNER', '3–4 HOURS', 4),
  ('linux', 'Linux for Security Beginners', 'BEGINNER', '4–5 HOURS', 4),
  ('networking', 'Networking Essentials', 'BEGINNER', '4–5 HOURS', 4),
  ('web', 'Web Security Fundamentals', 'INTERMEDIATE', '5–6 HOURS', 4),
  ('forensics', 'Digital Forensics Basics', 'INTERMEDIATE', '4–5 HOURS', 4),
  ('osint', 'OSINT & Digital Footprint', 'INTERMEDIATE', '3–4 HOURS', 4)
on conflict (course_id) do update
set title = excluded.title,
    level = excluded.level,
    estimated_time = excluded.estimated_time,
    lesson_count = excluded.lesson_count;

commit;

-- Verification: the four Academy tables should exist; lessons and quizzes remain
-- empty until seeded privately. Do not add lesson text or answer keys to GitHub.
