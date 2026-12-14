# ZERO LABS V2.0 — deployment and rollback record

**Release decision:** The project owner explicitly requested production deployment on 14 December 2026. The application-code candidate passed the repository Security and quality checks (run [49305102762](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49305102762), 23/23 steps) on commit `4920077f8a358abc90754214b5accc81f88b337f`. Subsequent commits before merge update only audit/testing documentation; no app code changes were made after that successful code check.



## Production deployment record — 14 December 2026

**Deployed successfully.** PR #1 was merged to `main` as `01599be87520c70163ad43190c036bb9048cd63c`. GitHub Pages run [49306195263](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306195263) finished successfully, and production quality/security run [49306198421](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49306198421) passed all 23 steps. Live requests returned HTTP 200 for Home, Academy, Research, Security and Trust Center. The home response exposed the V2 hero, division cards, course highlights, verified catalogue totals and founder/trust/contact sections. The public metadata includes the branded SVG social-preview asset.

The release has not changed Supabase schema/data or provider settings. Real authenticated-member journeys, email delivery, Google OAuth provider setup, social-platform SVG acceptance and full deployed-site visual/accessibility review remain outstanding. These limits are not presented as completed functionality.

## Release scope

- Deploy the existing `redesign-v2` candidate through its pull request into `main`, preserving the configured GitHub Pages publishing path.
- Do not change Pages settings or Supabase schema/data/provider settings as part of this UI release.
- Keep the existing production recovery branch `backup/production-v1-2026-12-14` unchanged.
- Preserve all existing course routes, the Supabase client integration, protected lesson and quiz flows, progress logic and manual premium-entitlement model.
- This release does **not** claim that unconfigured integrations have become operational.

## Known operational limitations at release

- Real registration/confirmation, sign-in, password-reset email delivery, session persistence, protected lesson retrieval, progress writes, quiz submission/history, logout, premium access and admin boundaries have not been end-to-end tested with a dedicated QA account and test inbox.
- Google OAuth remains conditional on owner-created Google Cloud OAuth credentials and Supabase provider configuration. Never place its secret in frontend source.
- The website does not have card checkout or Stripe integration. Premium enrolment remains manual.
- The Contact form prepares an email draft; it does not submit to a server and has no server-side spam protection.
- The current privacy page does not specify a record-by-record retention period. A jurisdiction-specific legal review has not been completed.
- Supabase's security advisor reports leaked-password protection disabled. It is not represented as enabled by this release.
- The 1200×630 social preview is SVG. Some crawlers may require a PNG/JPEG fallback.
- This candidate is a website release; the Android wrapper has not been rebuilt or independently tested as part of this change.

## Post-merge verification

1. Confirm the merge commit is on `main` and the existing Pages publisher completes successfully.
2. Verify the public homepage and representative routes, the seven-link navigation, Academy, Research, Security, Trust, Contact, page metadata and social image.
3. Check the public homepage HTML and its versioned stylesheet to confirm the V2 bundle is being served.
4. If Pages does not publish from `main`, stop and inspect the current Pages configuration. Do not force-push or change the publishing source without a separate decision.
5. Carry out the remaining account journeys with approved QA accounts and a test inbox before promoting those account features as fully verified.

## Rollback

- Identify the merge commit that introduced V2.
- Use a reviewed **revert commit** for that merge; do not force-push or delete `main`.
- Allow the existing Pages publisher to deploy the revert, verify the production site and protected Academy access, and keep the recovery branch unchanged until rollback is confirmed.

## Release integrity

No destructive database operation, schema migration, user-data update or Auth-provider mutation is included in this release.

## Follow-up production deployment — 14 December 2026

- PR #2: https://github.com/myousaf4qwer-svg/zero-labs/pull/2
- Production commit: `0babaa475d167ed4aeb667b97176b591d651fee7`
- Pre-merge release-head security/quality checks: [49310756520](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49310756520), success (24/24 steps).
- Post-merge production security/quality checks: [49312790104](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312790104), success.
- GitHub Pages deployment: [49312787537](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49312787537), success.
- Live uncached HTTP checks passed for Home, Academy, Research, Security, Trust Center, Contact and service-worker.js.
- Published cache: `zero-labs-shell-v45`; stylesheet: `platform.css?v=39`.

No Supabase data/schema/auth-provider changes were part of this release. Email and Google OAuth journeys, Stripe/card checkout, server-side contact intake, branch protection, dark theme and additional languages remain unconfigured or incomplete and must not be represented as active.


## Current candidate — 14 December 2026

- **Branch:** `v2.0/phase-02-security-hardening`
- **Pull request:** [#4 — ZERO LABS V2.0 institutional redesign and security hardening](https://github.com/myousaf4qwer-svg/zero-labs/pull/4)
- **Candidate commit:** `db665bfa7eb007391d56d525884d01845ec7d42f` (design pass); documentation reconciliation follows on the same branch.
- **CI:** 25/25 checks passed on design commit in run [49319279384](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49319279384). A documentation-only follow-up commit triggers its own required check.
- **Production:** unchanged; do not deploy this branch directly. GitHub Pages deploys from `main` after an approved merge.

Before release, complete the fresh viewport screenshots and assistive-technology review, plus authorized authenticated tests for registration/confirmation, password recovery, session persistence, protected Academy access, progress, assessments, certificates and admin/premium boundaries. Confirm Google OAuth and email delivery with owner-controlled configuration. The current Contact form is still a validated `mailto:` draft; premium payment approval remains manual. No database migration is part of this candidate.

**Rollback:** because no production commit or database migration was made by this candidate, there is nothing to roll back in the live system. Close or revise the pull request if review finds a regression; never reset Supabase data to roll back frontend work.


## Academy subject filter — 14 December 2026

The Academy catalogue now adds a third discovery control, **Subject Area**, alongside the existing free-text search and competency-level filter. Nine display categories are derived deterministically from existing course IDs: Foundations & Systems; Identity & Access; Detection & Response; Network & Connectivity; Cloud & Platform; Application & Software; Governance, Risk & Privacy; Hardware & Emerging Technology; and Architecture & Assurance.

Every one of the 116 existing course IDs maps to exactly one category. The category appears on each course card and is available as a combined filter with search and level; Clear Filters resets all three controls. This is a frontend classification only: no Academy database record, course slug, price, entitlement, content, lesson or assessment changed.

GitHub Actions run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) passed **26/26 steps**, including the category taxonomy check (9 unique categories, 116 unique course IDs, no unmapped courses, card metadata and reset wiring). It remains a source/CI validation; a fresh browser interaction test at all target viewport sizes has not been run.


## Academy subject-category update — candidate only

PR #4 adds the Academy Subject Area filter and card category labels. Nine derived categories cover all 116 course IDs; CI run [49321474216](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49321474216) passed 26/26 steps. This is a static validation; repeat the actual filtering and responsive checks in a browser before merge. The change does not touch Supabase or production and is not deployed.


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


## Final production deployment — 14 December 2026

- **Status:** Deployed successfully.
- **Production URL:** https://myousaf4qwer-svg.github.io/zero-labs/
- **Merge commit:** `6c8a6bee49942196ca0b52de5ece7d6604e367d6`.
- **Pages workflow:** [49322289795](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322289795) — build and deploy jobs passed.
- **Production quality workflow:** [49322292895](https://github.com/myousaf4qwer-svg/zero-labs/actions/runs/49322292895) — 26/26 checks passed.

No database migration or manual GitHub Pages publish action was required. The release is delivered from `main`. For an installed PWA or stale browser tab, close the old tab and reload the site to let the v47 service worker refresh the application shell. Clear the site's cached files only if a normal reload continues to show an older version.

**Known release boundary:** the deployment pipeline succeeded, but a direct browser fetch from this working session could not reach the GitHub Pages host due to DNS/network restrictions. Confirm the rendered site from a normal browser; then perform the documented post-release QA for mobile layout, screen reader, Auth/email/OAuth, Academy and admin journeys. Do not change Supabase policies or grant credentials as a workaround.


## Live route smoke test — 14 December 2026

Post-deployment cache-bypassed live browser fetches returned HTTP 200 for Home, Academy, Research, Security, About, Trust Center and Contact. The homepage canonical/social metadata and the Academy Subject Area filter were confirmed. The Academy subject filter was interacted with live: 116 catalogue cards, 10 Network & Connectivity matches and 116 restored after clearing. A 320px live viewport measurement found no document-level horizontal overflow. Full details and untested checks are in `TESTING_REPORT.md` section 25. Other target widths and assistive-technology testing remain follow-up work.


## Logo identity correction — 14 December 2026

The logo's pre-V2.0 colors have been restored in the favicon, shared brand marks and course/PDF watermark while the V2.0 website palette remains in place. The change is released through a dedicated branch and pull request with a logo-color CI assertion. Asset refresh versions are `platform.css?v=40` and `zero-labs-shell-v48`. After deployment, normal reload should refresh the app shell; installed PWAs may need to be closed and reopened once.


## Institutional design system and appearance control — 14 December 2026

The shared application now uses a refined Inter-first/Manrope-fallback typography stack, tokenized spacing, borders, radii, shadows and surfaces, plus a persistent light/dark control. Unset preferences follow the user's operating-system theme; manual choices are saved in local storage. The original vivid-blue ZERO LABS logo remains unchanged in both appearances.

Decorative continuous motion has been toned down while retaining low-key component feedback. Cache identifiers: `platform.css?v=41` and `zero-labs-shell-v49`. The added CI step checks theme markup, tokens, key dark-surface rules and cache references before promotion.


## Institutional editorial presentation — 14 December 2026

The homepage and About page now use the V3 institutional editorial system, with an abstract geometric founder identity treatment in place of an unapproved portrait. The existing application renderer and all backend integrations remain unchanged. Shared asset versions: `platform.css?v=44` and `zero-labs-shell-v52`. See `DESIGN_SYSTEM.md` for the visual specification and logo governance.
