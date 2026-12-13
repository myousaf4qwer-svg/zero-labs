-- ZERO LABS / Performance indexes
-- Applied to Supabase project zzteqqeidiznjvjvpimy.

begin;

-- Covers the Academy progress -> course foreign key.
create index if not exists academy_progress_course_id_idx
  on public.academy_progress(course_id);

-- Supports member-scoped activity views and the founder activity console.
create index if not exists activity_events_user_created_idx
  on public.activity_events(user_id, created_at desc);
create index if not exists activity_events_created_idx
  on public.activity_events(created_at desc);

commit;
