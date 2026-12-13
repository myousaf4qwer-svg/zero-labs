-- ZERO LABS / Multi-question Academy assessments
-- Assessment prompts/options may be read by authenticated members only.
-- Correct answers and explanations remain in app_private; grading is performed server-side.

begin;
alter table public.academy_courses drop constraint if exists academy_courses_level_check;
alter table public.academy_courses add constraint academy_courses_level_check check (level in ('BEGINNER','INTERMEDIATE','ADVANCED','EXPERT'));

create table if not exists public.academy_quiz_questions (
 question_id text primary key,
 course_id text not null references public.academy_courses(course_id) on delete cascade,
 question_order integer not null check (question_order > 0),
 question text not null check (char_length(question) between 10 and 700),
 options jsonb not null check (pg_catalog.jsonb_typeof(options)='array' and pg_catalog.jsonb_array_length(options) between 2 and 6),
 created_at timestamptz not null default pg_catalog.now(),
 unique(course_id,question_order)
);
create table if not exists app_private.academy_quiz_keys (
 question_id text primary key references public.academy_quiz_questions(question_id) on delete cascade,
 correct_index integer not null check (correct_index>=0),
 explanation text not null check (char_length(explanation) between 10 and 1600)
);
alter table app_private.academy_quiz_keys enable row level security;
revoke all on table app_private.academy_quiz_keys from public, anon, authenticated;

create table if not exists public.academy_quiz_attempts (
 attempt_id uuid primary key default pg_catalog.gen_random_uuid(),
 user_id uuid not null references auth.users(id) on delete cascade,
 course_id text not null references public.academy_courses(course_id) on delete cascade,
 score integer not null check (score>=0),
 total_questions integer not null check (total_questions>0),
 passed boolean not null,
 submitted_at timestamptz not null default pg_catalog.now(),
 constraint academy_quiz_attempts_score_bound check (score<=total_questions)
);
create index if not exists academy_quiz_questions_course_order_idx on public.academy_quiz_questions(course_id,question_order);
create index if not exists academy_quiz_attempts_user_course_submitted_idx on public.academy_quiz_attempts(user_id,course_id,submitted_at desc);

alter table public.academy_quiz_questions enable row level security;
alter table public.academy_quiz_attempts enable row level security;
revoke all on table public.academy_quiz_questions from public, anon, authenticated;
revoke all on table public.academy_quiz_attempts from public, anon, authenticated;
grant select on table public.academy_quiz_questions to authenticated;
grant select on table public.academy_quiz_attempts to authenticated;

drop policy if exists academy_quiz_questions_member_read on public.academy_quiz_questions;
create policy academy_quiz_questions_member_read on public.academy_quiz_questions for select to authenticated
using ((select auth.uid()) is not null and ((select auth.jwt())->>'is_anonymous') is distinct from 'true');
drop policy if exists academy_quiz_attempts_read_own on public.academy_quiz_attempts;
create policy academy_quiz_attempts_read_own on public.academy_quiz_attempts for select to authenticated
using ((select auth.uid()) is not null and ((select auth.jwt())->>'is_anonymous') is distinct from 'true' and (select auth.uid())=user_id);

drop policy if exists academy_quizzes_member_read on public.academy_quizzes;
revoke all on table public.academy_quizzes from public, anon, authenticated;

create or replace function app_private.grade_academy_quiz(p_course_id text,p_answers jsonb)
returns jsonb language plpgsql security definer set search_path = ''
as $function$
declare
 v_user uuid:=auth.uid(); v_total integer; v_valid_answers integer; v_score integer:=0;
 v_choice integer; v_correct integer; v_feedback jsonb:='[]'::jsonb; v_question record;
 v_explanation text; v_attempt_id uuid;
begin
 if v_user is null or ((auth.jwt())->>'is_anonymous') is not distinct from 'true' then raise exception 'A signed-in member session is required'; end if;
 if pg_catalog.jsonb_typeof(p_answers) is distinct from 'array' then raise exception 'Answers must be a JSON array'; end if;
 select pg_catalog.count(*) into v_total from public.academy_quiz_questions q where q.course_id=p_course_id;
 if v_total<1 then raise exception 'No assessment is configured for this course'; end if;
 if pg_catalog.jsonb_array_length(p_answers)<>v_total then raise exception 'Submit exactly one answer for every assessment question'; end if;
 select pg_catalog.count(distinct answer.value->>'question_id') into v_valid_answers
 from pg_catalog.jsonb_array_elements(p_answers) as answer(value)
 join public.academy_quiz_questions q on q.question_id=answer.value->>'question_id' and q.course_id=p_course_id
 where (answer.value->>'choice') ~ '^[0-9]+$';
 if v_valid_answers<>v_total then raise exception 'Answers contain a missing, duplicate or invalid question'; end if;
 for v_question in select q.question_id,q.options from public.academy_quiz_questions q where q.course_id=p_course_id order by q.question_order loop
  select (answer.value->>'choice')::integer into v_choice from pg_catalog.jsonb_array_elements(p_answers) as answer(value) where answer.value->>'question_id'=v_question.question_id;
  if v_choice<0 or v_choice>=pg_catalog.jsonb_array_length(v_question.options) then raise exception 'An answer choice is outside the permitted range'; end if;
  select k.correct_index,k.explanation into v_correct,v_explanation from app_private.academy_quiz_keys k where k.question_id=v_question.question_id;
  if not found then raise exception 'Assessment key is incomplete'; end if;
  if v_choice=v_correct then v_score:=v_score+1; end if;
  v_feedback:=v_feedback||pg_catalog.jsonb_build_array(pg_catalog.jsonb_build_object('question_id',v_question.question_id,'correct',(v_choice=v_correct),'correct_index',v_correct,'explanation',v_explanation));
 end loop;
 insert into public.academy_quiz_attempts(user_id,course_id,score,total_questions,passed) values(v_user,p_course_id,v_score,v_total,(v_score*100>=v_total*70)) returning attempt_id into v_attempt_id;
 return pg_catalog.jsonb_build_object('attempt_id',v_attempt_id,'score',v_score,'total',v_total,'percentage',pg_catalog.round((100.0*v_score/v_total)::numeric,1),'passed',(v_score*100>=v_total*70),'pass_mark',70,'feedback',v_feedback);
end;
$function$;
revoke all on function app_private.grade_academy_quiz(text,jsonb) from public, anon;
grant execute on function app_private.grade_academy_quiz(text,jsonb) to authenticated;
create or replace function public.submit_academy_quiz(p_course_id text,p_answers jsonb)
returns jsonb language sql security invoker set search_path = ''
as $function$ select app_private.grade_academy_quiz(p_course_id,p_answers); $function$;
revoke all on function public.submit_academy_quiz(text,jsonb) from public, anon, authenticated;
grant execute on function public.submit_academy_quiz(text,jsonb) to authenticated;
commit;
