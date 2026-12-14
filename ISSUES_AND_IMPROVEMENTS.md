# ZERO LABS — issues and improvements register

**Baseline:** `0557ef1fa8528ae66b6f84c1b3ee066b68df4d14`  
**Date:** 2026-12-14  
**Scope:** findings from live route review, source inspection, public browser tests and read-only Supabase audit.

Severity definitions:
- **CRITICAL:** immediate exploitable access/data-loss issue proven by evidence.
- **HIGH:** blocks a core journey, significantly misleads visitors, or materially weakens trust/discoverability.
- **MEDIUM:** substantial UX, accessibility, content or maintainability debt.
- **LOW:** polish, minor metadata/cache issue or optimization to schedule after core journeys.

No critical exploitable vulnerability was confirmed in this pass. That is not a certification or guarantee that no vulnerabilities exist.

## Prioritized findings

| Priority | Finding | Evidence / impact | Main files / systems | Proposed action |
|---|---|---|---|---|
| HIGH | Navigation reflects the old product shape | Current eight-item nav is Home, Academy, Checkup, Labs, Tools, Research, Services, About. There is no dedicated Security hub; Trust and Contact are only secondary links/CTA/footer. | `premium.js`, `platform.css`, new `security.html`, `service-worker.js`, `sitemap.xml` | Introduce the requested institutional navigation (Home, Academy, Research, Security, About, Trust Center, Contact); retain all existing routes via hubs/footer and deep links. |
| HIGH | Homepage lacks a clear institutional architecture | Current homepage has learning/practice/improve cards and course features, but not the requested three divisions, dedicated founder/trust/research/contact sections. | `premium.js:homePage()`, `platform.css` | Reorganize around ZERO ACADEMY, ZERO RESEARCH, ZERO SECURITY and actual current content. Add founder and trust sections using verified facts only. |
| HIGH | Research Desk is not yet a publication library | Five field notes exist; they have no displayed publication dates/author metadata or detail pages, and are not formal research reports. “Evidence over assumption” is repeated twice in the same page output. | `premium.js:researchPage()`, new research detail routes only when real authored content exists | Remove duplicate section. Present field notes accurately as short notes; provide category/search structure and real article details before calling anything a publication/report. Do not invent papers. |
| HIGH | Password recovery is absent from the visible auth modal | Inspected modal contains sign-in, registration, resend-confirmation and Google OAuth UI, but no forgot/reset password action. | `premium.js:initZeroLabsAccounts()` | Add a secure reset-request flow with exact Supabase redirect configuration guidance; test with an approved account before declaring complete. |
| HIGH | Trust Center certificate statement conflicts with implementation | Trust FAQ says certificates are not offered. Source/database contain issue/verify functions, but live certificate table has zero rows. This creates confusion about feature availability. | `premium.js:trustPage()`, `certificate.html`, Academy issue flow | Explain completion-record support, current zero issuance, verification behavior and non-accredited nature precisely. |
| HIGH | Academy total lessons metric is ambiguous | `academyOverview()` computes only standard-course total (96) but labels it “LESSONS AVAILABLE”; whole catalogue is 880. | `premium.js:academyOverview()`, `premium.js:updateAcademyOverview()` | Label 96 as standard lessons or display standard/premium/total counts distinctly without suggesting locked lessons are open. |
| HIGH | SEO/social metadata incomplete in sampled route shells | First 20 sampled wrappers had unique title/description and CSP/referrer tags, but no canonical URL or `og:image`; the 404 page also has no description or OG preview. | 130 HTML wrappers, `index.html`, `404.html`, shared assets | Add consistent canonical and OG metadata for every indexable route; use a real branded preview image; set correct noindex/canonical treatment for non-index routes. Verify all routes with CI. |
| HIGH | End-to-end auth and course regression remains unknown | Public features were tested, but sign-in, registration, email confirmation, session persistence, protected lessons, quiz submit, progress sync, admin approval and certificate issuance require an authorized test account. | `premium.js`, Supabase Auth/RPC/RLS | Create a controlled test-account procedure and repeat tests on the release candidate; do not use live founder/member accounts or change production data during visual work. |
| MEDIUM | Contact form is email-draft only and validation is minimal | It uses a `mailto:` redirect; no server submission or spam controls exist. Only the description is checked in JavaScript, with no visible success guarantee beyond opening a draft. | `premium.js:contactPage()`, `initContact()`, `contact.html` | Make required fields/length rules explicit, keep honest “draft prepared” wording, and do not describe it as a submitted ticket. Add server endpoint only if a real delivery service is chosen. |
| MEDIUM | Trust content does not yet fully document data flows | It explains local checkup and account progress, and mentions authenticated page views, but does not provide a field-level data inventory, retention/recipient details or distinct privacy/terms sections. | `premium.js:trustPage()`, new policy pages if justified | Document only confirmed collection: account/profile, progress/notes/bookmarks/quiz attempts, premium request records, and authenticated page events. Confirm operational retention before specifying a duration. |
| MEDIUM | CSS is a large accumulated override file | `platform.css` is about 203KB / 5,150 lines, with 111 media queries, 737 `!important` occurrences, many repeated selector definitions and a duplicate keyframe name. | `platform.css` | Add tokenized design layers and progressively consolidate sections; avoid a full CSS rewrite that risks 130 routes. |
| MEDIUM | Shared JS is a single large application bundle | `premium.js` is about 221KB / 1,766 lines and owns all pages, search, language, course logic, account modal, admin UI and activity tracking. | `premium.js`, route wrappers | Refactor in safe, testable modules only if build workflow can preserve GitHub Pages compatibility; otherwise use clearly delimited sections and tests first. |
| MEDIUM | Research/search/navigation taxonomy is fragmented | Tools, checkup and labs are top-level nav links; these are parts of a broader security division. Contact/Trust are not first-class nav destinations. | `premium.js:nav`, `allPages`, page routing | Add the Security hub and use it to group retained defensive sub-pages. |
| MEDIUM | Course prerequisites and public learning details are uneven | Premium detail pages have deeper learning outcomes/toolkit/capstone details; basic track pages mainly show level, time, lesson count and access gate. Explicit prerequisites are not consistently present. | `premium.js:courseAccessGate()`, `premiumLearningPack()`, course metadata | Add explicit prerequisites only where curriculum data supports them; otherwise say “No formal prerequisite listed” or omit. |
| MEDIUM | Auth provider readiness needs clear status | Google OAuth UI call exists, but provider credentials are not configured. New signups and confirmation emails depend on Supabase Auth/SMTP settings that were not verified in the browser. | Supabase Auth settings, `premium.js` | Keep Google sign-in visibly marked as unavailable until provider setup is completed; add a tested provider configuration checklist outside source code. |
| MEDIUM | Privacy copy should make event logging specific | Authenticated page visits can be inserted into `public.activity_events` once per route per browser session; Trust page mentions this but does not enumerate exactly what is stored. | `premium.js:recordEvent()`, `activity_events`, `trustPage()` | Document event name, route path, timestamp and account association; avoid claiming anonymous analytics or keystroke tracking. |
| MEDIUM | Mobile hero is tall | Measured heights were around 880–978px at widths 320–425px. No horizontal overflow observed. | `platform.css`, `premium.js:hero()` | Tighten phone-first hero spacing and visual scale without removing the identity graphic or CTAs. |
| MEDIUM | Accessibility needs broader route-by-route test | Public keyboard basics, focus management, labels, skip link and reduced-motion declarations exist. No automated WCAG scanner or complete keyboard audit across all pages was run. | Shared CSS/JS and all rendered templates | Run axe/WCAG checks on the release candidate and keyboard test course, modal, filters and all forms. |
| LOW | 404 uses an older CSS query version and lacks search/social metadata | `404.html` points to v34; current shared stylesheet/service-worker target is v35. It does not load the shared JS normalizer. | `404.html`, `platform.css` | Align CSS URL and add title/description/robots policy as appropriate. |
| LOW | Inter is in the font stack but is not loaded | Font stack falls back to system fonts; no explicit Inter font import or self-hosted font file found. | `platform.css` | Decide deliberately between system UI font for performance or a properly licensed/pinned font asset; do not add unnecessary external font dependencies. |
| LOW | Unused-index advisor alerts | Supabase performance advisor lists 14 indexes as unused, on a very new project with few rows/queries. | Database indexes | Observe real workload first; do not remove foreign-key or access-control supporting indexes just to silence the advisor. |

## Security observations and constraints

- Relevant Academy tables inspected have RLS enabled.
- Private `app_private` data tables have no direct anon/authenticated table privileges; no-policy lints are intentional default-deny controls in this model.
- Lesson/question reads are gated by `app_private.has_academy_course_access`.
- User progress/notes/bookmarks use owner and course-access checks.
- Admin and assessment operations use database RPCs; do not move grading answers into public JavaScript.
- Private answer keys are not shipped in the frontend bundle.
- The frontend Supabase key is publishable by design; never replace it with service-role or secret credentials.
- Supabase security advisor warns leaked-password protection is disabled. Do not claim it is enabled; no configuration change was made.
- No database DDL, deletion, table reset or data migration is proposed by the initial V2 phases.

## Files likely to change

**Phase 1 docs:** `AUDIT.md`, `FEATURE_INVENTORY.md`, `ISSUES_AND_IMPROVEMENTS.md`, `IMPLEMENTATION_PLAN.md`.

**Design/navigation/home:** `premium.js`, `platform.css`, `index.html`, `security.html`, `service-worker.js`, `sitemap.xml`, possibly all page wrappers for metadata.

**Academy/trust:** `premium.js`, `academy.html`, `trust.html`, possibly `certificate.html` only when the messaging changes (not database behavior).

**SEO/accessibility/performance:** all 130 wrappers, `404.html`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `platform.css`, `premium.js`.

**Backend:** no Supabase schema changes planned. Existing SQL files and policies should remain unchanged unless a later verified defect makes a specific, reviewed change necessary.


## V2.0 implementation status update — 14 December 2026

### Resolved or improved in `redesign-v2`
- **HIGH — Homepage hierarchy and institutional positioning:** replaced the catalogue-first homepage with the requested institution/divisions/learning/research/founder/trust/contact sequence.
- **HIGH — Navigation sprawl:** consolidated primary navigation to the seven requested destinations while retaining legacy routes and search/footer access.
- **HIGH — Missing defensive resources hub:** added `security.html` and linked Checkup, Labs, Tools and Research.
- **MEDIUM — Research duplication and overstatement risk:** five current notes now share one data source; one research-principles section remains; no peer-review or formal-publication claims.
- **MEDIUM — Academy total ambiguity:** distinguishes 880 total catalogue lessons from account-accessible progress; course catalogue and core access model retained.
- **MEDIUM — Trust copy inaccuracies:** certificate issue/verification capability is described accurately, with zero issued live records at the audit date; educational completion records are not called accredited qualifications.
- **MEDIUM — Contact validation ambiguity:** required enquiry type and 20-character brief validation added; success copy still says an email draft opens rather than claiming submission.
- **MEDIUM — Public transparency:** Trust Center now explains the actual categories of account, progress, notes/bookmarks, quiz, activity and manual-enrolment data; retention schedule is honestly identified as not yet specified.
- **MEDIUM — Password reset gap:** request/reset UI and Supabase auth API calls added. Real email delivery, callback routing and password-update completion remain unverified.
- **MEDIUM — SEO/social metadata:** canonical URLs and Open Graph/Twitter image metadata added; 404/offline shells are noindex; social card is SVG, so raster compatibility may still be required.

### Open high-priority items
1. **HIGH — Authentication end-to-end:** verify sign-in, registration confirmation, password recovery, session persistence and logout on a dedicated QA account. Google OAuth still needs owner-created Google Cloud credentials and Supabase provider configuration.
2. **HIGH — Academy authenticated regression:** verify protected lesson loading, member progress persistence, quiz grading/history, premium entitlement access and admin controls using least-privilege test accounts.
3. **HIGH — Contact delivery:** no server-side form submission, spam control or delivery audit exists; maintain the honest email-draft experience until a provider is configured.
4. **MEDIUM — Complete student workspace:** current candidate does not deliver a full redesigned dashboard, assessment-history view or all requested lesson-interface enhancements.
5. **MEDIUM — Research publishing workflow:** publication dates, author profiles, references and article detail pages must be built only for real research material.
6. **MEDIUM — Social crawler compatibility:** test the new SVG preview on target platforms and provide a raster image fallback if required.
7. **MEDIUM — Full route/accessibility/performance sweep:** browser-tested representative pages and breakpoints do not constitute a manual screenshot and assistive-technology review of every route.

No destructive database operations were performed and production remains the baseline branch.


## QA report reference

The V2 responsive/browser/source test matrix and explicit unverified flows are recorded in `TESTING_REPORT.md`. The branch is not release-approved until the stated authenticated regression and final CI gates pass.


## Resolved in the latest V2 candidate update

- **MEDIUM — Student progress visibility:** added a member-only Continue Learning panel with partial-course progress and an assessment-history list (latest five attempts). It does not yet replace the founder console or provide every requested dashboard metric.
- **MEDIUM — Assessment-history failure isolation:** history load errors are displayed separately so the progress panel continues working.

### Remaining Academy work
- The dashboard does not yet aggregate notes/bookmarks into a unified library view or offer advanced analytics, date filters, or downloadable learner transcripts.
- A real signed-in QA account is still required to verify database permissions, persistence across devices, real quiz history and premium access. The current dashboard browser checks used synthetic mocked records only.


## Resolved in the latest Research update

- **MEDIUM — Research discovery:** added text search and five category filters with result count and empty state.
- **MEDIUM — Missing article-level context:** each of the five existing notes now has a dedicated route with deeper explanation, a practical checklist, source references and transparent publisher/review/author metadata.
- **MEDIUM — Discoverability/offline routing:** detail pages are included in the sitemap, quick search and service-worker shell cache.

### Remaining research work
- These five documents are educational field notes, not peer-reviewed research or independent technical reports.
- A formal publication workflow still needs versioned authorship, editorial review, citation format, publication dates, stable identifiers and documented research methodology before the organization claims formal publications.

- Research search was broadened after QA found the abbreviation `CSP` did not match the secure-headers note. Follow-up tests confirmed `CSP`, `passkeys`, `recovery time`, `retention` and `parameterized queries` each resolve to the intended field note.


## Additional resolved candidate findings

- **MEDIUM — Missing Academy at-a-glance performance summary:** added accessible member-only indicators for tracks started/completed and up to the latest five assessment attempts. Verified with synthetic renderer data; live RLS/member regression is still pending.
- **MEDIUM — Social image metadata pointed to a missing asset:** created the referenced 1200×630 SVG and added a CI check for local social image targets. This was caught and corrected before production deployment.

## Latest Academy workspace update — member account summary

- **MEDIUM — Personal account context in the student workspace:** added a member-only identity panel showing the existing profile display name, current Auth email and account creation date when available. It reuses the existing profile query and session object; it does not add schema, data writes or new external dependencies.
- **Verification:** isolated synthetic browser regression confirmed authenticated rendering, escaping of HTML-sensitive display-name content, populated account fields and signed-out hiding. Real account/RLS behavior remains unverified pending an approved QA account.

## Latest Academy dashboard update — completed tracks
- **MEDIUM — Completed learning was only visible as a total:** the dashboard now shows actual completed track rows separately from in-progress learning. It only displays tracks available to the current account, and it derives completion from existing account-scoped lesson-progress data.
- **Verification:** isolated synthetic browser test rendered one in-progress track and one completed track; signed-out dashboard remained hidden. Real account/RLS checks remain outstanding.


## Resolved in the latest Trust Center candidate update
- **MEDIUM — Policy information was grouped without direct section navigation:** added a Trust Center policy index with nine stable anchor sections covering privacy, terms, disclosure, account security, data handling and architecture.
- **Remaining controls are explicit rather than implied:** jurisdiction-specific legal review, published retention schedule, real password-reset delivery, Google OAuth provider setup, MFA verification, security-response SLA and server-side contact/spam protection remain open configuration or operational tasks.
- **Verification:** source-level anchor mapping and a dedicated CI assertion were added; the resulting workflow run must pass before this update is considered validated.


## Follow-up audit findings — 14 December 2026

| Priority | Finding | Verified evidence | Recommended action |
|---|---|---|---|
| HIGH | Real account journeys remain untested | No dedicated QA member/inbox was used for confirmation, reset, sessions, lessons, progress, quiz, logout, admin or premium flows | Run controlled end-to-end QA before making public reliability claims |
| MEDIUM | Leaked Password Protection is disabled | Supabase Security Advisor warning; organization is Free; Supabase docs list this feature as Pro and above | Owner decision required; no paid upgrade or configuration change was made |
| MEDIUM | Google OAuth needs external setup | Website flow exists; Google Client ID/Secret and Supabase provider/redirects are not verified | Owner configures credentials, then test real OAuth |
| MEDIUM | Contact is only an email draft | Form opens email app; no server-side submission or server-side spam control | Keep copy honest or plan a hosted submission endpoint with rate limits/anti-abuse controls |
| MEDIUM | Production branch is not protected | GitHub branch metadata reports `main` unprotected | Owner should configure PR review and required checks in GitHub Settings |
| LOW | Language coverage is limited | Current selector supports English and Urdu | Add further languages with reviewed translations and RTL/fallback testing |
| LOW | Complete dark theme is missing | No dark-theme tokens/selector were found in current stylesheet/runtime | Design and test a complete theme before advertising dual-theme support |
| LOW | CSS has accumulated layered overrides | Shared stylesheet is large and contains repeated variable overrides | Refactor in isolated layers with screenshot/regression coverage |

### Fixed on the follow-up development branch
- **MEDIUM — Account modal keyboard trap omitted links and select/textarea controls:** fixed by extending the visible focusable selector and wrapping navigation correctly. CI regression was added; result pending on the current branch.
- **LOW — Legacy CSS references differed from current canonical cache:** service-worker cache bumped to v45 and canonical stylesheet to v39; homepage and Academy links now match. Existing service worker already normalizes remaining route requests.


## Follow-up verification update — 14 December 2026
- **Resolved in source and CI:** the account dialog now includes all visible standard keyboard-focusable elements in its focus trap; dedicated GitHub Actions regression passed in runs [49310574838](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310574838) and [49310756520](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310756520), 24/24 steps on the final release head; PR #2 has been merged and deployed.
- **Resolved in source and CI:** homepage/Academy stylesheet references and service-worker canonical URL now use `platform.css?v=39`; service-worker shell cache uses `zero-labs-shell-v45`; Academy route/cache and stylesheet alignment checks passed.
- **Still open:** real member/email flows, Google OAuth provider setup, leaked-password protection on the Free plan, server-side contact intake/spam controls, branch protection, dark theme and broader language coverage.
