# ZERO LABS V2.0 Candidate Changelog

**Date:** 14 December 2026  
**Branch:** `redesign-v2`  
**Production:** unchanged; this is not a production release.

## Added
- Institutional homepage content structure for the organization, three divisions, selected courses, verified Academy metrics, existing research notes, founder, trust and contact.
- Primary navigation for Home, Academy, Research, Security, About, Trust Center and Contact.
- Dedicated `security.html` defensive resources hub.
- Branded `social-preview.svg` share-card asset.
- Canonical URL, Open Graph and Twitter card metadata across the indexable page routes; 404 and offline routes are noindex.
- Supabase password-reset request and recovery-password UI path.

## Improved
- Academy overview separates full catalogue size (880 lessons) from account-accessible learning progress.
- Research notes use one source list and avoid describing educational notes as formal peer-reviewed publications.
- About page now includes mission and vision without invented founder credentials.
- Trust Center better explains actual account, learning, activity and manual-enrolment data flows; certificate status now matches the current database state.
- Contact form has required/minimum-length validation and explains that it opens an email draft, not a direct submission.
- Service-worker shell cache incremented and Security hub added to precache.
- V2 institutional palette, reusable design tokens, responsive homepage components and reduced-motion treatment added.

## Preserved
- Existing course routes, protected lesson/quiz access, progress tracking and Supabase architecture.
- Existing email sign-in/sign-up, Google OAuth UI and premium manual-verification workflow.
- Existing Checkup, Labs, Toolbench, Services, Trust and Contact destinations.
- Existing Android application source and database structures.

## Not yet verified
- Real account registration/confirmation, Google OAuth, password-reset email delivery, signed-in lesson/quiz/progress, admin workflows and certificate issuance.
- Server-side contact submissions and spam controls.
- Social-platform support for SVG Open Graph images; use a raster fallback where a crawler rejects SVG.
- Full accessibility, performance and manual screenshot review across all 131 HTML routes.

- Added `TESTING_REPORT.md` to distinguish tested branch-preview behavior from authentication/backend flows that still need a designated QA account.


## Academy member dashboard continuation
- Added a member-only Continue Learning panel based on accessible course progress.
- Added the latest five assessment results, including score, submission date and pass/review status.
- Kept the dashboard hidden for signed-out users and isolated assessment-history failures from progress rendering.
- Reused existing Supabase tables/RLS; no schema or data migration was performed.


## Research library expansion
- Added text search, category filters, counts and empty states for the five existing educational field notes.
- Added five individual detail routes with three-part explanations, practical checklists, official references and transparent author/review status.
- Added new routes to quick search, sitemap and service-worker cache.
- Advanced shared stylesheet version to v37 and service-worker shell to v41.

- Expanded Research search to index the complete educational note content, checklists and source metadata after a QA search-gap was identified.


## Academy and SEO verification continuation
- Added four member-only Academy dashboard summary metrics using the signed-in member's accessible track progress and latest five assessment attempts.
- Unit-tested the exact renderer with synthetic records (2 started, 1 completed, 70% average, 50% pass rate).
- Audited all 136 HTML shells for metadata/security-policy/CSS-version consistency; sitemap has 133 unique URLs.
- Added the referenced 1200×630 social-preview SVG and a CI guard that checks every local Open Graph/Twitter image target.
- Added deployment and rollback guidance in `DEPLOYMENT_V2.md`.


## Final candidate verification snapshot
- Final source/asset guard commit: `862cb92ec6ae1649fbfdb2583641e49a9f66bd4e`.
- Security and quality workflow run `49298502781`: all 22 job steps passed.
- Final tested UI versions at that commit: `platform.css?v=38`, service-worker shell `zero-labs-shell-v42`.
- All 136 HTML route shells were checked for page metadata and browser-policy consistency; sitemap contains 133 unique URLs.
- Candidate remains in draft PR #1. Production `main` and the recovery branch remain unchanged.

## Academy workspace update
- Added a member-only account summary to the Academy dashboard with the profile display name, signed-in email address and account creation date when available. Values are sourced from the existing authenticated session and existing profiles row; no new tables, RPCs or credentials are introduced.

## Academy dashboard update
- Added a Completed Tracks list for tracks with all lessons completed in the signed-in member's already-accessible course set. No new enrolment concept, table or database write was added.


## Trust Center policy index continuation
- Expanded Trust Center into nine anchor-linked policy areas: authorization, privacy, terms/acceptable use, responsible disclosure, security contact, data handling/retention, account security, architecture overview and limitations.
- Made configuration gaps explicit: account email delivery and reset completion, Google OAuth credentials, MFA status, record retention schedule, 24/7 response and server-side contact submission are not represented as active services.
- Added a CI assertion for the Trust Center policy IDs and shared navigation/card anchors.
- Advanced the service-worker shell cache to `zero-labs-shell-v43` so installed clients refresh the updated shared application script.
- These changes remain on `redesign-v2`; they are not live until an approved release is deployed.


## Production deployment — 14 December 2026
- ZERO LABS V2.0 merged into `main` as commit `01599be87520c70163ad43190c036bb9048cd63c` through PR #1.
- GitHub Pages deployment run [49306195263](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306195263) completed successfully.
- Production security/quality run [49306198421](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306198421) passed all 23 steps on the merge commit.
- Live fetches returned HTTP 200 for Home, Academy, Research, Security and Trust Center. The Home response showed the new institutional hero, three divisions, featured learning, verified catalogue counters, research highlights and founder/trust/contact sections.
- The deployed Trust Center language now describes the current published website rather than a release candidate. The service-worker shell cache advances to `zero-labs-shell-v44` for this final wording update.
- No Supabase schema, user rows, RLS policies or authentication provider settings were changed. Real member and email-provider regression remains a follow-up; Google OAuth and card checkout are not represented as enabled.


## Production baseline audit and accessibility follow-up — 14 December 2026
- Re-enumerated the production repository: 190 tree entries, 136 HTML routes, 116 Academy course routes, five Research note detail pages and the Android WebView source.
- Verified catalogue values directly from Supabase: 116 courses (98 premium, 18 standard), 880 lessons and 1,106 assessment questions.
- Inspected RLS policies, browser table privileges, and private SECURITY DEFINER routine settings without changing the database.
- Identified and fixed the account modal's keyboard focus trap so it includes visible links and all normal form controls.
- Added a GitHub Actions regression check for the dialog's focusable elements and Escape/Tab behavior.
- Bumped the service-worker shell to `zero-labs-shell-v45` and canonical stylesheet to `platform.css?v=39`; the Home and Academy entry pages now use v39.
- These changes were later merged to production and deployed as documented in the final release record.


## Follow-up regression result — 14 December 2026
- The account-dialog keyboard focus trap and stylesheet/cache update passed GitHub Actions [run 49310574838](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310574838), **24/24 steps**, on `redesign-v2` commit `d40a558107484c37e48935d9c9421b34808e34f3`.
- This result covers static repository and CI assertions; real authenticated account journeys and email delivery remain pending.
- No Supabase mutation occurred as part of the follow-up branch work.


## Production release — 14 December 2026
- PR #2 merged to `main` as `0babaa475d167ed4aeb667b97176b591d651fee7`.
- GitHub Pages run [49312787537](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312787537) succeeded; production security/quality run [49312790104](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312790104) succeeded.
- Post-deploy public HTTP 200 checks passed for Home, Academy, Research, Security, Trust Center and Contact, as well as the service-worker source.
- Published service-worker cache is `zero-labs-shell-v45`; canonical stylesheet is `platform.css?v=39`.
- No Supabase schema, data, accounts, policies, grants or provider configuration was changed.


## 14 December 2026 — Institutional brand refinement (PR #4)

- Applied ZERO LABS V2.0's deep navy, primary blue, off-white, lime and muted-grey palette through the shared CSS token system and existing brand colors.
- Updated favicon and PWA theme/background colors.
- Corrected homepage canonical/Open Graph URL to the project root.
- Refined homepage positioning and founder title; added footer shortcuts to Privacy Policy, Terms of Use and Responsible Disclosure.
- Bumped the service-worker shell cache to v47.
- Reconciled audit, feature inventory, redesign plan, testing and security review documentation with current production and live Supabase evidence.
- CI passed 25/25 steps in run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384).
- This work remains on an unmerged review branch; production deployment and authenticated QA are pending.


## Academy subject filter — 14 December 2026

The Academy catalogue now adds a third discovery control, **Subject Area**, alongside the existing free-text search and competency-level filter. Nine display categories are derived deterministically from existing course IDs: Foundations & Systems; Identity & Access; Detection & Response; Network & Connectivity; Cloud & Platform; Application & Software; Governance, Risk & Privacy; Hardware & Emerging Technology; and Architecture & Assurance.

Every one of the 116 existing course IDs maps to exactly one category. The category appears on each course card and is available as a combined filter with search and level; Clear Filters resets all three controls. This is a frontend classification only: no Academy database record, course slug, price, entitlement, content, lesson or assessment changed.

GitHub Actions run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) passed **26/26 steps**, including the category taxonomy check (9 unique categories, 116 unique course IDs, no unmapped courses, card metadata and reset wiring). It remains a source/CI validation; a fresh browser interaction test at all target viewport sizes has not been run.


## 14 December 2026 — Academy catalogue subject filters (PR #4)

- Added nine subject-area facets derived from the existing 116 course IDs.
- Added category labels on course cards and combined subject, level and text filtering.
- Clear Filters now resets all three discovery controls.
- CI verified all 116 courses map to exactly one category; run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) passed 26/26 checks.
- No Supabase/database records or existing course access rules changed; not deployed to production.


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


## 14 December 2026 — V2.0 production release

- Merged PR #4 into production `main` as `6c8a6bee49942196ca0b52de5ece7d6604e367d6`.
- Deployed successfully through GitHub Pages workflow [49322289795](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322289795).
- Production security/quality workflow [49322292895](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322292895) passed all 26 steps.
- V2.0 includes the institutional brand refresh, Academy subject filtering and documentation updates.
- Supabase was unchanged; real browser screenshots, assistive-technology and authenticated QA remain follow-up verification work.


## 14 December 2026 — Original ZERO LABS logo colors restored

- Restored the original vivid-blue, off-white and lime treatment in the favicon and the in-page, account and course/PDF logo marks.
- Restored the logo-specific blue shadows and course watermark border without reverting the V2.0 institutional site palette, component styling or layout.
- Preserved the V2.0 browser/PWA theme colors; those describe the application shell, not the logo artwork.
- Advanced the canonical stylesheet to `platform.css?v=40` and the service-worker shell cache to `zero-labs-shell-v48` so installed and returning clients can refresh the corrected assets.
- Added a dedicated GitHub Actions validation step for the original logo colors and cache/version consistency.


## 14 December 2026 — Institutional design system and appearance controls

- Consolidated the Inter-first / Manrope-fallback typography stack, spacing scale, component radii, surface tokens and reusable shadow tokens.
- Refined shared navigation, button, form and card treatments for a more consistent institutional interface.
- Added an accessible light/dark appearance switch. New visitors follow the operating-system preference; an explicit choice is saved locally and applied across site routes.
- Updated the browser theme-color meta tag when the appearance changes; the original ZERO LABS vivid-blue logo is unchanged in both themes.
- Reduced continuous decorative motion in the homepage orbital treatment, atmospheric accents and Academy progress decoration while retaining hover/focus feedback and the existing reduced-motion support.
- Advanced the shared stylesheet to `platform.css?v=41` and service-worker shell cache to `zero-labs-shell-v49`.
- Added CI assertions for the design tokens, theme switch, persisted preference, dark-surface selectors and cache versions.
- No Supabase schema, data, accounts, policies, grants, authentication provider or payment configuration was changed.


## 14 December 2026 — 320px mobile header refinement

- Reduced the compact menu button padding and type size below 430px to keep the full header control row within a 320px viewport.
- Preserved the theme toggle, search, language picker and account control.
- Advanced stylesheet version to `platform.css?v=42` and service-worker cache to `zero-labs-shell-v50`.
- Added CI validation for the compact mobile menu rule and cache consistency.


## 14 December 2026 — Full-width mobile header controls

- Reworked the compact header into a separate full-width control row at 430px and below.
- Assigned explicit mobile widths to theme toggle, search, language selector, account and menu controls to prevent their combined minimum widths from overflowing narrow screens.
- Advanced stylesheet/cache to `platform.css?v=43` and `zero-labs-shell-v51`.
- Updated CI coverage for the complete mobile control row.


## 14 December 2026 — Institutional editorial homepage, founder and About redesign

- Re-art-directed the homepage with an editorial institutional hero and the specified mission-led statement and calls to action.
- Replaced the compact founder teaser with a two-column founder/project-lead profile, a non-photographic geometric identity panel and links into the About profile.
- Rebuilt About into purpose, mission, vision, five core values, three divisions, operating approach, founder profile and closing statement.
- Kept the current recognizable ZERO LABS Z-mark, wordmark and favicon. Added only a secondary geometric zero motif for page art direction.
- Added `DESIGN_SYSTEM.md` documenting the brand palette, typography, layout, dark mode, logo governance and accessibility approach.
- Advanced stylesheet/cache to `platform.css?v=44` / `zero-labs-shell-v52`.
- No Supabase schema, data, account, Auth, policy, grants or payment configuration changed.

- Added a low-distance, reduced-motion-aware reveal to the homepage hero while preserving an entirely static experience for users who request reduced motion.


## 14 December 2026 — Brand lockups and responsive QA record

- Added standalone SVG wordmark lockups for light and dark surfaces while keeping the original live header Z-mark and favicon unchanged.
- Updated the About page Twitter title and description to match its new Independent Security Office presentation.
- Recorded live responsive browser results at 320px, 375px, 425px, 768px, 1024px and 1440px for both homepage and About page.
- Recorded light/dark theme colors and reload persistence verified on the deployed About page.


## 14 December 2026 — Premium Academy collection and readability redesign

- Rebuilt the Academy premium catalogue introduction into a dedicated specialist collection with clear curriculum facts, a visible enrolment/access explanation and a structured programme index.
- Elevated premium course cards with a consistent expert-series label, stronger title and body typography, high-contrast subject labels, clearer USD pricing and more visible progress/entry states.
- Gave the premium masterclass featured on the homepage a matching dark, high-contrast treatment so it is visually distinct from standard tracks.
- Preserved course URLs, catalogue filtering, entitlement checks, administrator access, manual payment verification, saved progress and existing account behavior.
- Advanced the canonical stylesheet to `platform.css?v=45` and the service-worker shell cache to `zero-labs-shell-v53`.
- Added CI checks for premium structure, contrast palette, typography, responsive breakpoints, and the existing course access/filter hooks.
- No Supabase schema, data, accounts, authentication providers, policies, grants or payment configuration changed.


## 14 December 2026 — Premium collection responsive geometry correction

- A live viewport inspection found that two decorative orbital pseudo-elements expanded the internal scrollable area of the premium panel and access card, although the page itself did not show document-level horizontal scrolling.
- Repositioned and constrained both decorative elements to stay within their parent surfaces at narrow and wide viewports.
- Advanced stylesheet/cache to `platform.css?v=46` / `zero-labs-shell-v54`.
- Added CI assertions for the bounded orbital geometry.

## 16 December 2026 — Mobile homepage refinement

- Reduced homepage hero spacing and typography on narrow screens.
- Preserved the main attributed operations-centre photograph, credit and licence caption.
- Removed only the secondary thumbnail on screens up to 480px to shorten the mobile first screen.
- Compactly wrapped the institutional fact rail without changing its content or desktop presentation.
