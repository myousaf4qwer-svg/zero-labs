# Private Academy database

The Academy frontend is hosted on GitHub Pages. Course lesson text and quiz answers are **not** kept in this public repository; they are requested from Supabase only after a member session is confirmed.

## Database schema

1. Open the [ZERO LABS Supabase SQL Editor](https://supabase.com/dashboard/project/zzteqqeidiznjvjvpimy/sql/new).
2. Open [academy_private_schema.sql](./academy_private_schema.sql) and copy its contents into a new SQL Editor query.
3. Run the query once. It is repeat-safe: existing policies are replaced by the intended policies, and catalogue metadata is upserted.
4. Privately provision the six courses' lesson and quiz rows in `academy_lessons` and `academy_quizzes`. Do not commit lesson text, quiz answers, admin tokens, database passwords, or a Supabase service-role key to this repository.

## Access model

- Anonymous users receive no SELECT grant on the lesson or quiz tables.
- Authenticated members can read Academy lessons and quizzes.
- A member can read, create, and update only their own `academy_progress` row, as enforced by Row Level Security.
- A database trigger rejects duplicate lesson IDs and lesson IDs that do not belong to the course.
- Content administration is performed through the trusted Supabase dashboard or a protected server-side environment, never with a service-role key in browser JavaScript.

## Verification

After private content is provisioned, check that:
- an anonymous browser cannot read `academy_lessons` or `academy_quizzes`;
- a signed-in member can read the four lessons and one quiz for a track;
- a member cannot read or modify another member's progress;
- a member cannot submit lesson IDs from another track;
- marking a lesson complete updates the progress bar and persists after sign-out/sign-in.

Do not run destructive tests against real user data.
