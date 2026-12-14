# ZERO LABS V2.0 — implementation and release plan

**Branch:** `redesign-v2`  
**Production baseline:** `0557ef1fa8528ae66b6f84c1b3ee066b68df4d14`  
**Recovery point:** `backup/production-v1-2026-12-14`  
**Release target:** a tested release candidate on `redesign-v2`, not an automatic production publish.

## Safety rules

1. `main` stays unchanged during all V2 work.
2. All changes are incremental and committed to `redesign-v2`.
3. Preserve the 116 course routes, 880 lessons, 1,106 questions/keys, auth, progress, notes, bookmarks, quizzes, entitlement checks and certificate records.
4. No table drops, resets, data deletion, secret rotation or production schema modifications.
5. No private key or service-role credential may be added to browser files.
6. Do not create unverified research publications, founder credentials, services performed, payment options or certificate claims.
7. Every change must pass JavaScript/HTML checks, current GitHub security workflow and relevant live browser regression before its phase is called complete.
8. A deployment workflow can be run for a branch preview only if the configured Pages environment supports it; production Pages must remain tied to `main`. If no preview environment exists, use local/browser testing and a pull request without merging.

## Phase gates

| Phase | Work | Primary files | Exit gate |
|---|---|---|---|
| 1 — Audit and baseline | Record inventory, verified data, limitations, findings and plan. | Four audit docs | Documents committed; branch/recovery point confirmed. |
| 2 — Recovery protocol | Keep main untouched; use small commits and expected-SHA branch updates. | Git branch/commit metadata | `redesign-v2` is the only V2 write target; backup/main stay pinned to baseline. |
| 3 — Brand/design system | Define V2 tokens for navy/off-white/lime/grey/white, typography, spacing, borders, buttons, cards, focus, reduced motion and theme support. | `platform.css` | Existing routes render identically in structure; design-token smoke tests and responsive checks pass. |
| 4 — Navigation/homepage | Add institution-level navigation and dedicated Security hub while retaining old URLs; build 3-division homepage with existing courses, real field notes, founder/trust/contact. | `premium.js`, `index.html`, `security.html`, `platform.css`, `service-worker.js`, `sitemap.xml` | All old links remain reachable; all new destinations resolve; browser tests at 6 widths pass. |
| 5 — Academy | Clarify total vs standard lesson figures; improve discovery/course detail/lesson reading/results/history while preserving RPC/RLS and member ownership. | `premium.js`, Academy/course wrappers, CSS | 116 routes, course count, protected reads, progress and quizzes preserved; authenticated tests with approved test account. |
| 6 — Research | Present the five actual field notes clearly; remove duplicated standard; add categories, search and detail views only for existing/approved authored content. | `premium.js`, new research routes only when real content is supplied, sitemap | No fabricated publications; references accurate and linked; existing research routes preserved. |
| 7 — Security | Create a Security hub grouping checkup, labs, browser tools and defensive guidance; preserve local-only boundaries. | `security.html`, `premium.js`, CSS, service worker, sitemap | Every utility remains local/browser-only; no unsafe target scanning added. |
| 8 — About/founder | Add mission, vision and values; keep founder biography factual and qualification-free unless supplied/verified. | `premium.js:aboutPage()`, `about.html` | Copy review confirms no invented qualifications or achievements. |
| 9 — Trust/contact | Correct certificate wording; document real data handling; add explicit terms/privacy structure where appropriate; improve email-draft form validation. | `premium.js`, `trust.html`, `contact.html`, optional policy pages | Policies match actual collection/use; form clearly says it prepares a draft, not a submission. |
| 10 — Responsive/accessibility | Re-test all target widths; keyboard flows; screen-reader labels; contrast; touch targets; RTL; reduced motion. | CSS/JS and route templates | No horizontal overflow; modal/menu/search/filters/forms operable; automated accessibility scan reviewed. |
| 11 — Security/backend verification | Recheck RLS, grants, admin RPC guards, answer-key separation, external scripts and auth configuration. | Read-only Supabase inspection, source/workflow checks | No weakened RLS or public secrets; documented Supabase warnings remain explicit. |
| 12 — SEO/performance | Add canonical and OG images, page metadata, sitemap/robots consistency, bundle/cache review and loading improvements. | All HTML wrappers, metadata assets, `service-worker.js`, `platform.css`, `premium.js` | Metadata audit for every route; sitemap local references pass; performance measured rather than assumed. |
| 13 — Regression | Test public controls and approved member/admin journeys end-to-end. | Test notes/workflows | All core acceptance journeys pass or are explicitly blocked with evidence. |
| 14 — Release candidate | Final review, diff review, test report, release notes and PR from `redesign-v2` to `main`. | Repo, PR, report | No merge or production deployment without an explicit separate release decision. |

## Test plan

### Public, safe tests

- Homepage/header/footer; every main menu route; skip link; active states.
- 320, 375, 425, 768, 1024 and 1440px; no horizontal overflow.
- Search, Escape close, menu open/close, Urdu RTL, reduced-motion behavior.
- Academy filters/search/card links and all 116 course file routes.
- Local checkup save/reset, four lab feedback flows, URL parser, SHA-256 sample digest.
- Contact validation and mailto drafting (never claim sent).
- 404/offline page and service worker update behavior.

### Authenticated tests

Use an explicitly approved disposable test account, never a real user's account or founder console unless specifically approved:
- Email sign-up/confirmation, login, logout, reset-password email and session persistence.
- Protected lesson and question access with and without entitlement.
- Progress upsert/read across reloads; note/bookmark ownership.
- Server-side quiz grading, result/attempt history and 70% pass rule.
- Certificate issue/verify using a test track/account only.
- Admin dashboard and manual purchase approval/rejection only against non-production test records or a safe staging project.
- Google OAuth only after owner configures and tests provider credentials.
- No real payment or refund is initiated by the V2 QA process.

### Backend and security checks

- RLS remains on exposed Academy tables.
- Anon access denied for private course content/keys and admin functions.
- Authenticated user can only read/write own progress/notes/bookmarks/attempts.
- Entitlement gates remain enforced at the database layer.
- No service-role or OAuth secret appears in repo, build output or browser bundle.
- Supabase security/performance advisors reviewed; warnings are not silently suppressed.
- Browser console/network errors captured for each test flow.

## Definition of release-candidate readiness

- Production `main` remains unchanged until release approval.
- All old URLs remain; the new Security hub and any policy routes are included in navigation, service-worker core assets and sitemap.
- Catalogue data remains 116 courses / 880 lessons / 1,106 questions.
- Auth and course access are regression-tested with an approved test account.
- Public feature interaction and responsive checks pass.
- Metadata and accessibility automated checks pass; manual exceptions are recorded.
- No unresolved critical/high issue remains without an explicit owner-approved exception.
- GitHub Actions checks pass on the candidate branch/PR.
- A pull request and change report are ready; nothing is merged or published to production automatically.

## Known external prerequisites

- Google OAuth needs owner-created Google Cloud OAuth client credentials and Supabase provider configuration. Keep the client secret only in the Supabase provider settings.
- Password recovery needs a chosen, allowlisted redirect route and a tested email-delivery configuration.
- If a real server-side contact ticket system is desired, select and configure a legitimate backend/email delivery service; current contact is a mailto draft.
- Supabase leaked-password protection is disabled in the audited project. Review plan availability in Supabase Dashboard; V2 source code cannot enable a plan-level control.
- A dedicated social preview image must be created/hosted before adding `og:image` URLs.


## Candidate execution status — 14 December 2026

| Phase | Status | Evidence / remaining work |
|---|---|---|
| 1. Complete repository audit | **Complete for source inventory and sampled live routes** | Audit docs, route inventory, static bundle/CSP/Supabase/RLS review. Deep visual/manual review of every route remains outstanding. |
| 2. Backup and development branch | **Complete** | Recovery branch `backup/production-v1-2026-12-14` and isolated `redesign-v2`; `main` remains unchanged. |
| 3. Brand/design system | **Initial implementation complete** | V2 color/spacing/radius tokens and institutional component styles; no framework/library replacement. |
| 4. Navigation and homepage | **Implemented** | Seven primary destinations and institutional homepage. |
| 5. Academy | **Partial; member dashboard added** | Catalogue count/access distinction, search/filter and existing access logic retained. New member-only Continue Learning and latest-five assessment history panel added. Added member-only progress and recent-assessment summary metrics; synthetic renderer test passed. Real authenticated QA and broader dashboard interaction testing remain. |
| 6. Research | **Initial article library implemented** | Five educational field notes now have dedicated detail routes, full-content/category search, checklists and official references. Formal publication workflow and peer-reviewed research remain future work. |
| 7. Security | **Initial implementation complete** | Dedicated hub linking existing defensive resources; no external target scanner added. |
| 8. About and Founder | **Initial implementation complete** | Mission/vision and factual founder presentation; credentials intentionally not invented. |
| 9. Trust Center and Contact | **Partial** | Data-flow disclosure, certificate accuracy, contact validation. Retention schedule, provider-backed submission/spam controls remain. |
| 10. Responsive/accessibility | **Representative responsive pass complete** | Home/Security/Research/Academy checked at 320/375/425/768/1024/1440; keyboard menu/search exercised. Full assistive-tech and every-route review remains. |
| 11. Security/backend verification | **Read-only audit complete; functional auth tests pending** | RLS/grants/functions checked without database writes; password reset implemented in code, provider email and OAuth setup unverified. |
| 12. SEO/performance | **Metadata source audit complete; performance partial** | 136 HTML shells checked; indexable route metadata is complete, 133 sitemap URLs are unique, Organization structured data is present, and the local SVG social asset is now CI-validated. Crawler compatibility, raster fallback and measured performance remain. |
| 13. Regression testing | **Partial; candidate CI green** | Security/quality workflow passed all 22 steps on `862cb92`; isolated browser/unit tests passed for responsive templates, search/filter, research details and synthetic dashboard metrics. Protected member flows still require approved QA accounts. |
| 14. Deployment preparation | **Release candidate only** | Changes remain on `redesign-v2`; no merge or production deployment. Draft PR #1 remains open. The latest candidate commit `862cb92ec6ae1649fbfdb2583641e49a9f66bd4e` passed all 22 security/quality workflow steps (run `49298502781`). |

### Release gate
Do not merge the draft PR until all critical security/quality checks pass, authenticated member flows have been tested, remaining high-priority limitations are accepted, and the production owner explicitly approves release.
