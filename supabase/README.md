# ZERO LABS / Private Academy database

The Academy front end is hosted on GitHub Pages. Lesson text, quiz questions and answer keys are stored in Supabase, not in the public JavaScript bundle.

## Live project status

The production Supabase project has been provisioned:
- 6 Academy tracks
- 24 private lessons
- 6 knowledge checks
- Row Level Security enabled on every Academy table
- Authenticated members can read lessons and quizzes
- Anonymous role has no table grants for lesson or quiz data
- Members can read and update only their own learning progress
- A database trigger rejects duplicate lesson IDs and lesson IDs from another track

The private course rows were inserted directly into the Supabase database. Their content is intentionally not committed to this public repository.

## Database files

- [academy_private_schema.sql](./academy_private_schema.sql) — Academy tables, indexes, grants and RLS policies.
- [harden_existing_auth_functions.sql](./harden_existing_auth_functions.sql) — restricts internal trigger functions, moves the admin-check helper out of the exposed public schema, and consolidates member/admin read policies.
- [index_academy_and_activity_foreign_keys.sql](./index_academy_and_activity_foreign_keys.sql) — indexes foreign keys and recent-activity query paths.

These SQL files document the schema and security setup. Do not rerun migrations against production unless you understand the change and have a current backup.

## Access model

- Anonymous users receive no SELECT grant on `academy_lessons` or `academy_quizzes`.
- Authenticated, non-anonymous members can read lessons and quizzes.
- A member can read, create and update only their own `academy_progress` row.
- Progress writes are checked against actual lesson IDs for the selected course.
- The internal admin helper is in the unexposed `app_private` schema; trigger functions are not callable as public client RPC endpoints.
- Course administration belongs in the trusted Supabase dashboard or a protected server-side environment. Never put a service-role key in browser JavaScript.

## Verification performed

- Confirmed all 6 course catalogue rows, 24 lesson rows and 6 quiz rows exist.
- Simulated an anonymous database request; SELECT on private lesson data was denied by PostgreSQL grants.
- Simulated a normal member session; lesson/quiz reads and a temporary progress upsert passed the database checks. The test transaction was rolled back, leaving no test progress record.
- Confirmed the founder profile has the admin role and the private admin helper is used by RLS.
- Ran Supabase security/performance/health advisors after the changes.

## Auth plan limitation

The live Supabase project is currently on the **Free** plan. Supabase documents leaked-password protection as available on the Pro plan and above. The current live security advisor still reports this feature as disabled, so it is not verified as enabled. This cannot be fixed with a SQL migration. Review the project's plan and the Auth password-security settings before considering an upgrade. Keep email confirmation enabled.

Do not run destructive tests against real user data.
