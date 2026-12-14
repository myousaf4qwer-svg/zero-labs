# ZERO LABS — Phase 2 security hardening review

**Review date:** 14 December 2026  
**Production baseline:** `9eb844db0bdf0ac3a3f5a047d340c2f111c052e9`  
**Development branch:** `v2.0/phase-02-security-hardening`  
**Production changes:** None. This review and its application/cache consistency fix are isolated from `main`.

## Scope

Read-only inspection of the current GitHub repository and Supabase project, plus a small frontend cache-version consistency correction. No Supabase table, row, policy, grant, Auth setting, credential or migration was modified.

## Findings

### 1. Stylesheet cache-version mismatch — corrected in this branch

- `service-worker.js` used canonical stylesheet version `39`.
- The application bootstrap in `premium.js` normalized route stylesheets to version `38`.
- This disagreement could cause inconsistent stylesheet cache keys and unnecessary refetching between routes and service-worker states.
- The bootstrap now uses version `39`, matching the service worker.
- The service-worker shell cache is bumped from `v45` to `v46` so clients can activate the updated shell.
- A CI assertion now checks that the bootstrap, service worker, homepage and Academy use the same canonical stylesheet version.

### 2. Supabase Security Advisor — current read-only findings

The Security Advisor returned:
- **No ERROR-level finding in the returned result.**
- One **WARN**: Leaked Password Protection is disabled. The connected organization is on the Free plan; the existing production audit records this as a plan limitation. This review did not change the plan or Auth settings.
- Six **INFO** findings for RLS-enabled tables with no policies: four internal `app_private` tables (certificates, entitlements, purchase requests and quiz keys), plus `public.academy_courses` and the legacy `public.academy_quizzes` table.

The no-policy findings were cross-checked against live grants:
- The internal `app_private` tables have no direct `anon` or `authenticated` table grants.
- `public.academy_courses` and `public.academy_quizzes` likewise have no direct browser-role table grants.
- These tables are intentionally not directly accessible through browser table queries; access is mediated through the existing narrowly scoped application functions. Do **not** add broad policies merely to silence the informational lints.

### 3. Member data policies and grants — reviewed

The live policy catalogue shows authenticated member rows are scoped with `auth.uid()`, including profiles, activity, progress, bookmarks, notes and quiz-attempt history. The policies for course lesson/question access also check the existing course-entitlement function.

The live grant inventory confirms:
- Authenticated members can read only the intended protected lesson/question records through RLS.
- Member progress, notes and bookmarks have only the required owner-facing operations.
- Quiz attempts are readable by the owner; browser roles do not have direct INSERT/UPDATE grants for attempt rows.
- No direct browser grants were found on private purchase, entitlement, certificate or answer-key tables.

### 4. Privileged database functions — reviewed

The inspected `app_private` SECURITY DEFINER functions are owned by `postgres` and set `search_path = ''`. This includes administrative purchase actions, entitlement checks, quiz grading, certificate operations and admin dashboard functions. Their authorization logic and grants remain unchanged.

## Performance advisor notes

The Performance Advisor listed 14 currently unused indexes. These are informational observations from the present workload and may be used by future query patterns. No index was dropped: removing indexes without workload history and query-plan evidence could harm production queries.

## Remaining security and release gates

- Real registration, confirmation-email, password-reset, session-persistence, protected lesson, progress, quiz, admin and premium-entitlement journeys still require an approved QA member and inbox.
- Google OAuth requires owner-controlled Google credentials and Supabase provider configuration.
- GitHub reports that `main` is not protected by required review/status checks. Branch-protection settings were not changed in this phase.
- GitHub Pages meta policies cannot provide host-level HSTS, `X-Content-Type-Options` or CSP `frame-ancestors`; a supported proxy/host is required for those response headers.
- Contact remains an email-draft workflow; no server-side intake or server-side spam protection is claimed.
- Premium payments remain manually verified; no card gateway is connected.

## Verification status

- [x] Repository tree and current production baseline inspected.
- [x] Existing audit, feature inventory, redesign plan, security policy and testing report reviewed.
- [x] Supabase security and performance advisors queried.
- [x] Live table grants and RLS policies queried read-only.
- [x] Private SECURITY DEFINER function ownership/configuration queried read-only.
- [x] Application/service-worker stylesheet version mismatch corrected on the development branch.
- [ ] New branch CI result pending.
- [ ] Real authenticated end-to-end QA pending.
- [ ] No production merge or deployment performed.

**ZERO LABS · Independent Security Office · SECURE. RESEARCH. INNOVATE.**


## Verification follow-up — 14 December 2026

- The initial CI failure was isolated to over-escaped regular expressions in the new cache-version test. The test source was corrected on the branch; no application mismatch or production code failure was indicated by that Python exception.
- Current PR workflow run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384) completed successfully: **25/25 steps passed**, including the repaired cache-version check.
- The same branch now applies the ZERO LABS institutional palette to the design tokens and major legacy color literals, aligns the favicon and PWA theme colors, changes the shell cache to `zero-labs-shell-v47`, corrects the home canonical/OG URL, and adds footer links to Trust Center policy anchors.
- Representative contrast calculations: primary blue/off-white 12.79:1, deep navy/off-white 15.59:1, muted grey/off-white 5.38:1, lime/deep navy 13.38:1 and white/primary blue 14.21:1. This does not constitute a full WCAG audit of all rendered components/states.

### Updated release gates

- [x] Current branch CI passed 25/25.
- [x] Read-only repository and Supabase audit captured in `AUDIT.md`, `FEATURE_INVENTORY.md`, `REDESIGN_PLAN.md` and `TESTING_REPORT.md`.
- [ ] Fresh screenshot review at 320, 375, 768, 1024 and 1440px after the palette change.
- [ ] Manual screen-reader/assistive-technology review.
- [ ] Real registration, email confirmation, password recovery, session, lesson, progress, assessment, certificate, admin and premium workflows with an approved QA identity.
- [ ] Owner-controlled Google OAuth and email-provider setup, followed by safe end-to-end tests.
- [ ] Final human review and merge decision.

**Production state:** `main` remains at `9eb844db0bdf0ac3a3f5a047d340c2f111c052e9`; PR #4 is still unmerged and nothing from this branch has been deployed. No Supabase database/schema/policy/grant/Auth setting was modified.


## Production release verification — 14 December 2026

**Status: deployed to GitHub Pages.** V2.0 was merged through PR #4 and deployed from production `main`.

- **PR:** https://github.com/myousaf4qwer-svg/zero-labs/pull/4 — merged.
- **Production commit:** `6c8a6bee49942196ca0b52de5ece7d6604e367d6`.
- **Production security/quality workflow:** run [49322292895](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322292895) — success; all 26 workflow checks passed.
- **GitHub Pages build/deployment:** run [49322289795](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322289795) — build, deploy and report-build-status jobs completed successfully.
- **Published URL configured for the project:** https://myousaf4qwer-svg.github.io/zero-labs/
- **Academy counts rechecked read-only after release:** 116 courses, 98 premium courses, 880 lessons, 1,106 questions, zero questions missing private answer keys.
- **Release content:** institutional brand palette and shared styling; cache version v47; canonical homepage URL; founder/project wording; footer policy links; nine Academy subject categories with all 116 course IDs classified; updated audit/inventory/plan/testing/security/changelog/deployment docs.

### Post-release verification limits

The GitHub Actions source/security and Pages deployment workflows are verified successful. A direct page-fetch attempt from this working session could not resolve/reach the GitHub Pages host, so this session did not independently verify rendered HTTP responses or browser screenshots after deployment. No fresh all-viewport screenshot review, manual screen-reader test, or real authenticated user end-to-end test was performed as part of release. These remain follow-up checks, not claimed successes.

### Backend and service boundaries remain unchanged

- No Supabase tables, rows, policies, grants, Auth configuration, payment records or credentials were modified as part of V2.0 deployment.
- RLS and private answer-key boundaries remain as audited.
- Supabase leaked-password protection is still disabled under the current Free-plan limitation.
- Google OAuth still requires owner-controlled Google credentials and Supabase provider/callback configuration.
- Email confirmation and password recovery delivery still require owner-controlled email provider and redirect configuration.
- The Contact form still prepares a mail draft rather than sending a server-side ticket.
- Premium enrolment/payment verification remains manual; no automated card checkout is connected.
- No accreditation, regulatory certification, independent audit or 24/7 monitoring capability is claimed.


## Final deployment state

PR #4 was merged to production `main` as `6c8a6bee49942196ca0b52de5ece7d6604e367d6`. Production security/quality run [49322292895](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322292895) and GitHub Pages build/deployment run [49322289795](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322289795) succeeded. No Supabase schema, data, grants, RLS policies or Auth settings were altered. The leaked-password protection warning remains documented and unresolved under the current Free-plan limitation; provider-dependent/Auth flows still need a designated QA identity.
