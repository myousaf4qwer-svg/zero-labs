# ZERO LABS / Private Academy database

The Academy front end is hosted on GitHub Pages. Supabase Auth provides member sessions. Lesson content, assessment questions and answer keys are stored in Supabase, not in the public JavaScript bundle.

## Live project status

The production Supabase project currently contains:
- 30 Academy tracks: 3 beginner, 3 intermediate, 8 advanced, 4 standard expert and 12 paid expert masterclasses
- 192 private lessons
- 246 assessment questions and 246 private answer keys
- 12 premium masterclasses with PKR catalogue prices and database-enforced account entitlements
- Account-owned lesson progress and quiz-attempt tables
- Row Level Security on every exposed Academy table
- Server-side grading with a 70% pass threshold

The new advanced/expert track material and assessment data were inserted directly into the Supabase project. Question prompts/options are member-only. Correct answers and explanations remain in the non-exposed `app_private.academy_quiz_keys` table.

## Premium masterclasses

Twelve expert programmes are available as paid masterclasses:
- Adversary Emulation & Purple Team Command — PKR 7,500
- Cloud Resilience & Incident Command — PKR 8,500
- Secure AI Product Assurance — PKR 9,500
- Executive Security Leadership & Board Strategy — PKR 8,500
- Web Application Ethical Hacking & Exploit Validation — PKR 11,900
- Network Penetration Testing & Segmentation Assurance — PKR 12,500
- Active Directory Security & Enterprise Attack Simulation — PKR 13,900
- Cloud Penetration Testing & Configuration Assurance — PKR 13,900
- Red Team Operations & Purple Team Validation — PKR 14,500
- Wireless Security Assessment & Wi-Fi Defense — PKR 10,900
- API Security Testing & Authorization Assurance — PKR 11,900
- Reverse Engineering & Malware Analysis Lab — PKR 13,900

Each includes eight lessons and ten assessment questions. The eight added ethical hacking masterclasses cover web applications, network segmentation, Active Directory, cloud assessment, red-team operations, wireless security, API security and reverse engineering. Prices are stored on the database course record, not accepted from the browser. The current enrolment flow is **manual payment verification**: a member submits a request; the site does not charge a card; the founder verifies payment through the chosen external channel and approves the request in the founder console. The member receives an account-bound entitlement only after approval. No payment gateway or automatic card processing is currently connected.

## Expanded specialist curriculum

The six additional tracks are:
- **Advanced:** Identity & Access Management Engineering; Mobile Application Security Engineering; Container & Kubernetes Security; Malware Analysis & Defensive Triage.
- **Expert:** AI & Machine Learning Security; Cybersecurity Governance, Risk & Compliance.

Each new specialist track contains six lessons and eight assessment questions. Malware analysis content is limited to safe handling, isolated defensive analysis, detection and reporting.

## Database files

- [academy_private_schema.sql](./academy_private_schema.sql) — original Academy tables, indexes, grants and RLS policies.
- [advanced_academy_assessments.sql](./advanced_academy_assessments.sql) — incremental schema for question banks, private answer keys, member-owned attempts and server-side grading. It contains no question content or answer keys.
- [harden_existing_auth_functions.sql](./harden_existing_auth_functions.sql) — restricts internal trigger functions, moves the admin-check helper out of the exposed public schema, and consolidates member/admin read policies.
- [premium_academy_access.sql](./premium_academy_access.sql) — creates private purchase-request and entitlement tables; server-side access, request, approval and rejection functions; course-level RLS; and a premium entitlement check in quiz grading. It contains no lesson text, question prompts or correct answers.
- [index_academy_and_activity_foreign_keys.sql](./index_academy_and_activity_foreign_keys.sql) — indexes foreign keys and recent-activity query paths.

The live project has already had these changes applied. Do not rerun migrations against production unless you understand the change and have a current backup. Course metadata and public schema are safe to review, but premium lesson/question content and the 166 private answer keys must never be exported to this repository.

## Access model

- Anonymous users have no SELECT grant on Academy lesson or assessment prompt tables.
- Authenticated, non-anonymous members can read free course lessons and assessment question/options. Premium lesson and question reads additionally require an active account entitlement or founder-admin access.
- Correct answers and explanations are in the internal `app_private` schema, with no table privileges granted to `anon` or `authenticated`.
- `public.submit_academy_quiz` is executable only by authenticated members. It validates the submitted question set, grades against the internal answer key and saves the database-calculated result.
- Members can read only their own quiz-attempt history; they cannot directly insert or edit attempt rows.
- A member can read, create and update only their own `academy_progress` row, and the row is accessible only while the member has access to that course.
- Premium enrolment requests and entitlements are stored in non-exposed `app_private` tables with no direct browser-role table grants. Members can submit a request and read their own latest status through narrowly scoped RPCs. Only a founder administrator can list, approve or reject requests.
- Course pricing is read from the database when a request is created. Browser-supplied price values are not accepted. Approval records the verified payment reference and grants the corresponding user/course entitlement.
- Progress writes are checked against actual lesson IDs for the selected course.
- The older answer-bearing `academy_quizzes` table has had browser-role SELECT privileges and its member-read policy revoked.
- The internal admin helper is in the unexposed `app_private` schema; trigger functions are not callable as public client RPC endpoints.

Course metadata is mirrored in the public JavaScript because it is displayed on the public Academy catalogue. Protected lesson content and answer keys are not embedded there. Never put a service-role key in browser JavaScript.

## Verification performed

- Confirmed 22 course rows, 128 lesson rows and 166 question rows, with matching private answer keys.
- Confirmed four premium courses have a database price and that purchase/entitlement tables are inaccessible to direct authenticated table reads.
- Read-only member-session test confirmed free lessons remain visible while premium lessons are hidden without a purchase entitlement. The premium course access helper returned false for an unpaid member.
- Confirmed anonymous access is not granted to private answer keys or the quiz submission RPC.
- Confirmed authenticated members are allowed to submit a quiz while direct SELECT access to private answer keys remains denied.
- Simulated an authenticated member submission through the grading function and verified that the attempt was visible to that member. The test transaction was rolled back, leaving no test attempt.
- Verified each course has the expected number of lessons and assessment questions.
- Ran Supabase security, performance and health checks after the changes.

A real browser sign-in and lesson-completion flow still needs a human end-to-end check. Automated source and database checks do not prove the complete browser UX.

## Auth plan limitation

The live Supabase project is currently on the **Free** plan. Supabase's current project advisor still reports leaked-password protection as disabled. This cannot be fixed with a SQL migration. Review the project's plan and Auth password-security settings before considering an upgrade. Keep email confirmation enabled.

Do not run destructive tests against real user data.
