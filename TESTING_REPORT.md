# ZERO LABS V2.0 — Testing Report

**Candidate branch:** `redesign-v2`  
**Test date:** 14 December 2026  
**Target:** Isolated branch preview. No production deployment.

## 1. Responsive layout

| Page template | 320px | 375px | 425px | 768px | 1024px | 1440px |
|---|---|---|---|---|---|---|
| Home | Pass | Pass | Pass | Pass | Pass | Pass |
| Academy | Pass | Pass | Pass | Pass | Pass | Pass |
| Research | Pass | Pass | Pass | Pass | Pass | Pass |
| Security | Pass | Pass | Pass | Pass | Pass | Pass |

**Result:** No document-level horizontal overflow was observed at the six tested widths on these four rendered templates. The report does not claim a manual screenshot review of every page or every nested course/lesson state.

## 2. Browser interaction checks

| Check | Result | Notes |
|---|---|---|
| Primary navigation | Pass | Seven primary destinations rendered with the page-active state. |
| Mobile menu | Pass | Open/close exercised at a 375px viewport. |
| Quick search | Pass | Search result interaction exercised; Escape closes the overlay. |
| Academy search | Pass | Search for Kubernetes exercised. |
| Academy level filter | Pass | Beginner filter exercised. |
| Academy Clear Filters | Pass | Catalogue returned to 116 visible courses. |
| Security hub | Pass | Four links rendered to Checkup, Labs, Tools and Research. |
| Research notes | Pass | Five existing note cards rendered; a single principles section remains. |
| Academy metrics | Pass | 880 catalogue lessons and 116 course cards displayed. |
| Contact native validation | Partial | Enquiry type is required; message requires at least 20 characters. Email-client launch was not triggered. |

## 3. Source checks

- JavaScript syntax check passed on the candidate application source during implementation.
- Service-worker source syntax check passed during implementation.
- CSS brace-balance check passed after the design-system additions.
- The existing production security workflow previously passed on the production baseline; a new final candidate workflow result must be reviewed before merge.
- SEO source metadata has been added to the 136 HTML route shells: canonical URL, Open Graph title/description/type/url/image, Twitter large-card metadata; `404.html` and `offline.html` are noindex. `courses.html` points its canonical URL to `academy.html`.
- `social-preview.svg` is included at 1200×630. Social-crawler compatibility for SVG must be verified on target services; use a PNG/JPEG fallback if a crawler rejects SVG.

## 4. Backend and security verification

- Supabase checks were read-only. No table, schema, record, role, grant, policy or auth-provider setting was changed for V2.
- Existing RLS and grants were reviewed: private answer keys remain in the non-exposed schema, Academy access remains gated, and member-owned progress/notes/bookmarks remain account-scoped.
- The existing leaked-password protection warning remains unresolved and is not presented as enabled.
- No privileged database key was added to frontend assets.
- Authentication state transitions, registration confirmation delivery, real password-reset email delivery, Google OAuth, protected lesson retrieval, quiz submission, progress persistence, logout, purchase approval and certificate issuance were **not** end-to-end verified with a dedicated QA account.

## 5. Known functional boundaries

- Contact form creates a `mailto:` draft; it does not submit to a ZERO LABS server. No server-side spam protection is claimed.
- Google OAuth still requires owner-created Google OAuth credentials and Supabase provider configuration.
- Password reset API/UI code is present, but a real inbox flow and recovery redirect must be tested before release.
- Five Research items are short educational field notes, not peer-reviewed papers or formal audit reports.
- Academy discovery and existing study access remain; a complete redesigned student dashboard and assessment-history experience remain future work.

## 6. Release decision

**Not release-approved.** The candidate is prepared on `redesign-v2` and must remain unmerged until final branch CI passes, authenticated user journeys are tested with approved QA accounts, and the SVG/raster social-preview compatibility decision is recorded. Production `main` and the recovery branch are intended to remain untouched.


## 7. Academy personal dashboard — isolated synthetic-data test

The latest V2 candidate commit was rendered with an in-page mocked Supabase client and synthetic member records; the mock CDN route prevented the real SDK from replacing the test client. No real account was signed in, no email was sent and no Supabase write was made.

| Scenario | Result |
|---|---|
| Authenticated-shaped session | Dashboard visible |
| Continue Learning | Cybersecurity Foundations displayed at 2/4 lessons (50%) |
| Assessment history | A latest 8/10 passed attempt rendered with date and course |
| Signed-out session | Dashboard hidden; sign-in prompt retained |
| Assessment-history query error | Error state shown while course progress remains visible |
| Console/page errors | None observed |
| Responsive widths | 320, 375, 425, 768, 1024 and 1440px all passed with no horizontal overflow |

This proves the UI rendering and data-shape handling only. It does not replace a real authenticated Supabase/RLS regression.


## 8. Research library/detail regression

The branch-pinned research preview was rendered from the latest candidate source.

| Check | Result |
|---|---|
| Research listing | Pass — five field-note cards and five categories |
| Search for “backup” | Pass — one matching backup/restoration note |
| Privacy category filter | Pass — one matching privacy note |
| Clear Filters | Pass — restored all five notes |
| Privacy detail | Pass — three explanatory sections, four checklist items and two NIST source links |
| Secure headers detail | Pass — three explanatory sections and two MDN references; response-header versus meta-element limitation is stated |
| Mobile/responsive widths | Pass — 320, 375, 425, 768, 1024 and 1440px showed no horizontal overflow |
| Browser errors | None observed |

The tests rendered the unpublished branch code in an isolated preview. They do not establish third-party source availability from every user network, nor do they represent peer-review or formal research validation.


## 9. Research search expansion retest

The search index was expanded to include the text of each note's sections, checklist items and reference names/context, not just the card title and summary.

| Search term | Result |
|---|---|
| `CSP` | Secure headers field note — 1 result |
| `passkeys` | Account security field note — 1 result |
| `recovery time` | Backup resilience field note — 1 result |
| `retention` | Privacy field note — 1 result |
| `parameterized queries` | Secure development field note — 1 result |

The article-by-article browser test also rendered all five routes. Each showed three explanatory sections, four practical checklist items, a source list, the publisher/review disclosure, and a working back-to-library link. Every external source link tested included `noopener noreferrer`. No console/page errors were observed. The responsive check passed for the Research library and detail pages at 320, 375, 425, 768, 1024 and 1440 CSS pixels.


## 10. Full route SEO and sharing-asset audit

A source-level pass checked all **136 HTML route shells** in seven batches. It found no missing page descriptions, canonical URLs on indexable routes, Open Graph titles/descriptions/images, Twitter card metadata, Content-Security-Policy meta, Referrer-Policy meta, or versioned shared CSS references. The 404 and offline shells carry `noindex,nofollow`.

The sitemap contains **133 unique URLs**, with no duplicates. The sitemap validator in the security workflow checks that local targets exist and that non-index pages are excluded.

**QA correction:** the first metadata sweep referenced `social-preview.svg` without the file existing in the candidate tree. This was caught by checking the target asset itself, the SVG has now been added, and the security workflow has a dedicated assertion that every local `og:image` / `twitter:image` reference resolves to a real file. This is recorded as a resolved candidate defect, not a production issue.

The homepage contains Organization structured data for ZERO LABS using only the verified organization name, URL, founder name, logo and general contact email. No founding date, qualifications, awards or unsupported social profiles are asserted.

## 11. Academy dashboard summary unit test

The exact V2 dashboard renderer was extracted from the candidate source and run with synthetic records, without loading the production Supabase SDK or connecting to the production database.

| Indicator | Synthetic fixture | Rendered result |
|---|---:|---:|
| Tracks started | 2 accessible tracks with progress | 2 |
| Tracks completed | 1 accessible track at all lessons complete | 1 |
| Recent assessment average | 8/10 and 6/10 | 70% |
| Recent pass rate | 1 pass of 2 recent attempts | 50% |
| Continue Learning rows | 1 in-progress course | 1 |
| Assessment history rows | 2 synthetic attempts | 2 |

The member-only section rendered visibly with no JavaScript/page errors. A separate signed-out preview confirmed the panel remains hidden. This is renderer/data-shape testing only; real authenticated RLS and Supabase regression remains open.

## 12. Candidate CI

The security and quality workflow completed successfully for commit `862cb92ec6ae1649fbfdb2583641e49a9f66bd4e` (run `49298502781`). All 22 job steps passed, including the newly added social image asset check. The current stylesheet is `v38` and service-worker shell cache is `v42`.


## 13. About, Trust, Contact and Services responsive regression

The latest branch-pinned preview rendered each page template from the V2 JavaScript and stylesheet with Supabase/Auth endpoints blocked.

| Page | 320px | 375px | 425px | 768px | 1024px | 1440px | Navigation |
|---|---|---|---|---|---|---|---|
| About | Pass | Pass | Pass | Pass | Pass | Pass | Shared seven-link V2 nav |
| Trust Center | Pass | Pass | Pass | Pass | Pass | Pass | Shared seven-link V2 nav |
| Contact | Pass | Pass | Pass | Pass | Pass | Pass | Shared seven-link V2 nav |
| Services | Pass | Pass | Pass | Pass | Pass | Pass | Shared seven-link V2 nav |

No document-level horizontal overflow and no console/page errors were observed. A follow-up DOM inspection confirmed Services uses the same navigation component; an earlier truncated text sample had made its header appear different, but no code defect was present.

### Contact validation test

- Enquiry type is required.
- Message is required with a 20-character minimum.
- A 5-character message was rejected by native validity checks.
- A valid 78-character enquiry draft passed native validity checks.
- No form was submitted and no email application was opened.

## 14. Academy member account summary — isolated UI regression

The candidate now shows a member-only account summary within the Academy workspace. It uses the authenticated Supabase session email and account creation timestamp, plus the existing profile display_name field. No new table, RPC, database write or privileged credential was introduced.

| Check | Result |
|---|---|
| Account summary visible for authenticated-shaped session | Pass |
| Display name rendered | Pass |
| Signed-in email rendered | Pass |
| Account creation date rendered when available | Pass |
| HTML-sensitive display-name characters escaped | Pass — `QA Learner <Test>` was emitted as escaped text |
| Existing learning metrics and history | Pass — 1 track started, 0 completed, 80% recent score average, 100% recent pass rate, 1 continue-learning row and 1 attempt row in the synthetic fixture |
| Signed-out state | Pass — member dashboard is hidden |
| Data source | Synthetic browser fixture; no real account, Supabase request or write |

This verifies UI/data-shape behavior only. It does not verify real profile RLS, authentication or cross-device persistence; those remain release gates.

## 15. Production release and live-site verification — 14 December 2026

ZERO LABS V2.0 was merged into production `main` through PR [#1](https://github.com/myousaf4qwer-svg/zero-labs/pull/1).

- **Production merge commit:** `01599be87520c70163ad43190c036bb9048cd63c`.
- **GitHub Pages deployment:** run [49306195263](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306195263) completed successfully; build/upload and deploy jobs passed.
- **Production security/quality workflow:** run [49306198421](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306198421) completed successfully; all 23 steps passed on the merge commit.
- **Published homepage source:** `index.html` on `main` now references `platform.css?v=38`; the service-worker cache is `zero-labs-shell-v43` at the initial deployment.
- A live page fetch with cache bypass returned HTTP 200 for the homepage, Academy, Research, Security and Trust Center.

### Published content observed

| Live route | Result | Content confirmed in live response |
|---|---:|---|
| Home | HTTP 200 | “THINK IN SYSTEMS. DEFEND WITH INTENTION.”; three divisions; three featured courses; 116 courses, 880 lessons and 1,106 questions; research highlights; founder, trust and contact sections |
| Academy | HTTP 200 | 116 of 116 tracks; 880 catalogue lessons; member-workspace shell; course discovery and level filters |
| Research | HTTP 200 | Five searchable field-note entries and category filtering |
| Security | HTTP 200 | Links to Checkup, Practice Labs, Toolbench and Research |
| Trust Center | HTTP 200 | Nine policy areas and the updated transparency content |

Open Graph, Twitter-card, canonical, favicon and description metadata were present in the live homepage response. The live homepage returned the branded SVG social-card URL.

### Verification limits

- The live content was fetched and inspected. A pixel-by-pixel screenshot audit of the deployed site at every viewport was **not** completed during the final deployment check. Earlier isolated candidate browser tests covered 320, 375, 425, 768, 1024 and 1440 CSS-pixel widths without document-level horizontal overflow on representative templates.
- No real test member was created or used. Registration/confirmation email delivery, password recovery, session persistence, protected lessons, progress writes, quiz grading/history, logout, admin boundaries and premium access remain unverified end-to-end.
- Google OAuth remains dependent on owner-created Google credentials and Supabase provider configuration. Card checkout is not connected; premium enrolment remains manual.
- The live page fetch verifies public HTML/content and HTTP status, not authenticated data access or external email services.
- No Supabase schema, user data or Auth-provider settings were changed by the release.

## 16. Academy completed-course list — isolated UI regression

The member workspace now lists fully completed tracks separately from in-progress tracks. Completed rows are derived from the same accessible-course progress records already loaded for the signed-in member; premium tracks appear only when the existing entitlement check grants access. The UI does not infer paid enrolment or create any new backend record.

| Check | Result |
|---|---|
| In-progress course list | Pass — one partially completed track rendered |
| Completed course list | Pass — one fully completed track rendered with a 100% state |
| Access boundary | Pass — list derives from courses currently accessible to the account |
| Existing metrics and assessment history | Pass — 2 tracks started, 1 completed; one recent assessment rendered |
| Member identity escaping and fields | Pass |
| Signed-out dashboard | Pass — hidden |
| Data source | Synthetic browser fixture; no real account or Supabase write |

This confirms the rendering path only; authenticated course-access/RLS verification remains a release gate.

## 17. Trust Center policy-index regression

The V2 Trust Center now renders nine named sections with direct in-page navigation: authorization and scope; privacy and local processing; terms and acceptable use; responsible disclosure; security contact; data handling and retention; account security; security architecture; and current limitations.

- Source-level check confirms each policy ID is defined exactly once and that the index and cards are generated from the same policy list.
- The navigation `href` fragments and card `id` anchors are checked by the dedicated `Validate Trust Center policy sections` workflow step.
- Candidate CI run [49305102762](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49305102762), commit `4920077f8a358abc90754214b5accc81f88b337f`: **all 23 workflow steps passed**.
- The service-worker shell cache is `zero-labs-shell-v43`, so an installed client is instructed to refresh the updated application shell on deployment.

**Scope limitation:** this is source/CI validation of the policy renderer and anchor mapping. The updated Trust Center has not yet received a new post-edit manual screenshot/assistive-technology review. This does not verify legal sufficiency, email delivery, Google OAuth, MFA, retention operations or real authenticated Academy journeys. No Supabase schema or data was changed.


## 18. Current production baseline and new follow-up checks — 14 December 2026

### Verified
- Production tree: 190 entries; 136 HTML route files; 116 Academy course routes; live URL map: 129 discovered URLs.
- Live Home, Academy, Research, Security and Trust Center fetches returned HTTP 200.
- Read-only Supabase counts: 116 courses, 98 premium, 18 standard, 880 lessons and 1,106 assessment questions.
- Read-only inspection confirmed owner-scoped member RLS, no direct browser SELECT on private Academy tables, empty search paths on inspected private security-definer functions, and admin guards on founder operations.
- No Supabase schema/data/provider setting was changed.

### Follow-up source changes (CI pending)
- Account modal focus trap now includes anchors, buttons, inputs, selects, textareas and explicit tabindex elements. It ignores hidden and aria-hidden controls and wraps Tab/Shift+Tab based on the visible focusable sequence.
- A new GitHub Actions step checks the focusable selector and continued Escape/Tab handling.
- Service-worker cache is now `zero-labs-shell-v45`; canonical styles are `platform.css?v=39`. Homepage and Academy entry pages reference v39. This corrects legacy route references being normalized by the service worker to a different canonical URL.
- **Status:** source committed on `redesign-v2`; the new CI result is pending. Do not call this regression passed until the workflow run for the current branch head is green.

### End-to-end tests still not run
A designated test member and inbox are still needed for registration/confirmation, password recovery email and completion, session persistence, protected lesson retrieval, progress writes, quiz grading/history, logout, admin boundaries, premium enrolment and certificate issuance. Google OAuth also requires owner-controlled provider credentials. No real member account was created or altered by this audit.


## 19. Follow-up CI result — 14 December 2026

GitHub Actions run [49310574838](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310574838) completed successfully on `redesign-v2` commit `d40a558107484c37e48935d9c9421b34808e34f3`: **24/24 workflow steps passed**. The dedicated account-dialog keyboard test passed, as did JavaScript syntax, selector audit, Academy course/cache checks, sitemap/assets, HTML security metadata, Trust Center anchors, certificate/study tools, protected lesson/answer controls, entitlement boundaries, authentication hardening, registration/index checks, service-worker assets, private-key scan, database grants/browser dependencies/homepage links and social metadata assets.

This is an automated repository check. It does not replace real account/email flows, cross-device session tests, admin boundary testing with a QA identity, or deployed screenshot/assistive-technology review. The follow-up PR was subsequently merged and the deployment was verified as recorded below.


## 20. Final production deployment verification — 14 December 2026

- Production commit: `0babaa475d167ed4aeb667b97176b591d651fee7` (PR #2).
- Release-head CI [49310756520](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310756520): success, 24/24 steps on `144cec4e2d74e860d709805933ce75d3727d75b6`.
- Post-merge production security/quality workflow [49312790104](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312790104): success.
- GitHub Pages deployment [49312787537](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312787537): success.
- Uncached live fetch status: Home 200; Academy 200; Research 200; Security 200; Trust Center 200; Contact 200; service-worker.js 200.
- The live service worker contains cache `zero-labs-shell-v45` and stylesheet reference `platform.css?v=39`.
- The new automated modal keyboard-focus test passed. This does not replace manual screen-reader testing or real QA-account testing for auth, email, lesson writes, quiz, admin and premium workflows.


## 21. Current production and PR regression status — 14 December 2026

### Source and database snapshot

- Production `main` baseline inspected at `9eb844db0bdf0ac3a3f5a047d340c2f111c052e9`; its latest production security/quality run #335 (`49313470717`) completed successfully.
- Live read-only Supabase counts: 116 courses, 98 premium courses, 880 lessons, 1,106 assessment questions and zero questions missing private answer keys.
- RLS/grants and privileged function configuration were inspected read-only. No database mutation or account activity was performed.

### Existing development PR

PR #4 (`v2.0/phase-02-security-hardening`) contains the stylesheet cache-key correction and `SECURITY_HARDENING_REVIEW.md`; it does not change production `main`. Its new CI run #336 (`49317781543`) passed steps 1–21 and failed step 22 because the just-added Python regular expressions were double-escaped and one expression raised `re.PatternError`. This is a test-script defect, not evidence of an application stylesheet-version mismatch. The test must be corrected and the complete workflow rerun before marking the branch green.

### Not run in this pass

- Real email signup/confirmation, password-reset email, Google OAuth, sign-in/session persistence and logout with a QA account.
- Authenticated lesson loading, real progress writes, quiz grading/history, certificate issue/verification or founder-admin boundaries with controlled test identities.
- Payment processing (the platform still uses manual verification), server-side contact submission (current form opens an email draft), or production HTTP response-header inspection.
- New screenshot review at all requested viewport widths and manual screen-reader/assistive-technology testing.

A successful repository workflow does not substitute for these real-world integration and accessibility tests. The production branch and Supabase data remain unchanged.


## 22. Institutional palette regression — 14 December 2026

The branch refreshed the shared institutional color system, favicon and PWA theme colors and updated the homepage canonical URL. The service-worker cache is now `zero-labs-shell-v47`. The footer gained direct links to the Trust Center privacy, terms and disclosure sections.

| Validation | Result |
|---|---|
| GitHub Actions run | [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384) — success |
| Workflow steps | 25/25 passed, including JS syntax, course routes, policy metadata, Academy controls, assets and cache consistency |
| Primary blue on off-white | 12.79:1 calculated contrast |
| Deep navy on off-white | 15.59:1 calculated contrast |
| Muted grey on off-white | 5.38:1 calculated contrast |
| Lime on deep navy | 13.38:1 calculated contrast |
| White on primary blue | 14.21:1 calculated contrast |
| Supabase schema/data/Auth | Not changed; live queries in the audit were read-only |
| Production deploy | Not performed; PR remains open and `main` is unchanged |

The contrast values cover representative foreground/background pairs only. No fresh screenshot comparison at the target viewport widths, manual assistive-technology test, or real authenticated end-to-end QA was run after this styling change. Those remain release gates.


## 23. Academy subject taxonomy and filtering — 14 December 2026

| Check | Result |
|---|---|
| Subject categories | 9 unique labels and ID patterns |
| Course coverage | 116 unique course IDs; 116 classified; zero unmapped |
| Course cards | Subject category is exposed as a data attribute and displayed as a label |
| Combined filters | Text, competency level and subject area all participate in visibility filtering |
| Clear Filters | Resets search, level and category together |
| CI | Run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) — 26/26 steps passed |
| Backend | No schema, course data, entitlement or Supabase records changed |
| Production | No deployment; PR #4 remains open |

This is source-level test coverage, not a live browser interaction or screenshot review. Mobile layout and accessible select behavior should still be exercised in a real browser before merge.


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


## 24. Production deployment verification — 14 December 2026

| Check | Result |
|---|---|
| PR #4 merged | Pass — merged into `main` |
| Production commit | `6c8a6bee49942196ca0b52de5ece7d6604e367d6` |
| Production security workflow | Pass — run [49322292895](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322292895), 26/26 checks |
| GitHub Pages build | Pass — run [49322289795](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322289795) |
| GitHub Pages deploy job | Pass — deployment step completed successfully |
| Current Academy counts | 116 courses, 98 premium, 880 lessons, 1,106 questions; zero missing private keys |
| Direct rendered live-site fetch from this working session | Not verified — host DNS/network access failed in this session |
| Post-release viewport screenshot/assistive-technology review | Not run |
| Real Auth/email/OAuth/member/admin end-to-end regression | Not run |
| Supabase writes or policy/config changes during release | None |

Repository CI and the Pages deployment workflow are the available deployment evidence. They do not substitute for real-browser screenshot and authenticated integration tests.


## 25. Live post-deployment browser verification — 14 December 2026

### Public route fetches

A live Firecrawl browser fetch with cache bypass (`maxAge=0`) returned HTTP 200 for each of the following published routes. Each page returned its expected title and a non-empty main heading/content:

| Route | HTTP | Expected content observed |
|---|---:|---|
| Home `/` | 200 | THINK IN SYSTEMS. DEFEND WITH INTENTION.; all institutional homepage sections |
| Academy `/academy.html` | 200 | 116-track catalogue, 880 lesson metric and Subject Area filter |
| Research `/research.html` | 200 | ZERO RESEARCH field-note library |
| Security `/security.html` | 200 | Defensive resources and authorization boundary |
| About `/about.html` | 200 | Founder and project mission |
| Trust Center `/trust.html` | 200 | Trust policy index |
| Contact `/contact.html` | 200 | Enquiry form, correctly described as an email draft |

The live homepage metadata also reported the expected project-root canonical/Open Graph URL, the ZERO LABS title/description, SVG preview image, favicon, English language and theme color `#172b49`.

### Live Academy subject-filter interaction

The public Academy route was exercised in a live browser without signing in or changing account data:

- The page displayed **116** course cards and all nine Subject Area options.
- Selecting `network-connectivity` showed **10** matching tracks: Network Penetration Testing & Segmentation Assurance; Wireless Security Assessment & Wi-Fi Defense; Advanced Firewall & Perimeter Security Architecture; VPN & Enterprise Remote Access Security Assurance; DNS Security & Critical Infrastructure Defense; 5G Telecom Security & Core Network Assurance; Bluetooth & BLE Security Assessment; NFC, RFID & Physical Access Technology Assurance; Software-Defined Radio & RF Security Assessment; and SD-WAN, SASE & Secure Edge Architecture.
- Selecting `ALL CATEGORIES` restored all **116** tracks.
- No login, payment, form submission or account mutation was performed.

### Live small-screen layout measurement

At a live browser viewport with `window.innerWidth=320` and height 900:

- `documentElement.clientWidth`: 305px.
- `documentElement.scrollWidth`: 305px.
- `body.scrollWidth`: 305px.
- Result: **no document-level horizontal overflow** at 320px. Decorative ambient rings/glows may extend outside their own boxes, but do not expand the document's scroll width.

A mobile screenshot was captured at 375×812 but was not manually reviewed in this session. Measurements at 375, 768, 1024 and 1440px, mobile-menu open/close behavior, manual screen-reader review and a full automated axe-core audit remain open. Do not claim those checks passed.

### Authenticated and external-provider boundaries

No real registration, confirmation email, password reset email, sign-in, Google OAuth, protected lesson access, progress write, quiz submission, certificate issuance or admin action was attempted. Those require an approved QA identity and, for email/OAuth, owner-controlled provider settings. Contact and payment behavior remain unchanged: email draft only and manual premium verification.


## 26. Logo identity restoration — 14 December 2026

The original ZERO LABS logo colors were restored from the pre-V2.0 source history: vivid blue `#2649D8`, off-white `#F4F2EC` and lime `#D7F16A`. The correction covers the SVG favicon/PWA icon, shared navigation/account/course marks, course watermark border/shadows and the branded watermark in generated course material. The V2.0 institutional palette, layout and application-shell theme colors remain unchanged.

The canonical stylesheet is now `platform.css?v=40`; the service-worker shell cache is `zero-labs-shell-v48`. A new CI step verifies the restored logo colors and related asset-version references. Automated checks run before the change is promoted. This section records source changes; it does not claim a fresh visual review at every viewport or an authenticated user-journey test.


## 27. Institutional design system and light/dark appearance — 14 December 2026

Source changes add consistent design tokens for typography, spacing, radius, borders, shadows and surfaces. Shared header controls, buttons, cards and form fields have consistent treatments. The existing V2.0 palette and original blue logo are retained.

The header now includes a keyboard-accessible light/dark switch. With no saved preference, the site follows the operating-system color preference; a manual selection is stored locally and persists across routes. The browser theme-color meta tag follows the active appearance. The dark palette uses navy surfaces and readable text with a restrained lime accent.

Continuous decorative loops in the homepage orbital artwork and selected Academy/ambient details are disabled; component focus states and brief interaction feedback remain. The site's existing `prefers-reduced-motion` safeguards are retained.

The shared stylesheet/cache are `platform.css?v=41` and `zero-labs-shell-v49`. GitHub Actions now validates 14 source-level design/theme/version assertions. This is not a full manual color-contrast audit, screen-reader review or authenticated member-flow test; those remain separate QA tasks.


## 28. Compact mobile header correction — 14 December 2026

A live browser measurement at a 320px viewport showed that the right edge of the menu control extended 2.53px beyond the viewport. The header controls remained separate and the light/dark switch was usable, but this minor horizontal overflow was corrected by reducing the menu button's horizontal padding under the 430px breakpoint.

The correction advances the stylesheet to `platform.css?v=42` and the service-worker shell cache to `zero-labs-shell-v50`. A CI assertion protects the compact menu rule and its cache versions. A repeat live-browser measurement is recorded after the corrected release is deployed.


## 29. Full-width 320px mobile header layout — 14 December 2026

The first live 320px recheck showed that reducing the menu button alone did not constrain the total width of all header controls. The follow-up now gives the header a dedicated full-width control row at 430px and below, with explicit compact widths for the theme, search, language, account and menu controls. The brand remains on its own row.

This CSS-only refinement advances the shared stylesheet to `platform.css?v=43` and the service-worker shell to `zero-labs-shell-v51`. CI checks the complete compact row and cache alignment. Final acceptance requires a repeat live-browser measurement after deployment; no manual all-device or screen-reader certification is claimed.


## Institutional homepage, founder and About redesign — 14 December 2026

The homepage now uses a restrained editorial hero with the requested institutional statement and mission route. The founder presentation is a two-column editorial profile supported by an abstract geometric ZERO LABS monogram. It is deliberately not represented as a photographic portrait because no approved founder image exists in the repository.

The About page has been restructured into purpose, mission, vision, five core values, three divisions, operating approach, founder profile and closing statement. The existing Z-mark and favicon are retained. Existing home Academy courses/progress, verified catalogue totals, research previews, Trust Center route, contact routes and Security Baseline entry point are still rendered by the existing vanilla-JavaScript page system.

Stylesheet/cache versions: `platform.css?v=44` / `zero-labs-shell-v52`. The system-level test suite and multi-viewport live checks are recorded below after release verification.

The homepage hero uses a brief opacity/translation entrance that is disabled for `prefers-reduced-motion: reduce`. The geometric founder identity artwork is vector-only and does not imitate a photograph.


## 30. Institutional homepage/About responsive and theme QA — 14 December 2026

A post-deployment live-browser pass tested the homepage and About page at 320px, 375px, 425px, 768px, 1024px and 1440px.

| Viewport | Homepage | About page | Header overlap | Founder artwork |
|---:|---|---|---|---|
| 320px | No horizontal overflow | No horizontal overflow | None | Artwork above copy |
| 375px | No horizontal overflow | No horizontal overflow | None | Artwork above copy |
| 425px | No horizontal overflow | No horizontal overflow | None | Artwork above copy |
| 768px | No horizontal overflow | No horizontal overflow | None | Two-column |
| 1024px | No horizontal overflow | No horizontal overflow | None | Two-column |
| 1440px | No horizontal overflow | No horizontal overflow | None | Two-column |

At 320px, the emulated viewport was 320 CSS px and the document content width was 305px because the browser reserved a 15px vertical scrollbar. Both `documentElement.scrollWidth` and `body.scrollWidth` were 305px, so there was no horizontal document overflow. All sampled hero, header, values, divisions and founder elements remained within the document content width.

The About-page theme control was also exercised live. Light mode used a warm-ivory body (`rgb(244, 243, 238)`) with a readable dark founder panel (`rgb(20, 34, 56)`). Dark mode changed the body to `rgb(11, 18, 32)`, the About page to `rgb(16, 23, 34)` and the founder panel to `rgb(13, 20, 31)`, with ivory founder copy. The dark preference persisted after reload and switching back restored the light palette.

The home and About pages both returned HTTP 200 after deployment. Homepage and About social metadata titles/descriptions were checked. Browser viewport emulation is not a substitute for testing on physical devices, a formal screen-reader audit or a complete WCAG contrast audit.

Production assets: `platform.css?v=44`, service-worker cache `zero-labs-shell-v52`. Production commit: `9bc41bb41335930df4d4d208f2813136f3084896`.


## 31. Premium Academy collection implementation checks — 14 December 2026

The premium catalogue now has a distinct specialist-programme introduction, a curriculum fact rail, a clearly explained member/administrator access panel, a structured course index and a readable course-card system. Its displayed catalogue count is derived from the existing course data rather than hard-coded.

The card design increases the prominence and contrast of the course title, explanatory copy, subject category, USD price, progress label and course-entry action. A premium course featured on the homepage receives the same visual language without changing the standard course cards.

The following existing behaviors remain wired to their original data attributes and entitlement state: course URLs, catalogue search and category/level filtering, locked/unlocked premium state, administrator-free access, course progress and the enrolment verification flow. The page explicitly explains that payment is arranged separately and that card details are not collected on the catalogue page.

The new premium styling uses ivory and pale-blue type on deep-navy surfaces with a restrained lime accent. Responsive rules cover the desktop three-column catalogue, tablet two-column catalogue and narrow-screen single-column layout. Reduced-motion preferences disable the card motion transitions.

The CI workflow now contains a dedicated regression step for premium markup, access hooks, type sizes, palette tokens, responsive breakpoints and stylesheet/service-worker versions. Post-deployment live viewport and interaction results are recorded after the production release.


### Premium collection responsive refinement

The first post-release viewport pass confirmed that the page document itself had no horizontal overflow, but identified two decorative pseudo-elements extending beyond the internal premium collection and enrolment panel scroll areas. The elements were not course text or card content. Their geometry has been constrained to the parent surfaces in stylesheet version 46, with a CI regression check. A second post-deployment viewport pass will confirm that the nested scroll widths are aligned with their client widths.


## 32. Premium Academy production responsive and readability QA — 14 December 2026

The premium collection was tested on the live GitHub Pages production route after the responsive geometry correction. The browser viewport was resized to each of the six listed widths. Both the full document and the two nested premium surfaces were measured.

| Viewport | Document width (client / scroll) | Premium section (client / scroll) | Access panel (client / scroll) | Course columns |
|---:|---:|---:|---:|---:|
| 320px | 305 / 305px | 269 / 269px | 235 / 235px | 1 |
| 375px | 360 / 360px | 320 / 320px | 286 / 286px | 1 |
| 425px | 410 / 410px | 366 / 366px | 332 / 332px | 1 |
| 768px | 753 / 753px | 654 / 654px | 258 / 258px | 2 |
| 1024px | 1009 / 1009px | 889 / 889px | 288 / 288px | 2 |
| 1440px | 1425 / 1425px | 1167 / 1167px | 375 / 375px | 3 |

At all tested widths, document, premium section and access panel scroll widths matched their respective client widths. No horizontal overflow remained in the page or in the two nested premium surfaces. The 15px difference between the 320px emulated viewport and document content width reflects the browser's vertical scrollbar reservation; document scroll width still matched client width.

The exact first premium card in the specialist collection was inspected by selector. Its course title rendered in Manrope at 25px, warm-white (rgb(247, 248, 250)) with a 30.5px line height. Its description rendered in pale blue (rgb(220, 230, 242)) at 15.5px with a 27.9px line height. The listed price rendered in lime (rgb(228, 245, 138)) at 19px. The production page loaded platform.css?v=46.

The first viewport-level QA pass found decorative pseudo-elements extending the internal scroll areas; these were bounded to their parent surfaces, deployed as stylesheet v46, and rechecked successfully. Browser viewport emulation is not physical-device testing, a formal screen-reader audit or a full WCAG contrast certification.

Production commit for the visual and responsive changes: 88bc85eb4911dfc35ca2b4b8d69debe153b982fc.


## 33. Dark-theme Academy text readability correction — 14 December 2026

A source-level review found that the Academy's standard (non-premium) course cards, pathway headings and filter labels received fixed dark-theme text colors from the light-theme catalogue refinement. The dark theme changes those card surfaces to navy, so those inherited light-theme colors could lose contrast.

A final, narrowly scoped dark-theme correction now assigns light foreground colors to standard Academy card descriptions, headings, category tags, progress labels, course links, pathway copy and filter labels. Premium cards retain their existing specialist dark-surface palette. Light-theme colors and course/account behavior are unchanged.

The correction advances the shared stylesheet to `platform.css?v=47`, application normalization to version `47`, and service-worker shell to `zero-labs-shell-v55`. A CI regression step checks the presence of the dark-theme selectors and calculates contrast ratios for the selected foreground/background pairs. All checked pairs exceed 4.5:1 (WCAG AA normal-text threshold) against the three specified dark surfaces.

This is a targeted source/contrast check, not a claim that every rendered state on every route has received a complete manual WCAG audit. The live site still requires a post-deployment visual pass across all route families and both themes. No database, authentication, entitlement, payment or course-content behavior is changed.


## 2026-12-14 Academy expansion verification

Supabase verification: **156 courses**, **44 standard**, **112 premium**, **1,148 declared and actual lessons**, **1,454 assessment questions**, **1,454 private answer keys**, **0 missing keys**, **0 course lesson-count mismatches** and **0 premium metadata/assessment invariant failures**. This verifies database integrity, not a complete authenticated learner journey or full manual screen-reader review. Repository CI and deployment are the final release gates.


## Department-first Academy release — 14 December 2026

Final database integrity query: **195 courses (68 standard / 127 premium), 1,412 declared and actual lessons, 1,796 questions, 1,796 private answer keys, 0 missing keys, 0 lesson-count mismatches and 0 premium invariants failing**. A separate content refresh rewrote 356 earlier lessons. CI is updated for 195 routes, 15 subject categories, nine departments, 127 premium courses and stylesheet/cache v49/v57. These database checks do not replace an authenticated end-to-end test or a complete manual visual/accessibility audit.


## 34. International language and motion update — 14 December 2026

The site language selector offers English, Urdu, Arabic, Simplified Chinese and Japanese. Common navigation, page headings and interface labels use local dictionaries in the frontend; specialist lesson bodies and some course-specific terminology may remain in English. No external translation service is called. Urdu and Arabic set right-to-left document direction; Japanese and Chinese remain left-to-right.

The shared design now includes a scroll progress line, intersection-observed section entrances, refined course/departement card hover depth and language-specific system-font fallbacks. The visual effects respect `prefers-reduced-motion`; reduced-motion users receive static page content and a non-animated progress indicator.

Version alignment: `platform.css?v=50`, application stylesheet normalizer `50`, service-worker shell `zero-labs-shell-v58`. The CI regression suite checks the locale options, dictionary wiring, direction support, reduced-motion rules and asset cache versions.

Source-level validation is included in CI. A full manual localization review by native-language editors, screen-reader audit and post-deployment physical-device review remain separate QA tasks. The release does not change database schema, RLS, authentication, account roles, private assessment keys, entitlements, learner progress or payment handling.


## 35. Specialist institute presentation and professional capability review — 15 December 2026

The homepage and About page now use a capability-register and technical-institute layout. Public copy focuses on specialist cybersecurity disciplines, evidence-led practice and clear boundaries. Featured Academy paths focus on secure software, cloud architecture, detection engineering and incident response.

The service enquiries page lists nine possible capability areas: application/API assurance; cloud/container assurance; identity/access engineering; network architecture/segmentation; detection/incident readiness; digital forensics readiness; secure development/supply chain; governance/risk assurance; and specialist education/workshops. The page explicitly states that listing an area does not guarantee availability. Any work requires competence and capacity review, ownership, written authorization and agreed scope. No accreditation, 24/7 SOC staffing or guaranteed incident-response coverage is claimed.

Global ambient orbit/glow layers, cursor-driven card spotlights/tilt, scroll-progress scripting and section fade scripting have been removed from the shared shell. Card hover is now limited to restrained, accessible border/shadow treatment. Light/dark palette, responsive header, five locale options and reduced-motion behavior remain supported.

Release asset versions: `platform.css?v=51`, application stylesheet normalizer `51`, service-worker shell `zero-labs-shell-v59`. CI adds regression checks for the specialist capability register, service boundaries, removed visual-effects scripts and current asset versions.

No course rows, lessons, accounts, database policies, RLS, private quiz keys, roles, entitlements, learning progress or payment workflows are changed. The Academy's genuine AI/data subject area remains intact; this release changes presentation and institutional positioning, not the underlying syllabus.

## 36. Mobile homepage hero refinement — 16 December 2026

The homepage hero now uses a tighter phone-first spacing scale at widths up to 760px: reduced top/bottom padding, smaller heading margins, a more compact action/topic rhythm, a slightly wider image crop, and a wrapped two-row institutional fact rail. At widths up to 480px, the secondary server thumbnail is hidden because it is supplemental; the primary real, attributed operations-centre photograph and its visible source/licence caption remain displayed.

The change is limited to responsive presentation. It does not modify routes, the course catalogue, account/authentication logic, consent-based analytics, database tables or access controls. Source validation confirms the new media-query blocks are balanced and that the desktop rules are not overridden. This source-level check is not a physical-device or live-browser measurement; post-deployment viewport verification remains outstanding.
