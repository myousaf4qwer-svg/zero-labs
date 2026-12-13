# ZERO LABS / Private Academy database

The Academy front end is hosted on GitHub Pages. Supabase Auth provides member sessions. Lesson content, assessment questions and answer keys are stored in Supabase, not in the public JavaScript bundle.

## Live project status

The production Supabase project currently contains:
- 18 Academy tracks: 3 beginner, 3 intermediate, 8 advanced and 4 expert
- 96 private lessons
- 126 assessment questions and 126 private answer keys
- Account-owned lesson progress and quiz-attempt tables
- Row Level Security on every exposed Academy table
- Server-side grading with a 70% pass threshold

The new advanced/expert track material and assessment data were inserted directly into the Supabase project. Question prompts/options are member-only. Correct answers and explanations remain in the non-exposed `app_private.academy_quiz_keys` table.

## Expanded specialist curriculum

The six additional tracks are:
- **Advanced:** Identity & Access Management Engineering; Mobile Application Security Engineering; Container & Kubernetes Security; Malware Analysis & Defensive Triage.
- **Expert:** AI & Machine Learning Security; Cybersecurity Governance, Risk & Compliance.

Each new specialist track contains six lessons and eight assessment questions. Malware analysis content is limited to safe handling, isolated defensive analysis, detection and reporting.

## Database files

- [academy_private_schema.sql](./academy_private_schema.sql) — original Academy tables, indexes, grants and RLS policies.
- [advanced_academy_assessments.sql](./advanced_academy_assessments.sql) — incremental schema for question banks, private answer keys, member-owned attempts and server-side grading. It contains no question content or answer keys.
- [harden_existing_auth_functions.sql](./harden_existing_auth_functions.sql) — restricts internal trigger functions, moves the admin-check helper out of the exposed public schema, and consolidates member/admin read policies.
- [index_academy_and_activity_foreign_keys.sql](./index_academy_and_activity_foreign_keys.sql) — indexes foreign keys and recent-activity query paths.

The live project has already had these changes applied. Do not rerun migrations against production unless you understand the change and have a current backup.

## Access model

- Anonymous users have no SELECT grant on Academy lesson or assessment prompt tables.
- Authenticated, non-anonymous members can read course lessons and assessment question/options.
- Correct answers and explanations are in the internal `app_private` schema, with no table privileges granted to `anon` or `authenticated`.
- `public.submit_academy_quiz` is executable only by authenticated members. It validates the submitted question set, grades against the internal answer key and saves the database-calculated result.
- Members can read only their own quiz-attempt history; they cannot directly insert or edit attempt rows.
- A member can read, create and update only their own `academy_progress` row.
- Progress writes are checked against actual lesson IDs for the selected course.
- The older answer-bearing `academy_quizzes` table has had browser-role SELECT privileges and its member-read policy revoked.
- The internal admin helper is in the unexposed `app_private` schema; trigger functions are not callable as public client RPC endpoints.

Course metadata is mirrored in the public JavaScript because it is displayed on the public Academy catalogue. Protected lesson content and answer keys are not embedded there. Never put a service-role key in browser JavaScript.

## Verification performed

- Confirmed 18 course rows, 96 lesson rows and 126 question rows, with matching private answer keys.
- Confirmed anonymous access is not granted to private answer keys or the quiz submission RPC.
- Confirmed authenticated members are allowed to submit a quiz while direct SELECT access to private answer keys remains denied.
- Simulated an authenticated member submission through the grading function and verified that the attempt was visible to that member. The test transaction was rolled back, leaving no test attempt.
- Verified each course has the expected number of lessons and assessment questions.
- Ran Supabase security, performance and health checks after the changes.

A real browser sign-in and lesson-completion flow still needs a human end-to-end check. Automated source and database checks do not prove the complete browser UX.

## Auth plan limitation

The live Supabase project is currently on the **Free** plan. Supabase's current project advisor still reports leaked-password protection as disabled. This cannot be fixed with a SQL migration. Review the project's plan and Auth password-security settings before considering an upgrade. Keep email confirmation enabled.

Do not run destructive tests against real user data.
