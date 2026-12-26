# ZERO LABS V5 — Redesign and implementation audit

**Working branch:** `redesign-v5-complete-institutional`  
**Base:** `main` / V4 institutional release  
**Project identity:** ZERO LABS — Independent Security Office  
**Founder:** M. Yousaf Zia  
**Core line:** THINK IN SYSTEMS. DEFEND WITH INTENTION.

## Scope completed in this branch

- Applied a shared V5 institutional visual layer across the existing site shell, public pages, Academy, course surfaces, member workspace, research, services, resources, forms, footer and mobile navigation.
- Refined shared typography, contrast, surface hierarchy, cards, filters, forms, focus states, responsive layouts and dark/light presentation.
- Retained reduced-motion support and the established English, Urdu, Arabic, Simplified Chinese and Japanese interface options.
- Refreshed the ZERO LABS favicon, Open Graph/social preview artwork and installable web-app theme metadata using the established navy, steel-blue, off-white and lime identity.
- Rebuilt the pricing page as a searchable, sortable course-price register with individual programme fees and an explicit enrolment / payment-verification explanation.
- Added course duration to the learning-platform course data model so the pricing register can show the actual estimated study time.
- Advanced the shared stylesheet and service-worker cache version to CSS v58 / shell v69.
- Completed the premium course PKR seed so it covers all 127 premium catalogue IDs. Fixed the missing comma that previously interrupted the original SQL value list.

## Existing product features retained

The redesign deliberately keeps the existing HTML/CSS/vanilla-JavaScript application and its current information architecture rather than replacing it with a static mock-up.

- 205 original course routes across nine academic departments.
- 78 standard tracks and 127 protected premium masterclasses.
- Supabase-backed member authentication, account roles, protected lesson delivery, assessments, course progress, premium entitlements and founder review flows.
- Guided learning paths, projects, challenges, browser-based HTML/CSS practice, career preparation, external certification study maps, resource center, research notes, security checkup and browser utilities.
- Cookie-consent preferences, privacy-conscious visitor analytics, theme and language selection, Arabic/Urdu right-to-left behavior and keyboard-accessible navigation.
- Existing manual payment verification; no new card collection, public payment endpoint or client-side entitlement bypass has been introduced.

## Pricing rationale

The current catalogue already defines course-specific USD and PKR fees. The V5 review retains those actual values rather than applying an arbitrary flat fee or claiming a live exchange-rate conversion.

- Standard learning tracks: no course fee; a member account is used for the course and progress experience.
- Premium masterclasses: individually priced in the existing catalogue from **US$27 to US$72**.
- Existing PKR catalogue amounts range from **PKR 7,500 to PKR 19,900**.
- A premium masterclass is currently described as eight protected lessons, eight applied lab briefs and ten graded assessment questions. Estimated study time varies by course.
- The fee is displayed before a learner makes an enrolment request. A request is not a payment. Payment instructions and the settlement amount are confirmed separately; an administrator verifies the payment reference before granting access.
- No employment, certification, accreditation or income outcome is guaranteed.

### Database pricing alignment

The original `supabase/premium_academy_access.sql` price seed contained 98 premium course rows while the current frontend catalogue contains 127. V5 brings the SQL seed up to 127 exact course IDs using the `pricePkr` values already defined in `premium.js`. This is a source-level alignment only; it has not been executed against the hosted database in this branch.

## Deployment and backend status

The repository's connected Supabase project `zero-labs` (`zzteqqeidiznjvjvpimy`) reported status **INACTIVE** during the V5 audit on 26 December 2026. The static site can be built and deployed independently, but sign-in, stored progress, protected lesson delivery, purchase requests and admin verification depend on the hosted backend being active.

V5 does not automatically restore or resume the Supabase project. Restoration can have usage or billing implications and must be handled explicitly. Do not describe backend-dependent flows as verified until the project is active and the checks have been run.

## Verification plan

The V5 GitHub Actions validation checks:
- 205 course definitions, 78 standard courses and 127 premium courses.
- A unique PKR price for every premium course ID in the SQL seed.
- USD / PKR price bounds from the repository's existing catalogue.
- Pricing-page route, filters, sort controls and enrolment wording.
- CSS v58, service-worker shell v69 and synchronized cache references.
- Updated branding assets and installable-app metadata.
- Existing reduced-motion and multilingual/RTL compatibility markers.

A passing workflow validates repository structure and static implementation. It is not a substitute for authenticated end-to-end testing against an active Supabase project or a live visual review in multiple browsers and screen sizes.
