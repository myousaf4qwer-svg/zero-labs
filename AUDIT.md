# ZERO LABS — V2.0 master audit

**Audit date:** 2026-12-14  
**Production URL:** https://myousaf4qwer-svg.github.io/zero-labs/  
**Repository:** https://github.com/myousaf4qwer-svg/zero-labs  
**Audited production baseline:** `0557ef1fa8528ae66b6f84c1b3ee066b68df4d14`  
**Audit branch:** `redesign-v2`  
**Recovery branch:** `backup/production-v1-2026-12-14`

## Executive summary

ZERO LABS is an existing static cybersecurity learning platform, not a blank starter site. Its current implementation includes a 116-course catalogue, protected Supabase lessons and question content, account-owned progress, server-side quiz grading, optional premium entitlements, local defensive utilities, practice scenarios, Urdu/English UI translation, a certificate verification route, a founder console, and a GitHub Pages/PWA delivery path.

The live homepage and representative public routes render successfully. The current identity is recognisable and already avoids generic “green hacker” styling. The best V2 approach is an incremental institutional redesign around the real divisions and routes—not a rewrite. The largest experience gaps are information architecture, uneven page/metadata consistency, an under-developed research publication model, no dedicated Security hub, and a few inaccurate or incomplete product statements.

**No production code or database was changed during this audit.** No Supabase schema, table, policy, account, lesson, certificate, or payment record was modified.

## Scope and evidence

### Repository inventory

The repository tree at the baseline commit contains 161 tracked blobs, including:

- 130 HTML pages: 116 course routes and 14 non-course/utility routes.
- One shared application script: `premium.js`.
- One shared design stylesheet: `platform.css`.
- One service worker and one web app manifest.
- GitHub Actions workflows for quality/security checks, Pages deployment, and Android APK builds.
- Supabase SQL files documenting the existing Academy schema/functions and hardening.
- Android WebView application sources.
- `robots.txt`, `sitemap.xml`, `SECURITY.md`, and `.well-known/security.txt`.

The live site map returned 127 public URLs. The GitHub Actions checks on the baseline successfully ran the repository's route, local-link, sitemap, HTML/CSP and application integrity checks. The live site map and repository tree are not identical inventories: utility/offline/error routes are not all public sitemap targets.

### Live pages inspected

The live homepage, Academy, Research Desk, Toolbench, Practice Labs, Security Checkup, Services, About, Trust, Contact, certificate verification, a standard course route, and a premium course route were inspected through the live site. The 116 course URLs were present in the repository and listed by the live site map.

The homepage returned HTTP 200 and rendered its existing navigation, login entry point, language selector, hero, catalogue previews, actual catalogue counters, premium-enrolment notice, security checkup CTA, services CTA, ethics notice, and footer.

**Inspection limitation:** the available hosted browser exposed the DOM and allowed interaction tests, but the six viewport screenshots were not manually reviewed as pixel-perfect visual designs. Representative live pages were inspected in depth; not all 130 HTML routes were individually opened and manually read. Repository-wide CI checks provide broader static validation, not a substitute for a complete manual page-by-page content review.

### Responsive measurements

A live browser evaluated widths 320, 375, 425, 768, 1024, and 1440 pixels (900px viewport height). The document reported no horizontal overflow at any tested width. The responsive menu button appeared through 1024px; desktop navigation was visible at 1440px. The hero is tall on phones (roughly 880–978px in the tested sessions), which should be reviewed during the visual redesign. Fixed, pointer-disabled atmosphere elements extend beyond viewport edges but do not create document-level horizontal scrolling.

### Safe live interaction tests

| Feature | Observed result |
|---|---|
| Mobile navigation open/close | Pass |
| Quick search for “Linux” | Pass; 4 matching links |
| Search Escape close | Pass |
| Urdu direction switch | Pass; document switches to RTL |
| Return to English | Pass; document switches to LTR |
| Checkup toggle and reset | Pass |
| Practice scenario feedback | Pass |
| URL anatomy utility | Pass |
| SHA-256 sample digest | Pass; 64 hexadecimal characters |
| Academy keyword search | Pass; Kubernetes showed 2 of 116 |
| Academy level filter | Pass; Beginner showed 3 of 116 |
| Academy clear filters | Pass; restored 116 of 116 |
| Browser console/page errors during these tests | None observed |

These results cover public features only. No authentication, payment, certificate issuance, or member-specific data mutation was attempted.

## Verified Academy data

A read-only query against the active Supabase project verified:

| Measure | Verified value |
|---|---:|
| Courses | 116 |
| Standard courses | 18 |
| Premium courses | 98 |
| Beginner / Intermediate / Advanced / Expert courses | 3 / 3 / 8 / 102 |
| Lessons | 880 |
| Standard lessons | 96 |
| Premium lessons | 784 |
| Quiz questions | 1,106 |
| Private answer keys | 1,106 |
| Lesson-count mismatches | 0 |
| Questions missing answer keys | 0 |
| Orphan answer keys | 0 |
| Invalid answer indexes | 0 |
| Issued certificates | 0 |
| Premium purchase requests in database | 1 |
| Premium entitlements in database | 4 |

The counts in the homepage are supported by the live database. The Academy progress overview currently calculates 96 lessons from standard courses and labels the metric “LESSONS AVAILABLE”. That number is correct only for the standard curriculum, not the entire 880-lesson catalogue. The label must be clarified or the metric split into standard and full-catalogue totals.

## Application architecture and current features

- Static HTML route shells with a shared vanilla-JavaScript renderer in `premium.js`.
- Shared, heavily extended CSS in `platform.css`.
- Supabase JS SDK loaded from a pinned jsDelivr version.
- Supabase Auth with persisted PKCE sessions; email/password registration and sign-in; confirmation resend; Google OAuth call in the UI.
- Protected lesson and quiz-question reads; quiz grading through database RPC; member-owned progress, notes and bookmarks.
- Premium purchase requests are reviewed manually by the founder; the website does not process card payments.
- Certificate issue and verification routines exist in code/database; the live database currently has no issued certificate records.
- Local-only eight-item checkup; browser-only URL and SHA-256 utilities; four browser-only practice scenarios.
- English/Urdu client-side translation; quick search; reduced-motion rules; keyboard focus styles; skip link.
- Public pages are cacheable/offline-ready after first successful visit. Protected Academy data requires a live authenticated connection.
- Contact form creates a `mailto:` draft; it does not post to a ZERO LABS server.

## Supabase security posture observed

Project state was `ACTIVE_HEALTHY` on PostgreSQL 17.12. The inspected Academy tables have RLS enabled. Private-schema entitlement, purchase, certificate and answer-key tables do not grant browser roles direct table access. Member progress/notes/bookmark policies bind records to `auth.uid()` and course access. Lesson and question reads are gated by course-access policies. Privileged Academy functions inspected use an empty `search_path`; public certificate verification is intentionally callable anonymously.

The Supabase security advisor reported:
- Six informational “RLS enabled, no policy” findings on private/default-deny or internal catalogue tables. The inspected table grants do not permit direct anon/authenticated reads or writes on these tables; these findings are not evidence of a public data leak by themselves.
- One warning: leaked-password protection is disabled. This setting was not changed. The current project plan/configuration may limit its availability.
The performance advisor reported 14 unused indexes. The project is new and has very low observed row volume; no indexes were removed.

The public client contains a Supabase publishable key. This is designed to be delivered to browsers and is not a service-role or secret key. The repository security workflow also passed its private-key-material check on the baseline commit.

## Findings requiring attention

1. The main navigation is still the legacy eight-link set; there is no dedicated `security.html` hub.
2. The homepage does not yet introduce the requested three divisions (ZERO ACADEMY, ZERO RESEARCH, ZERO SECURITY), a founder section, and an explicit trust/contact institutional sequence.
3. The Research Desk contains five short field notes and external references, not a publication archive. It repeats the “Evidence over assumption” research-standard section twice.
4. The Academy overview labels the 96 standard-course lesson subtotal as the entire set of available lessons.
5. The Trust FAQ says certificates are not offered, but code and database functions support certificate issue/verification. There are currently zero issued certificates. Wording must distinguish technical support from actual issuance and accreditation.
6. The authentication modal has no password-recovery action in the inspected UI code. Email sign-in, registration, confirmation resend, sign-out and a Google OAuth call exist; the provider is not configured, so OAuth is not end-to-end operational.
7. The Contact form only drafts an email. Its actual transport is the user's mail application, not a server-side submission endpoint. Required-field/validation feedback can be improved without claiming server-side delivery.
8. Sampled HTML wrappers lacked canonical tags and `og:image` metadata. The 404 page also lacks a description and social preview metadata. Titles/descriptions, CSP/referrer metadata and viewport tags were present on sampled main pages.
9. CSS/JS are concentrated in large shared bundles. The stylesheet is about 203KB and contains many repeated selector overrides, 111 media queries, 737 `!important` declarations, and a duplicate keyframe name. Inter is in the font stack but is not explicitly loaded; system fallback is used.
10. Most legacy route shells point at older stylesheet version query strings. `premium.js` and the service worker normalize most routes; the standalone 404 page does not load `premium.js` and still points to v34 while the shared stylesheet is v35.
11. Full auth, recovery, member progress, quiz, admin, manual purchase approval and certificate journeys were not end-to-end tested with an authorized test member.
12. The custom-domain/third-party SMTP/provider settings and deployed HTTP response headers cannot be comprehensively inspected from repository source alone.

## Audit conclusion

The existing project has substantive functionality worth preserving. V2 should prioritize the institutional information architecture, truthful content and feature descriptions, metadata/accessibility, and component consistency. Deep backend changes are not justified by this audit; the observed RLS and privilege design should be preserved and retested after UI work.


## ZERO LABS V2.0 candidate update — 14 December 2026

### Production preservation
- Recovery point: `backup/production-v1-2026-12-14`, anchored to the production baseline commit `0557ef1fa8528ae66b6f84c1b3ee066b68df4d14`.
- Candidate work remains isolated on `redesign-v2`. The production `main` branch was not updated and no Supabase schema or data mutation was performed.
- The candidate retains the existing vanilla HTML/CSS/JS architecture and Supabase project.

### Implemented in the candidate
- Institutional homepage with organization overview, three divisions, featured existing courses, checked Academy totals, existing research-note highlights, factual founder introduction, trust/authorization and contact sections.
- Primary navigation: Home, Academy, Research, Security, About, Trust Center and Contact. Existing legacy pages remain available through the site search/footer and their original URLs.
- New `security.html` hub connects the existing private checkup, browser-only practice labs, local browser utilities and authorization-led services.
- Research page now draws from one five-entry field-note source and has one research-principles section plus the retained primary-reference shelf. The content is explicitly not represented as peer-reviewed research.
- Academy overview now distinguishes all 880 catalogue lessons from the subset available to a particular signed-in member. Existing course routes, lesson gating, quiz logic and progress writes were retained.
- About page now states mission and vision without adding unverified founder credentials. Trust content describes account, Academy, activity and enrolment data flows and discloses that a public retention schedule is not yet specified.
- Contact form uses native required/minimum-length validation. It still opens an email draft; it does not send a server-side submission.
- Account modal now includes a password-reset request and recovery-password update path. The code path is present, but outbound reset email delivery and redirect allow-list configuration have not been end-to-end verified.
- Shared design tokens, new institutional component styling and reduced-motion rules were added. Service-worker shell cache was incremented and the Security hub is precached.
- Route-level canonical URLs, Open Graph title/description/type/url/image and Twitter large-card metadata were added across the 136 HTML route shells. The 404 and offline routes are noindex, and the legacy courses alias canonicalizes to Academy. A 1200×630 branded SVG social preview is included. Some third-party social crawlers may not accept SVG images; a raster social-card fallback remains a compatibility improvement.

### Verified source and backend facts
- The audited Academy catalogue contains 116 courses, 880 lessons, 1,106 assessment questions and matching private answer keys (18 standard courses; 98 premium masterclasses).
- Read-only Supabase review found Row Level Security enabled on the relevant Academy tables, account ownership checks on member records, private answer keys in the non-exposed schema, and restricted admin operations. No database schema or data writes were made during this V2 pass.
- The existing Supabase leaked-password protection setting remains disabled; it is not represented as enabled in the candidate.
- Premium access continues to use manual payment verification. No online card checkout was added.

### Candidate test evidence
- The branch-rendered Home, Security, Research and Academy views were tested in an isolated browser preview at 320, 375, 425, 768, 1024 and 1440 CSS pixels. No document-level horizontal overflow was observed at those widths.
- Mobile navigation open/close and quick search were exercised. Academy search for Kubernetes, Beginner level filter and Clear Filters were exercised; the catalogue returned to 116 results after clearing.
- The candidate Research view rendered five note cards and one principles section. Security rendered links to Checkup, Labs, Tools and Research. Academy overview showed 880 catalogue lessons and 116 course cards.
- JavaScript syntax and CSS brace-balance checks passed in the candidate workflow scripts prior to the final documentation update. A new draft-PR CI run is still required for the final assembled branch.
- Login, registration email delivery, real password reset email, Google OAuth, authenticated lesson retrieval, quiz submission, cross-device progress, logout, purchase approval and certificate issuance have not been end-to-end tested with a designated QA account. No test account credentials were requested or added.
- Browser visual checks were performed in an isolated branch preview; this report does not claim that every one of the 136 page templates was manually screenshot-reviewed at every viewport.

### Still open before release
- Complete authenticated regression using a dedicated QA account and confirmed mail/OAuth settings.
- Verify password recovery with a real test inbox and the Supabase redirect URL allow-list.
- Complete the student dashboard/assessment-history and lesson-interface redesign; the candidate preserves current study functionality but does not replace the entire learning workspace.
- Build a fuller research publication model with real publication dates, authors, source references and article-detail pages. Current five field notes are concise educational content only.
- Add a server-side contact endpoint and spam protection only after choosing and configuring a suitable provider; until then the UI correctly remains email-draft-only.
- Confirm an SVG social-preview image is accepted by target sharing crawlers or provide a 1200×630 PNG/JPEG fallback.
- Run the final repository security workflow on the draft PR and review the result before considering merge.


## Academy member workspace continuation — 14 December 2026

A member-only learning dashboard has been added to the V2 candidate without a schema migration. It reads the signed-in member's existing `academy_progress` rows and the latest five rows from `academy_quiz_attempts`; the query filters by the current Auth user ID and remains subject to existing RLS. It displays in-progress accessible courses with completion counts and links back to the existing course routes, plus recent score/date/pass status. The panel stays hidden when signed out. Assessment-history read failures degrade to an explanatory message while progress remains available. No other member's record is fetched, and no database objects or records were changed.

A synthetic browser test verified 2/4 lessons in Cybersecurity Foundations and two assessment outcomes using a fully mocked client. This is UI/data-shape verification, not authenticated production end-to-end testing.


## Research library continuation — 14 December 2026

The V2 candidate now has five individual educational field-note routes, plus a searchable/category-filtered Research index. The entries cover account security, browser security headers, backup and restore readiness, privacy handling and server-side input validation. Each entry contains explanatory sections, a practical checklist and links to primary or official reference material. Publisher is stated as ZERO LABS; individual author is explicitly marked not assigned; the review date is shown separately from a publication date. The pages are labelled as educational notes and not peer-reviewed papers or formal audit reports.

The five detail routes are linked from the Research library and the global quick-search index, included in the sitemap and precached by the service worker. The initial Research expansion advanced the shared stylesheet to v37 and the service-worker shell to v41; the subsequent Academy dashboard update advanced the current versions to `platform.css?v=38` and `zero-labs-shell-v42`. No database or account records were changed.


### Research article-level implementation note
The five educational notes now have dedicated HTML entry files and client-rendered detail content. Search indexes note body/checklist/reference terms, not just titles. They remain educational notes with publisher ZERO LABS, review date 14 December 2026 and no individual author assigned. This is not a claim of peer-reviewed research, formal publication or independent audit.


## Additional V2 continuation — dashboard, route audit and SEO asset correction

- The member-only Academy workspace now has a four-metric summary: accessible tracks started, accessible tracks completed, recent assessment average and recent pass rate. It reads existing progress and latest-five quiz-attempt records under the signed-in member ID; no schema changes were required.
- A synthetic renderer test produced 2 tracks started, 1 completed, a 70% recent average and 50% recent pass rate; real-account/RLS validation remains pending.
- All 136 HTML route shells were checked in batches for required SEO and browser-policy metadata. No missing descriptions, canonical URLs on indexable routes, Open Graph/Twitter metadata, CSP/referrer declarations or versioned shared CSS were found.
- The sitemap has 133 unique URLs and zero duplicate entries.
- A missing social-preview image asset was caught despite metadata references being present. The 1200×630 SVG is now added and a CI test verifies local social-image targets. This was a candidate-branch correction; production was not affected.
- Homepage Organization structured data is present and limited to verified facts.


## Trust Center policy-index follow-up — 14 December 2026

The V2 Trust Center was further organized into nine distinct, directly navigable policy sections covering authorization, privacy, acceptable use, responsible disclosure, security contact, data handling/retention, account security, architecture and limitations. The new workflow assertion validates unique policy IDs and the shared navigation/card anchor mapping. Candidate CI run `49305102762` passed all 23 steps on the then-current code commit. No live database, account, provider or production branch was changed. Real authentication journeys, provider setup, operational retention, legal review and deployed-page visual/accessibility review remain outside that test result.


## Production deployment follow-up — 14 December 2026

The V2 candidate was deployed to GitHub Pages after explicit owner authorization. PR #1 merged to `main` as `01599be87520c70163ad43190c036bb9048cd63c`. Pages run [49306195263](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306195263) succeeded, and production security/quality run [49306198421](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306198421) passed 23/23 steps. Live HTTP-200 fetches confirmed the V2 homepage, Academy, Research, Security and Trust Center. This updates the earlier audit snapshot that described the pre-V2 production homepage.

No Supabase schema, data, RLS policies, grants or Auth provider configuration were changed. Real account/member journeys and external email/OAuth integrations remain unverified, as documented in `TESTING_REPORT.md`.


## Production source and backend audit — 14 December 2026

### Repository and production baseline
- Production baseline for this follow-up: `main` commit `b9bda41a5d85a95219bc4756d2e52a244fbcbada`.
- Recursive repository tree: 190 entries; 136 HTML route files; 116 Academy course route files; five individual Research field-note routes; Android WebView wrapper; shared `premium.js`, `platform.css`, service worker, web manifest, robots and sitemap.
- A live URL map found 129 published URLs. Live fetches returned HTTP 200 for Home, Academy, Research, Security and Trust Center.
- Shared application code is vanilla JavaScript (about 262 KB); shared CSS is about 218 KB. Existing styling includes responsive breakpoints, focus-visible styles and reduced-motion preferences. The CSS has accumulated multiple feature layers and repeated token overrides; a future cleanup should remain incremental.
- The current language picker supports English and Urdu. A complete selectable dark theme and a wider language catalogue are not yet present.
- Android wrapper code uses WebView with JavaScript enabled, DOM/file access restricted, mixed-content blocked, Safe Browsing enabled, third-party cookies disabled and HTTPS-only navigation. No APK build was run during this audit.
- Contact is a prefilled email-draft workflow, not a server-side intake endpoint.

### Database counts verified read-only
| Catalogue item | Live count |
|---|---:|
| Courses | 116 |
| Premium courses | 98 |
| Standard courses | 18 |
| Lessons | 880 |
| Assessment questions | 1,106 |

### Supabase security review (read-only)
- The connected Supabase project is active. The organization is on the Free plan. Eight app migrations are recorded.
- RLS is enabled on the inspected public member/Academy tables and private Academy tables.
- Direct browser SELECT grants are absent on private certificates, entitlements, purchase requests and quiz-key tables; the public course metadata and quiz catalog tables are also not directly selectable through browser roles.
- Profile, activity, progress, notes, bookmarks and quiz-history policies scope member records to the authenticated user; admin access to protected member data is gated by the database admin predicate.
- All inspected `app_private` SECURITY DEFINER functions have `search_path = ''`. Admin approval/rejection/list and founder-dashboard routines check both `auth.uid()` and the admin predicate.
- The quiz grader rejects anonymous sessions, checks course access, validates every answer and choice, reads private answer keys, calculates the score in SQL and stores the attempt. The public certificate verifier exposes only the fields needed to verify a completion record, not the member email or Auth user ID.
- No database schema, row, account, policy, grant, provider setting or migration was changed during this audit.

### Confirmed limitations and risks
- Supabase Security Advisor reports **Leaked Password Protection Disabled**. Supabase's password-security documentation states this feature is available on Pro and above; the connected organization is currently Free. No paid upgrade or auth setting change was made.
- Google OAuth still needs owner-created Google Cloud credentials and Supabase provider/redirect configuration.
- Confirmation/reset email delivery, real member sessions, protected lesson retrieval, progress writes, quiz submission/history, logout, admin access and premium access still need end-to-end QA using a designated test account and inbox.
- The contact form prepares an email draft; it does not submit to a server and has no server-side spam protection.
- GitHub metadata reports that the production `main` branch is not protected by required PR/status checks. Repository branch-protection administration is outside the available write tools; the owner should enable it in GitHub Settings.
- GitHub Pages meta policies do not supply host-level HSTS, `X-Content-Type-Options` or CSP `frame-ancestors`. This limitation is documented in `SECURITY.md`.

### Follow-up fixes on the development branch
- Fixed the account dialog focus trap to include visible links, buttons, inputs, selects, textareas and explicit tabindex controls; hidden and `aria-hidden` controls are excluded.
- Added a dedicated CI assertion for the keyboard-focus selector and Escape/Tab behavior.
- Bumped the service-worker cache to `zero-labs-shell-v45` and its canonical stylesheet to `platform.css?v=39`; homepage and Academy links now use v39.
- These follow-up fixes were subsequently merged and deployed to production `main` in commit `0babaa475d167ed4aeb667b97176b591d651fee7`; both release workflows passed, and the live pages were checked.


## Follow-up branch CI result — 14 December 2026

The incremental accessibility/cache follow-up on `redesign-v2` passed GitHub Actions run [49310574838](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310574838) on commit `d40a558107484c37e48935d9c9421b34808e34f3`: **24/24 steps passed**, including the new account dialog keyboard focus assertion. This was the pre-release branch result; the follow-up was later merged and deployed as recorded below.


## Final production release verification — 14 December 2026

- PR #2 merged to `main` as `0babaa475d167ed4aeb667b97176b591d651fee7`.
- GitHub Pages deployment [49312787537](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312787537) completed successfully.
- Production security/quality run [49312790104](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312790104) completed successfully on the same commit.
- Live uncached page fetches after deployment returned HTTP 200 for Home, Academy, Research, Security, Trust Center and Contact.
- Live service-worker source returned HTTP 200 and contains `zero-labs-shell-v45` and canonical stylesheet `platform.css?v=39`.
- This verifies source promotion, Pages deployment and public route availability. It does not assert real account/email journeys or assistive-technology testing as complete.


## Current-source reconciliation — 14 December 2026

This appendix supersedes any older repository counts, branch labels or statements in the historical notes above. It records a fresh read-only inspection against production `main` at `9eb844db0bdf0ac3a3f5a047d340c2f111c052e9` and the live Supabase project on the same date.

### Repository inventory and architecture

- Production source is a static GitHub Pages site using HTML5, one shared 217 KB `platform.css`, one 273 KB `premium.js`, and one service worker. No React/Next.js migration is present or proposed.
- The current repository tree contains 176 tracked file blobs: 136 HTML pages (including 116 course routes), one CSS file, two JavaScript files, nine SQL files, 11 Markdown documents and other static assets/configuration. A recursive tree also includes directory nodes, so tree-entry counts are not file counts.
- The shared renderer contains dedicated routes for Home, Academy, Research, Security, About, Trust, Contact, Certificate verification, Checkup, Labs, Tools and Services. The legacy `courses.html` alias redirects to Academy. The footer retains links to the utility and legacy routes.
- The service worker precaches the public shell and course route files. The PWA manifest, favicon, robots.txt, sitemap.xml and branded 1200×630 SVG social image are present.
- All 136 HTML shells are covered by the repository's automated checks for CSP/referrer/permissions metadata and safe external new-tab links. This is a static repository-wide check, not a manual reading or screenshot audit of every route.

### Existing features confirmed in source

- Primary seven-section navigation for Home, Academy, Research, Security, About, Trust Center and Contact; responsive navigation, active-route state, accessible skip link and keyboard focus styling.
- Academy discovery across 116 tracks, search and level filtering; course access checks; member-only lessons/questions; progress; notes; bookmarks; graded assessment submission through server-side RPC; member dashboard/history; certificate issue and public verification code flow; founder/admin console and manual premium-enrolment review.
- Email/password sign-up and sign-in, confirmation-resend, password-reset request and update, session persistence/refresh, sign-out and a Google OAuth entry point. Google is not verified as operational until owner-controlled Google credentials and Supabase provider settings are configured and tested.
- Five searchable educational research field notes with reference links; Security hub, local checkup, browser-only labs and utilities; English/Urdu interface toggle; contact form validation and mailto draft behavior.

### Live Academy counts and data integrity

A read-only query on 14 December 2026 confirmed 116 courses, 98 premium courses, 880 lessons and 1,106 quiz questions. All 1,106 quiz questions have matching private answer-key rows. These are current database counts, not estimates. Premium payment verification remains manual; no card checkout is connected. The public course catalogue does not mean all protected material is available without an authenticated entitlement.

### Current security review

- RLS is enabled on all 14 inspected public and private Academy/profile/activity tables.
- Member profile, progress, notes, bookmarks, quiz attempts and activity rows use owner/admin scoping. Protected lesson/question reads use the existing course-access check.
- The four inspected `app_private` record tables (certificates, entitlements, purchase requests and answer keys), plus the public course catalogue and legacy quiz table, have no direct browser-role grants. Their six Security Advisor “RLS enabled, no policy” notices are consistent with default-deny/private access; adding broad policies would reduce security and is not recommended.
- Inspected private `SECURITY DEFINER` functions use an empty `search_path`; no database schema, data, grants, policies or Auth settings were changed during this audit.
- Supabase still reports leaked-password protection disabled. The project is on the Free plan and this setting remains a documented limitation; it is not represented as enabled.
- Fourteen unused-index notices are advisory only. No index was removed without workload/query-plan evidence.

### Honest verification boundary

The repository's static checks and current database inventory were inspected. This pass did not create or mutate accounts, test real email delivery, complete OAuth, read protected lessons as a test student, submit a real quiz, write progress, issue a certificate or verify a real premium payment. Nor does a source scan prove the deployed HTTP headers or a complete assistive-technology experience. These remain explicit release gates.

**Production safety:** this audit did not change `main`, deploy a release, modify Supabase, or touch user records. Follow-up code and documentation are isolated in `v2.0/phase-02-security-hardening` and PR #4 for review.


## Institutional brand refresh and current CI — 14 December 2026

The current V2.0 working branch now includes a controlled institutional palette pass and navigation/footer cleanup. Commit: `db665bfa7eb007391d56d525884d01845ec7d42f`; branch: `v2.0/phase-02-security-hardening`.

- Shared CSS now uses the directive palette through the existing global and V2 tokens: deep navy `#101B2A`, primary blue `#172B49`, off-white `#F4F3EE`, lime `#D8ED65`, muted grey `#53657A`, and white.
- The brand favicon, PWA theme/background colors, account-panel accents and shared CSS colors were aligned with the institutional palette. The PWA shell cache was advanced to `zero-labs-shell-v47`.
- The homepage canonical and Open Graph URL now use the canonical project root `https://myousaf4qwer-svg.github.io/zero-labs/` (not the redundant `index.html` path).
- Homepage wording now uses the requested educational/research positioning and identifies the founder as Founder & Project Lead. Footer includes direct links to Privacy Policy, Terms of Use and Responsible Disclosure anchors in the Trust Center.
- Contrast calculations for representative theme pairs: primary blue/off-white 12.79:1, deep navy/off-white 15.59:1, muted grey/off-white 5.38:1, lime/deep navy 13.38:1, white/primary blue 14.21:1. These are color-pair calculations, not a complete automated or manual WCAG audit of every state.
- PR branch CI run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384) completed successfully: 25/25 workflow steps passed, including the repaired cache-version regression assertion.

The PR remains unmerged and is not deployed. Production `main` remains at `9eb844db0bdf0ac3a3f5a047d340c2f111c052e9`. No Supabase schema, data, policy, grant, user, payment or Auth setting was modified. A fresh visual screenshot sweep and real authenticated QA have not been run after this styling commit.


## Academy catalogue refinement — subject taxonomy

The current candidate includes a Subject Area control in the Academy course finder. Its nine categories are a deterministic display facet derived from stable course IDs, covering all 116 tracks. Course card category badges and the category dropdown are linked to the same helper; search, competency level and subject category combine, and Clear Filters resets all controls. No course data, access decisions or Supabase records are changed. PR CI run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) passed 26/26 steps, including full 116-ID category coverage. Browser-level viewport and interaction QA remains pending.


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


## Production release — final status

The V2.0 review has now been merged and deployed. The previous candidate-only status notes are historical; the release commit, successful production CI/Pages workflow and remaining verification limits are recorded in the Production release verification section below.


## Post-release browser evidence

The live Home, Academy, Research, Security, About, Trust Center and Contact routes have all been fetched successfully (HTTP 200) after the V2.0 deployment. A live Academy interaction confirmed 116 courses, nine subject options, 10 matching Network & Connectivity courses and restoration to 116 after clearing. At a 320px browser viewport the document width remained 305px with no horizontal overflow. Full details and the remaining untested viewport, accessibility and authenticated flows are recorded in section 25 of `TESTING_REPORT.md`.


## Logo color correction — 14 December 2026

A focused brand-asset correction restores the original logo colors from the pre-V2.0 source: `#2649D8` blue, `#F4F2EC` off-white and `#D7F16A` lime. The favicon, shared brand mark, account logo treatment, course watermark and PDF-style course watermark are included. The global V2.0 institutional design tokens and general application theme are intentionally unchanged. The cache/version pair advances to `zero-labs-shell-v48` and `platform.css?v=40`; a CI assertion protects the logo palette from accidental drift.


## Institutional design-system update — 14 December 2026

The shared CSS adds reusable type, spacing, radius, shadow and surface tokens; a persistent light/dark mode control; system-preference detection; and a runtime browser theme-color update. Dark mode is scoped to the presentation layer and does not change user data or backend access. The original ZERO LABS vivid-blue logo colors are preserved. Decorative automatic motion is reduced in selected ambient and Academy elements. CI validates the core design/theme implementation and cache consistency. No Supabase data, schema, policy, grant, Auth or payment configuration was changed.


## Institutional homepage, founder and About structure — 14 December 2026

The V3 editorial presentation adds a mission-led homepage hero, a two-column founder/project-lead overview and a structured About page with purpose, mission, vision, values, divisions, approach, founder profile and closing signature. Biography copy is grounded in the publicly stated purpose and direction of the project; no qualifications, certifications, employment, awards or years of experience are claimed.

Repository inspection found no approved founder portrait asset. The new founder panels therefore use abstract ZERO LABS geometry and a YZ monogram, labelled as an identity mark rather than a photographic likeness. The existing Z-mark header logo and favicon remain unchanged. The implementation stays on HTML, CSS and vanilla JavaScript and does not alter Supabase schema, data, authentication, entitlements or access policies. See `DESIGN_SYSTEM.md` for the design and brand specification.


## Post-deployment responsive and theme verification — 14 December 2026

The deployed homepage and About page were browser-tested at 320px, 375px, 425px, 768px, 1024px and 1440px. All tested widths reported no document horizontal overflow, and the inspected header controls did not overlap. At phone widths the founder graphic appears before the founder text; the wider tablet/desktop layout uses the intended two-column composition. The About theme switch was tested in both directions, including dark-mode persistence after a reload.

Two reusable SVG wordmark lockups were added for light and dark surfaces. They reuse the retained vivid-blue Z-mark; the shared navigation logo and favicon were not replaced. The About page Twitter metadata now agrees with its updated title and description. See `TESTING_REPORT.md` and `DESIGN_SYSTEM.md`.


## Academy expansion — 14 December 2026

Forty course records and protected lesson/assessment material were added to the existing Supabase Academy model. The verified catalogue contains 156 tracks (44 standard, 112 premium), 1,148 lessons, 1,454 assessment questions and 1,454 private keys. Existing authentication, RLS, member entitlements, progress, roles and manual payment approval were preserved.

## Department-first Academy redesign — 14 December 2026

The course database now contains **195 courses across nine academic departments**: **68 standard tracks**, **127 premium masterclasses**, **1,412 protected lessons**, **1,796 graded questions** and **1,796 private answer keys**. Database checks report zero missing answer keys, zero lesson-count mismatches and zero premium invariant failures.

The 39 additions include Assembly, Nix, GDScript, Visual Basic .NET, VBA, Groovy, Zig, MicroPython, Lisp, Elixir, Objective-C, Haskell, Delphi, Fortran, Erlang, Julia, Clojure, Gleam, Ada, F#, OCaml, COBOL, Prolog, Solidity, Mojo, Odin and Elm, plus AI integration, agent workflows, data analytics, cloud DevOps, e-commerce, CRM, project management, documentation, remote collaboration, copywriting, brand design and freelance financial operations.

The Academy has separate departments for Cybersecurity & Ethical Hacking; Software Engineering & Programming; AI, Data & Automation; Cloud, DevOps & Platform Engineering; Networks, Hardware & Emerging Systems; Digital Marketing & Growth; Freelancing & Business Operations; Design & Creative Media; and Professional Practice & Communication. Premium programmes are grouped inside their matching departments.

A content-quality pass rewrote **356 existing lessons** across the earlier programming, business and selected cybersecurity tracks. Content includes course-specific concepts, specialist detail, tools, code or case examples, validation/failure modes and practical project briefs.

No exact duplicate course titles were found. Similar subjects were retained as distinct levels or specialisms to protect existing progress, notes, bookmarks, purchase records and entitlements. No course records were destructively deleted.
