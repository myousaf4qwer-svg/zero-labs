# ZERO LABS — existing feature inventory

**Baseline:** `0557ef1fa8528ae66b6f84c1b3ee066b68df4d14` on 2026-12-14  
**Production:** https://myousaf4qwer-svg.github.io/zero-labs/  
**Source of truth:** repository implementation, live site observations and read-only database inspection.

Status meanings:
- **Present · live-tested:** feature was interacted with in the public browser.
- **Present · source/database verified:** code and/or live database evidence exists, but full member journey was not exercised.
- **Present · not end-to-end tested:** visible feature exists, but safe end-to-end verification needs a real member, an admin account, external provider configuration or an actual email application.
- **Missing / incomplete:** not found or materially incomplete in the current implementation.
- **Not applicable:** deliberately no backend behavior is provided.

## Public route inventory

| Area | Existing route(s) | Actual purpose / implementation | Status |
|---|---|---|---|
| Home | `index.html` | Platform introduction, Academy previews, catalogue stats, manual premium note, checkup and services CTAs | Present · live-tested |
| Academy catalogue | `academy.html`, legacy `courses.html` | 116 courses; search, level filter, progression and premium catalogue | Present · live-tested |
| Course detail pages | 116 `course-*.html` routes | Course metadata and sign-in gate; premium pages show learning blueprint/outcomes/toolkit/capstone | Present · source/live sample verified |
| Member learning | Rendered by `premium.js` on course routes | Protected lessons, questions, progress, notes, bookmarks, attempts, certificate issue flow | Present · not end-to-end tested |
| Research | `research.html` | Five defensive field notes and external primary-source reference shelf | Present · live-tested; publication archive incomplete |
| Security baseline | `checkup.html` | Eight-item personal checklist stored in local browser storage | Present · live-tested |
| Practice labs | `labs.html` | Four browser-only defensive decision scenarios | Present · live-tested |
| Toolbench | `tools.html` | URL anatomy parser, SHA-256 sample text digest and security-header explainer | Present · live-tested |
| Services | `services.html` | Six possible scoped service categories and authorization-first process | Present · live inspected; not evidence that engagements are active |
| About/founder | `about.html` | Founder introduction and clarity/responsibility/progress values | Present · live inspected |
| Trust | `trust.html` | Authorization, privacy/minimization, data handling, limitations, FAQs | Present · live inspected; needs correction and expansion |
| Contact | `contact.html` | Brief form creates an email draft using `mailto:`; direct email and WhatsApp links | Present · live inspected; no server-side submission |
| Certificate verification | `certificate.html` | Public verification input calls a verification RPC | Present · source verified; live DB has zero issued records |
| Error/offline | `404.html`, `offline.html` | Standalone not-found and offline experiences | Present · source verified |
| Android wrapper | `android/` | WebView container for the live website; HTTPS-only and restricted host configuration | Present · source verified; not built/tested in this audit |

## Member identity and account controls

| Feature | Where implemented | Status / qualification |
|---|---|---|
| Email/password sign-in | `premium.js` / Supabase Auth | Present · not tested against a real account |
| Email registration | `premium.js` / Supabase Auth | Present · SMTP/signup project configuration not independently verified in this pass |
| Confirmation email resend | Auth modal | Present · not tested end-to-end |
| Session persistence and PKCE flow | Supabase client initialization | Present · source verified; session refresh not tested with an account |
| Sign-out | Auth modal | Present · not tested with an account |
| Google OAuth UI call | Auth modal | Present · not operational until Google provider credentials/configuration are set in Supabase |
| Password recovery / forgot password | Auth modal | **Missing** in inspected current UI |
| Founder console | Auth modal | Present · not tested; dashboard, activity and manual premium review calls exist |
| Activity events | `activity_events` table and browser insert | Present · source/database verified; signed-in page activity is recorded |
| Admin purchase review | Auth modal + RPC functions | Present · manual payment verification only; not exercised |

## Academy and database inventory

Live database counts:

| Dataset | Rows / verified count |
|---|---:|
| `public.academy_courses` | 116 |
| Standard / premium courses | 18 / 98 |
| `public.academy_lessons` | 880 |
| Standard / premium lessons | 96 / 784 |
| `public.academy_quiz_questions` | 1,106 |
| `app_private.academy_quiz_keys` | 1,106 |
| Lesson count mismatches | 0 |
| Missing / orphan answer keys | 0 / 0 |
| Invalid answer indexes | 0 |
| `public.academy_progress` | 1 record |
| `public.academy_quiz_attempts` | 0 records |
| `public.academy_notes` / `academy_bookmarks` | 0 / 0 |
| `app_private.academy_purchase_requests` | 1 request |
| `app_private.academy_entitlements` | 4 records |
| `app_private.academy_certificates` | 0 records |

Existing Academy controls verified from source/database:
- Lesson and quiz content fetched after member session and course-access verification.
- Progress stored by user and course.
- Quiz answers sent for server-side grading through `submit_academy_quiz`; the pass mark shown in the platform is 70%.
- Notes and bookmarks are user-owned records.
- Recent assessment attempts are read for the signed-in user.
- Certificate issuance and verification routines exist; a completion record is not the same as an accredited qualification.
- Premium entitlement is course-specific and reviewed manually by the founder after external payment verification.

## Live-tested public interactions

- Responsive document width: no horizontal overflow observed at 320, 375, 425, 768, 1024, 1440px.
- Mobile menu open/close.
- Quick search and Escape close.
- English/Urdu language switch, including RTL.
- Checkup toggle and reset.
- Practice-scenario response feedback.
- URL anatomy utility.
- SHA-256 digest generation (64 hex characters).
- Academy search, Beginner filter and clear filter.

No console/page errors were observed during this interaction run.

## Integrations and delivery

| Integration | Current use | Status |
|---|---|---|
| GitHub Pages | Static production hosting | Deployment workflow on baseline passed |
| GitHub Actions | Security/quality and Pages deployment; Android APK workflow | Workflow source and latest baseline checks inspected |
| Supabase Auth | Member authentication | Configured client-side; end-to-end auth not tested |
| Supabase Postgres/Data API | Academy data, progress, private keys, purchases, events | Read-only project audit completed |
| jsDelivr | Pinned Supabase JS UMD library | Source verified; no browser dependency failure observed |
| Browser local storage | Checkup and language preference/session-scoped page event deduplication | Checkup and language tested |
| Email client | Contact form creates a draft only | No server submission endpoint |
| Google OAuth | Provider-specific sign-in request | Supabase Google provider still requires configuration |
| Payment gateway | None connected to the website | Manual external payment and founder verification; no card checkout |
| Service worker / web manifest | Public shell caching and installability metadata | Present; offline protected learning remains unavailable without a session/network |

## Explicitly not claimed as working

Real account registration, email delivery, password recovery, session persistence across separate browsers, member lesson loading, cross-device progress, graded assessment submission, certificate issuance, admin approvals, Google OAuth, payment collection, and server-side contact submission were not tested end-to-end during this audit.


## V2.0 candidate inventory update — 14 December 2026

| Area | Existing capability retained | V2 candidate changes | Verification status |
|---|---|---|---|
| Global shell | Shared renderer, search, Urdu/English switch, mobile menu, footer, scroll progress | Institutional seven-destination navigation; consistent division links and brand signature | Browser preview; mobile menu exercised |
| Homepage | Academy CTA, checkup CTA, course metadata, service and ethical-use copy | Organization, Academy/Research/Security divisions, curated featured courses, audited statistics, five-note highlights, founder, trust and contact sections | Browser preview at six widths; no horizontal overflow |
| Academy | 116 course routes, filters/search, member gates, lessons, quizzes and progress | All-catalogue 880 lesson figure corrected; catalogue/access distinction explained | 116 course cards and filters tested; authenticated user flow pending |
| Research | Five existing educational notes and primary references | Single source list, one principles section, note anchors, evidence/limitations wording | Five note cards rendered in branch preview |
| Security | Checkup, browser-only Labs, local Toolbench, service-scope information | New centralized Security hub | Four resource destinations rendered |
| About | Founder and values | Explicit mission and vision; no fabricated qualifications | Branch preview content checked |
| Trust | Privacy, authorization and security boundaries | Account/Academy/activity/enrolment data-flow disclosure; certificate status corrected; retention-schedule gap disclosed | Content/source check; live user data not modified |
| Contact | Email-draft contact form | Native type/description validation and clearer draft-only messaging | Required/min-length attributes checked; no email sent |
| SEO | Existing titles/descriptions, sitemap, robots and security.txt | Canonicals, social sharing metadata and branded SVG preview; route canonical for legacy course-catalogue alias | Source metadata added; crawler compatibility still needs external validation |
| Offline/PWA | Manifest and service worker | Cache version increment and Security hub precache | Static syntax/source check; offline real-browser test pending |
| Account | Supabase email auth, member records, Google OAuth UI | Password-reset request and recovery-password UI | Code/source check only; real email flow pending |
| Database | Existing Supabase schema/RLS | No schema or data changes | Read-only review only |


## Academy member workspace — incremental V2 update

- **Continue learning:** member-owned progress is mapped to existing courses. Accessible courses with partial progress are displayed with lesson counts, a progress bar and a direct course link.
- **Assessment history:** the latest five attempts are displayed with course name, score, date and pass/review status.
- **Access boundary:** the dashboard is hidden when signed out. Quiz-attempt retrieval is scoped to the current Auth user and governed by the existing `academy_quiz_attempts` RLS policy.
- **Graceful failure:** an assessment-history query error shows an unavailable message; it does not hide the progress list or prevent Academy use.
- **No schema change:** the UI consumes existing tables and policies only.


## Research library — incremental V2 implementation

- Five searchable educational field notes now have dedicated detail routes:
  - `research-note-001.html` — account security and email protection.
  - `research-note-002.html` — CSP and defensive browser headers.
  - `research-note-003.html` — backup isolation and restore testing.
  - `research-note-004.html` — responsible handling of public information and privacy risk.
  - `research-note-005.html` — server-side validation and complementary application controls.
- Research index now supports text search, category filtering, result counts, clear filters and empty state.
- Detail views include a publisher/review metadata row, no individual author claim, practical checklist, and official source links.
- Five routes added to global quick search, the sitemap and the service-worker core asset list.
- These remain educational field notes. No peer-reviewed publication, original publication date or individual byline is claimed.

- Research search index includes article sections, practical checklists and source names/context; individual notes have stable static routes, sitemap entries and service-worker precache.


## Trust Center policy-index update — V2 candidate
- The Trust Center now has direct section anchors for authorization/scope, privacy/local processing, terms/acceptable use, responsible disclosure, security contact, data handling/retention, account security, security architecture and service limitations.
- Claims are intentionally bounded: no retention period, safe-harbor or response-time promise, verified MFA, working Google OAuth, 24/7 incident response, server-side form submission or card checkout is claimed.
- This is a front-end transparency update only; no Supabase schema, policy, user row, account or provider configuration was changed.


## Follow-up source and backend verification — 14 December 2026
- Repository inventory: 190 Git tree entries; 136 HTML route files; 116 Academy course routes; five Research field-note routes; Android WebView wrapper; static Pages/PWA files.
- Live database-backed statistics: 116 total courses, 98 premium masterclasses, 18 standard tracks, 880 lessons and 1,106 assessment questions.
- Existing capabilities preserved: Supabase Auth integration, protected lesson and question access, server-side grading/private answer keys, member progress, bookmarks/notes, manual premium purchase review, admin entitlement management, certificate issuance/verification, browser-only checkup/labs/tools, English/Urdu translation, PWA and Android wrapper source.
- RLS and private routine grants were reviewed read-only. Member data is owner-scoped, private Academy tables are not browser-selectable, and the inspected private SECURITY DEFINER functions use empty search paths. No DB mutation took place.
- Limitations remain: email/provider journeys need test-member QA; Google OAuth needs owner credentials; leaked-password protection is disabled on the current Free plan; checkout is manual; Contact opens an email draft; current languages are English and Urdu.
- Accessibility follow-up: account dialog focus containment expanded to visible anchors, buttons, inputs, selects, textareas and explicit tabindex elements; CI assertion passed in run [49310756520](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310756520) (24/24) and the change was deployed in Pages run [49312787537](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312787537).


## Current-source feature reconciliation — 14 December 2026

This appendix is the current source-of-truth snapshot; older candidate/baseline labels above are historical notes.

| Area | Present implementation | Verification boundary |
|---|---|---|
| Public site | Home, Academy, Research, Security, About, Trust, Contact, Services and utility pages | Source and route inventory checked; every page has not been manually browser-tested |
| Navigation | Seven primary destinations, responsive menu, active states, quick search, English/Urdu selector | CI source assertions and earlier representative browser checks; no new screen-reader test in this pass |
| Academy | 116 tracks; 98 premium; 880 lessons; 1,106 questions | Live database counts verified read-only; no content or records changed |
| Lesson and assessment controls | Authenticated course access, protected lesson/question reads, server-side grading, saved progress, member notes/bookmarks and assessment history | Code, RLS and grants inspected; real learner journey not executed in this pass |
| Member dashboard | Continue learning, completed courses, recent assessment history and account summary | Renderer/source present; real authenticated cross-device testing remains pending |
| Authentication | Email sign-up/sign-in, confirmation resend, reset request/update, persisted PKCE session, logout, Google OAuth UI call | Google provider and live mail flows require owner configuration and a designated QA inbox |
| Premium | Entitlement-gated tracks, purchase requests, founder review/approval/rejection, manual verification | No online card checkout or automated payment processor is connected |
| Research | Five searchable educational field notes and primary-reference links | Not represented as peer-reviewed research or formal audits |
| Security | Local checkup, safe browser exercises, browser-only utilities, authorization-led guidance | No remote scanning or covert collection claimed |
| Trust | Nine policy sections cover authorization, privacy, terms, disclosure, data handling, accounts, architecture and limitations | Legal sufficiency and operational retention schedule still need owner review |
| Contact | Native validation and an email draft addressed to ZERO LABS | Email is not sent or stored by the site; server-side intake/spam protection is absent |
| Delivery/SEO | GitHub Pages, PWA service worker, manifest, favicon, robots, sitemap, canonical/OG/Twitter metadata and SVG preview | Static checks present; SVG social-crawler compatibility and host-level response headers remain deployment considerations |

### Preservation checklist

- [x] Existing HTML routes and 116 course pages retained.
- [x] Shared vanilla-JS renderer and CSS architecture retained.
- [x] Supabase Auth/session model retained.
- [x] Protected lesson and assessment architecture retained.
- [x] Member progress, notes, bookmarks, certificates and dashboard routes retained.
- [x] Manual premium enrolment and founder review retained.
- [x] Research, security, checkup, labs, utilities, Trust, About, Contact and PWA assets retained.
- [ ] Real Auth/Academy end-to-end regression with approved QA identities still required.
- [ ] Server-side Contact intake, payment gateway, Google OAuth credentials and host-level security headers are not currently connected/configured.


## Institutional brand system and current branch status — 14 December 2026

- **Brand tokens:** the shared stylesheet now maps the requested ZERO LABS palette into reusable global and V2 design variables. The favicon, PWA background/theme colors and account modal accents have been aligned; the service-worker shell is v47.
- **Homepage identity:** the hero/supporting copy and Founder & Project Lead title match the current project directive. Existing organization divisions, verified statistics, course previews, research notes, trust, founder and contact sections remain intact.
- **Navigation/footer:** all seven primary routes remain. The footer provides direct Privacy Policy, Terms of Use and Responsible Disclosure links to the Trust Center's existing policy anchors.
- **SEO:** the homepage canonical and Open Graph URL now resolve to the project root. Existing page-level metadata, social preview, robots, sitemap and structured data remain.
- **Regression:** PR run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384) passed all 25 workflow steps. This is repository CI, not a new live authenticated or all-viewports browser run.
- **Release status:** implementation is on the unmerged review branch. The production branch and Supabase backend remain unchanged.


## Academy subject-category filter — added in V2.0 branch

- **Course discovery:** three combined controls now exist: text search, competency level and subject area.
- **Nine subject areas:** Foundations & Systems; Identity & Access; Detection & Response; Network & Connectivity; Cloud & Platform; Application & Software; Governance, Risk & Privacy; Hardware & Emerging Technology; Architecture & Assurance.
- **Course cards:** each card exposes and displays its derived subject category. One helper derives the category from existing stable course IDs; no metadata has been guessed or inserted into the database.
- **Interaction:** changing any filter recomputes the visible card set and section visibility; Clear Filters resets search, level and category.
- **Coverage:** CI confirms 116 unique course IDs, nine unique categories and zero unclassified tracks in run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) (26/26 steps passed).
- **Release boundary:** no live browser screenshot/interaction sweep after this change is claimed. Production remains untouched.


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


## Production status after V2.0 release

The V2.0 institutional palette and Academy Subject Area facet are now in production. The subject filter exposes nine categories across all 116 existing tracks and combines with text search and competency level. All original route, Auth, lesson, assessment, entitlement, progress and certificate systems remain present. The release does not convert provider-dependent or manual processes into automated services.


## Post-release live verification

Live public checks now confirm HTTP 200 and expected content for Home, Academy, Research, Security, About, Trust Center and Contact. The Academy Subject Area selector is live and was interacted with: 116 total cards, 10 matches for Network & Connectivity, and 116 restored after reset. At 320px the page reported no document overflow. Remaining viewport, assistive-technology, Auth/email/OAuth and member-only journeys are not claimed tested; see `TESTING_REPORT.md` section 25.


## Appearance and visual system

- Institutional design tokens for Inter-first/Manrope-fallback typography, spacing, component radius, shadows, borders and surface colors.
- Persistent light/dark theme switch with system-preference default, local preference storage and dynamic browser theme-color metadata.
- Shared responsive button, navigation, card and input styling; original vivid-blue ZERO LABS logo remains intact in both themes.
- Reduced continuous decorative motion while retaining interactive states and support for reduced-motion preferences.


## Institutional brand and editorial presentation

- Editorial homepage hero with the “THINK IN SYSTEMS. DEFEND WITH INTENTION.” statement and direct Academy/Mission actions.
- Full About page: introduction, purpose, mission, vision, five values, three divisions, education/research/defensive-practice approach, founder profile and closing brand statement.
- Founder profile uses a two-column design with an abstract geometric identity panel; no synthetic or unapproved portrait is presented.
- Existing Z-mark and favicon retained; secondary zero geometry is used only as page art direction.
- Existing course cards, progress, research previews, navigation, authentication and Supabase-backed features remain on the existing HTML/CSS/vanilla-JS stack.


## Brand and editorial assets
- Reusable light/dark SVG ZERO LABS wordmark lockups in `brand/`, both built around the retained vivid-blue Z-mark.
- Updated About social metadata to the current Independent Security Office page title and description.
- Post-deployment responsive QA across six viewport widths, with no document horizontal overflow.


## 2026-12-14 Academy expansion

Current database verification: **156 courses (44 standard / 112 premium), 1,148 lessons, 1,454 assessment questions, 1,454 private answer keys**. Integrity verification returned zero missing private keys, zero course-to-lesson count mismatches and zero premium metadata/assessment invariant failures. Forty course routes, four category facets and service-worker precache entries are included in the release candidate.

## Department-first Academy redesign — 14 December 2026

The course database now contains **195 courses across nine academic departments**: **68 standard tracks**, **127 premium masterclasses**, **1,412 protected lessons**, **1,796 graded questions** and **1,796 private answer keys**. Database checks report zero missing answer keys, zero lesson-count mismatches and zero premium invariant failures.

The 39 additions include Assembly, Nix, GDScript, Visual Basic .NET, VBA, Groovy, Zig, MicroPython, Lisp, Elixir, Objective-C, Haskell, Delphi, Fortran, Erlang, Julia, Clojure, Gleam, Ada, F#, OCaml, COBOL, Prolog, Solidity, Mojo, Odin and Elm, plus AI integration, agent workflows, data analytics, cloud DevOps, e-commerce, CRM, project management, documentation, remote collaboration, copywriting, brand design and freelance financial operations.

The Academy has separate departments for Cybersecurity & Ethical Hacking; Software Engineering & Programming; AI, Data & Automation; Cloud, DevOps & Platform Engineering; Networks, Hardware & Emerging Systems; Digital Marketing & Growth; Freelancing & Business Operations; Design & Creative Media; and Professional Practice & Communication. Premium programmes are grouped inside their matching departments.

A content-quality pass rewrote **356 existing lessons** across the earlier programming, business and selected cybersecurity tracks. Content includes course-specific concepts, specialist detail, tools, code or case examples, validation/failure modes and practical project briefs.

No exact duplicate course titles were found. Similar subjects were retained as distinct levels or specialisms to protect existing progress, notes, bookmarks, purchase records and entitlements. No course records were destructively deleted.


## International interface and motion system — 2026-12-14

- Language picker: English, Urdu, Arabic, Simplified Chinese and Japanese.
- Local dictionary-based translation for navigation and common interface text; advanced lesson content may remain English until specialist review is complete.
- RTL direction and Arabic font fallbacks for Arabic and Urdu; system font stacks for Simplified Chinese and Japanese.
- Global reading progress indicator, scroll-triggered section reveals and refined Academy card hover motion.
- Reduced-motion preference is respected.
- Latest catalogue facts: 195 courses, 68 standard, 127 premium, nine departments, 1,412 lessons and 1,796 questions.
- CSS version 50; service-worker cache v58.


## Specialist institutional presentation — 2026-12-15

- Rebuild the homepage around specialist cybersecurity disciplines and a capability register.
- Feature application security, cloud/platform, detection engineering and incident response pathways.
- Add a professional method sequence: scope, evidence, risk, remediation and validation.
- Expand scoped service enquiries into nine technical capability areas with possible deliverables and clear availability/authorization boundaries.
- Replace abstract orbit/monogram art on the About page with an institutional profile register and accurate project description.
- Remove global animated ambient layers, pointer spotlight/tilt, scroll-progress and section fade scripts.
- Keep the five supported languages and the existing 195-track Academy catalogue, including genuine AI/data courses.
- Advance stylesheet to v51 and service-worker shell to v59.
- Preserve authentication, RLS, private quiz keys, entitlements, learner progress, administrator roles and payment verification.
