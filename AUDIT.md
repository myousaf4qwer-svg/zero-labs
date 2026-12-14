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
