# ZERO LABS — Redesign and Development Plan

**Project:** ZERO LABS  
**Identity:** Independent Security Office  
**Founder:** M. Yousaf Zia  
**Production URL:** https://myousaf4qwer-svg.github.io/zero-labs/  
**Repository:** https://github.com/myousaf4qwer-svg/zero-labs  
**Production baseline:** `b9bda41a5d85a95219bc4756d2e52a244fbcbada`  
**Plan date:** 14 December 2026

## 1. Scope and operating rules

This is an incremental improvement plan for the existing HTML5, CSS3, vanilla JavaScript, GitHub Pages and Supabase project. Preserve existing routes, account architecture, protected lesson content, grading, member progress, certificates, payment-entitlement workflow, Android wrapper and PWA behavior.

No framework migration, database reset, destructive DDL, service-role key exposure or production data modification is part of this plan. Changes proceed on the `redesign-v2` branch and must pass repository checks before any later production promotion.

## 2. Verified production baseline

| Area | Observed baseline |
|---|---|
| Repository tree | 190 entries |
| HTML route files | 136 |
| Discovered published URLs | 129 |
| Academy course routes | 116 |
| Research detail pages | 5 |
| Frontend runtime | Shared vanilla JavaScript, about 262 KB |
| Shared stylesheet | `platform.css`, about 218 KB |
| Offline/PWA | Web manifest and service worker |
| Mobile app source | Android WebView wrapper |
| Supabase project | Active; organization on Free plan |
| Applied app migrations | 8 recorded migrations |
| Courses | 116 (98 premium, 18 standard) |
| Lessons | 880 |
| Assessment questions | 1,106 |

Course, lesson and question counts were read directly from the live database on 14 December 2026.

## 3. Feature preservation checklist

- [x] Home, Academy, Research, Security, About, Trust, Contact and Services routes.
- [x] All 116 Academy route files and catalogue entries.
- [x] Email/password sign-in and registration interface code.
- [x] Password-reset request and recovery interface code.
- [x] Google OAuth initiation code (provider setup still owner-dependent).
- [x] Protected Academy lesson and assessment access.
- [x] Server-side quiz grading and private answer keys.
- [x] Account-scoped progress, bookmarks, notes and quiz history.
- [x] Manual premium purchase request and founder-review workflow.
- [x] Educational completion certificates and public code verification.
- [x] Browser-only Checkup, Practice Labs and Toolbench.
- [x] English/Urdu language picker.
- [x] PWA manifest/service worker and Android WebView source.
- [x] Existing Supabase schema and eight recorded application migrations preserved.

The checklist confirms existing source/database capabilities. It does not claim that every account flow has passed real-member end-to-end testing.

## 4. Design and UX baseline

The current V2 design uses navy/blue, off-white and lime accents, a shared navigation shell, mobile breakpoints, focus-visible styles and reduced-motion handling. Home, Academy, Research, Security, About, Trust Center and Contact pages are implemented.

Not yet implemented: a complete selectable dark theme and broad multilingual content beyond English/Urdu. These should be coordinated design-system projects, not partial toggles that harm contrast or untranslated content.

The shared CSS contains repeated token overrides and appended feature layers. Modularizing it is a future maintainability task; do not replace the working stylesheet blindly.

## 5. Backend and security review

Read-only inspection of the connected Supabase project found:
- RLS enabled on inspected public member/Academy tables and private Academy tables.
- Direct browser SELECT privileges absent on private certificates, entitlements, purchase requests and quiz-key tables.
- Member data reads are scoped to the signed-in account by RLS.
- Inspected `app_private` SECURITY DEFINER functions use an empty `search_path`.
- Admin approval/rejection/list and founder-dashboard routines verify the signed-in identity and admin predicate.
- Quiz grading checks authenticated non-anonymous membership and course access, validates the submitted answer set and calculates scores inside the database.
- Public certificate verification exposes only record fields required for verification; it does not expose member email or Auth user ID.

**Configuration warning:** Supabase Security Advisor reports Leaked Password Protection disabled. The organization is on the Free plan and current Supabase documentation says this feature is Pro and above. No paid upgrade or auth setting change was made.

## 6. Priority backlog

### P0 — Release safety
1. Test registration/confirmation, sign-in, password reset and recovery using a dedicated QA account and test inbox.
2. Test session persistence, protected lesson retrieval, progress writes, bookmarks/notes, quiz grading/history, logout and certificate issue/verify.
3. Test founder/admin boundaries and the manual premium purchase/entitlement flow with approved QA records.
4. Verify Google OAuth after owner-controlled Google Cloud credentials and Supabase provider/redirect settings are configured.
5. Enable GitHub branch protection requiring review and successful checks. GitHub currently reports `main` unprotected; this connector cannot change repository branch-protection settings.

### P1 — Security and communication
1. Reassess leaked-password protection only if the owner chooses an eligible Supabase plan.
2. Decide whether to retain email-draft contact or later fund and operate a server-side intake path with abuse protection.
3. Review privacy retention/deletion handling and complete jurisdiction-specific legal review.
4. Keep documenting GitHub Pages host-level response-header limitations.

### P2 — International and visual refinement
1. Design and implement a complete light/dark theme using shared tokens and verified contrast.
2. Expand languages only with reviewed translations, RTL checks and graceful untranslated-content fallback.
3. Consolidate CSS in isolated layers with screenshot/regression coverage.
4. Consider splitting the vanilla JavaScript bundle into local modules only with route, CSP, service-worker and GitHub Pages regression tests.

### P3 — Discoverability and delivery
1. Provide a PNG/JPEG social-preview fallback for crawlers that reject SVG.
2. Recheck SEO metadata, sitemap, canonical URLs and share cards after content updates.
3. Complete deployed visual and assistive-technology review across mobile, tablet and desktop.
4. Build and independently test the Android wrapper when an APK release is requested.

## 7. Follow-up branch changes

- Fixed the account-dialog keyboard focus trap to include visible anchors, buttons, inputs, selects, textareas and explicit tabindex controls; hidden and aria-hidden controls are excluded.
- Added a GitHub Actions regression assertion for those controls and retained Escape/Tab behavior.
- Bumped service-worker shell to `zero-labs-shell-v45` and canonical stylesheet to `platform.css?v=39`; Home and Academy entry pages reference v39.
- These fixes remain on `redesign-v2` pending the current workflow result. They are not yet described as production-deployed.

## 8. Acceptance criteria

A later release proceeds only when:
- Existing routes, account architecture, protected content, learning progress and database contracts remain intact.
- Repository security/quality checks pass on the exact release head.
- Real account journeys pass with a designated QA member and inbox.
- Database RLS, private function grants and admin boundaries remain correct.
- Responsive layout, keyboard operation, reduced motion, SEO and privacy limitations are reviewed.
- GitHub Pages deploys successfully and representative published routes are checked.
- The owner approves unresolved operational limits, including OAuth, email delivery, contact intake and Supabase plan requirements.

**ZERO LABS · Independent Security Office · SECURE. RESEARCH. INNOVATE.**


## 9. Release outcome — 14 December 2026

The incremental follow-up was merged through PR #2 and deployed as production commit `0babaa475d167ed4aeb667b97176b591d651fee7`. Release-head CI passed 24/24 checks; post-merge production security/quality and GitHub Pages deployment workflows both succeeded. Post-deployment HTTP 200 checks passed for Home, Academy, Research, Security, Trust Center and Contact. The public service worker reports cache `zero-labs-shell-v45` and stylesheet `platform.css?v=39`.

The remaining end-to-end Auth/email flows, OAuth provider setup, paid checkout, server-side contact intake, legal/retention review, broader localization and full dark theme remain explicit backlog items; the deployment does not claim these are completed.


## 10. Current execution status — 14 December 2026

The new V2 directive is being executed as a staged extension of the existing site, not a framework replacement.

| Phase | Current status | Next acceptance gate |
|---|---|---|
| 1. Repository/backend audit | Read-only inventory and live RLS/grants/function review completed for current baseline | Reconcile the historical inventory documents with the current baseline; retain the audit evidence and known limits |
| 2. Design system/navigation | Existing seven-link navigation and shared component system are present; the requested exact institutional palette needs refinement | Review the global tokens and responsive/contrast behavior before publishing styling changes |
| 3. Homepage | Existing homepage already has the requested hero, divisions, featured courses, verified stats, research, founder, trust and contact sections | Refine wording and founder title without adding unsupported claims |
| 4. Academy | Existing search/filter, 116 tracks, protected lessons, grading, progress, notes, bookmarks, dashboards and certificates retained | Real student and admin regression remains a release gate |
| 5. Research | Five indexed educational field notes and references are present | Build a real publication workflow only when there are genuine publications, dates, named authors and citations; do not fabricate these fields |
| 6. Security | Existing defensive resources and local utilities are present | Confirm authorization labels, privacy boundaries and accurate feature descriptions |
| 7. About/Founder | Mission/vision and founder information are present | Keep credentials, affiliations and achievements limited to independently supplied/verified facts |
| 8. Trust/Contact | Nine Trust Center sections and validated mailto draft are present | Owner/legal review; choose a server-side intake and spam-control provider before changing form transport |
| 9. Responsive/accessibility | Responsive breakpoints, keyboard focus and reduced-motion rules exist | Repeat multi-viewport browser QA and add assistive-technology review after the design change |
| 10. Performance/SEO | Static metadata, sitemap, robots, manifest, cache and CDN-compatible assets exist | Recheck cache alignment, route metadata, asset weight and social-card crawler compatibility |
| 11. Regression | Main workflow passed; PR #4's added cache-version check currently fails because its Python regex literals are over-escaped | Correct the test expression and rerun the entire PR workflow; do not label it passed until green |
| 12. Deployment | Production main remains untouched | Review and explicitly approve PR before any merge/deployment |

### Required visual tokens

Use the directive's institutional palette as CSS design tokens: deep navy `#101B2A`, primary blue `#172B49`, off-white `#F4F3EE`, lime `#D8ED65`, muted grey `#53657A`, and white `#FFFFFF`. Retain readable contrast, the established component layout and a low-motion approach. A dedicated dark theme is optional only if it can be added and tested without creating inconsistent route states.

### Operating guardrails

Keep `main` unchanged until PR review. Do not reset or destructively alter Supabase, change its Auth architecture, expose private credentials, broaden RLS, remove working routes, fabricate publications/metrics/accreditation, or describe email-draft/payment/manual flows as automated services. Every claimed test must name its actual evidence and limits.


## 10. V2.0 current branch progress — 14 December 2026

### Completed in the current review branch
- Reconciled the audit, feature inventory, redesign plan and test report against the active production baseline and current live Supabase counts/security configuration.
- Corrected the stylesheet cache-version CI assertion and aligned application/service-worker stylesheet handling. The worker shell is now v47.
- Applied the exact institutional palette to the shared design tokens, key existing color declarations, favicon, PWA theme/background and account dialog accents.
- Corrected the homepage canonical/OG URL to the project root, refined homepage positioning and Founder & Project Lead label, and added policy deep-links to the footer.
- The latest PR workflow run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384) passed 25/25 steps.

### Still open before release
- Confirm the final visual appearance with fresh screenshots at 320, 375, 768, 1024 and 1440 CSS-pixel widths; review any focus/hover/disabled/error states and perform a screen-reader pass.
- Conduct authenticated regression with approved test member/admin identities for confirmation, recovery, session persistence, protected lessons, progress, assessments, certificates and admin boundaries.
- Test real Google OAuth only after the owner configures Google credentials and Supabase provider/callback settings. Test email delivery only with an approved inbox.
- Decide on a server-side contact/ticket provider before representing contact as submitted; currently the form opens a mail draft.
- Continue research publication work only with genuine authors, publication dates and citations; the current five entries are educational field notes.
- No dark theme toggle has been added: the existing design uses carefully composed light and dark sections, and a partial toggle would create inconsistent pages. Reconsider only with a complete, tested token-based dark palette.
- Review and approve PR #4 before merge. No production deployment has been made by this branch.


## Academy phase update — subject filter

The candidate now has nine **display categories** applied to all 116 existing tracks. The catalogue search, existing competency-level selection and new subject-area select work together; each course card displays its category and Clear Filters resets all criteria. Classification is derived from stable IDs in frontend code and does not create new database fields. Static CI validation passed with 116/116 courses mapped and 26/26 workflow steps green in run [49321474216](https://github.com/myousaf4qwer/zero-labs/actions/runs/49321474216).

**Still required:** real-browser filtering checks and fresh responsive review (320, 375, 768, 1024 and 1440px), plus the previously documented authenticated and assistive-technology QA. This category change is not deployed to production.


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


## Release outcome — V2.0 deployed

The V2.0 implementation phase is merged into `main` and GitHub Pages deployment succeeded. The design/palette, navigation/footer refinements, Academy subject filter, cache fix and documentation are released. The remaining items below are post-release integration and QA backlog: visual screenshot review across target widths, assistive-technology test, authenticated member/admin journeys, Google OAuth provider configuration, verified email delivery, server-side contact intake, payment provider integration, and a complete token-based dark theme if later chosen.
