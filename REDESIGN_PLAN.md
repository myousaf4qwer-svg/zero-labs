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
