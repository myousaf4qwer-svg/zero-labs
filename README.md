# ZERO LABS

**Think in systems. Defend with intention.**

ZERO LABS is an independent cybersecurity education and technical research initiative founded by **M. Yousaf Zia**. The public website is a static HTML, CSS and JavaScript application hosted on GitHub Pages. Supabase provides member authentication and protected Academy data.

## Academy at a glance

- **205 original courses** across **9 academic departments**.
- **78 standard courses** and **127 protected premium masterclasses**.
- **1,472 lessons** and **1,876 graded assessment questions** in the current catalogue.
- **37 searchable subject areas**, covering AI, programming languages, web development, data, cloud, DevOps, IT, cybersecurity, mobile, game development, design and professional skills.
- **43 curated skill and career learning paths**, including routes for Java, C/C++, Go, Rust, PHP, Ruby, data science, machine learning, DevOps, IT operations, game development, mobile and data engineering.

The subject directory uses public market-catalogue categories as a discovery benchmark. ZERO LABS course titles, descriptions, lessons, projects and assessments are independently authored. No Codecademy lesson text, exercises, assessment answers, branding or proprietary course material is reproduced. ZERO LABS is not affiliated with Codecademy.


## Account access and email verification

- Member sign-in and registration are passwordless. Members request a one-time email verification and can either enter the code or follow the secure Supabase email link.
- Supabase Auth owns the session. The public site uses the project's publishable key only; protected course content, progress records, premium entitlements and founder operations remain subject to server-side database policies and authenticated RPC checks.
- For six-digit codes on both new registrations and returning members, configure the Supabase **Confirm signup** and **Magic link / OTP** email templates to include `{{ .Token }}`. Supabase selects the confirmation template for new or unconfirmed addresses and the magic-link/OTP template for confirmed members.
- Configure a production SMTP provider in Supabase Auth before allowing public email delivery. The built-in Supabase sender is restricted and rate-limited; it is for development/testing, not production delivery.
- Add `https://myousaf4qwer-svg.github.io/zero-labs/` to the Supabase Auth Site URL and redirect allow-list. Keep email confirmation enabled.

## Learning experience

- Department-first catalogue with course search, subject filters, competency level, access type and estimated study time.
- Guided skill and career paths that connect existing ZERO LABS courses into sequenced learning routes.
- Member learning dashboard with account-based course progress and assessment history.
- Portfolio projects, practice labs, original code challenges and a sandboxed HTML/CSS Studio.
- Career Center with role exploration, interview practice and evidence-led portfolio guidance.
- Certification study maps that link to the issuing organizations' current exam information.
- Resource Center with primary documentation links and original quick-reference notes.
- English, Urdu, Arabic, Simplified Chinese and Japanese interface options.

## Cookie consent and browser storage

- The shared site shell presents an opt-in consent panel with **Accept all**, **Essential only**, and **Manage choices** actions.
- The only consent cookie is the first-party `zl_cookie_consent` choice record. It stores the visitor's necessary, preferences and analytics choices for up to 180 days; optional categories default to off.
- Theme, language, saved courses, local workspace notes, project checklists, challenge practice marks and career-readiness checklist are only persisted when the visitor enables Preferences; without it, these local tools work for the current visit but do not persist across visits.
- Authenticated page-view and sign-in activity events are sent to Supabase only when Analytics is enabled. The site does not add advertising or cross-site marketing trackers.
- The visitor can reopen the panel and withdraw optional consent from the shared footer's **Cookie Settings** control.

## Access, privacy and security

Supabase Auth provides member sessions. The browser uses only the Supabase publishable key; privileged database keys must never be committed to this repository or exposed to the browser.

Course progress and assessment attempts belong to authenticated member accounts and are protected by Row Level Security. Protected lesson content, quiz answer keys and grading logic remain in the private database schema; the browser bundle contains public catalogue metadata and interface code, not protected answers. The database calculates assessment scores. The pass mark is 70%.

Premium enrolment uses a manual payment-verification workflow. The website does not currently process card payments, store card details or automatically unlock a course when a request is submitted. An administrator verifies the payment reference before the corresponding entitlement is granted.

The personal security checkup and local notebook remain in the visitor's browser. Browser utilities do not send their input to ZERO LABS. Do not enter passwords, authentication codes, government identifiers or confidential information into public forms or practice tools.

All practical security testing must be limited to systems the learner owns or has explicit written authorization to assess. Public accessibility is not permission. Course completion is educational progress, not formal accreditation, professional certification or a guarantee of employment.

## Technology

- HTML, CSS and vanilla JavaScript.
- Supabase Auth, protected database functions and Row Level Security.
- GitHub Pages static hosting and a service worker for public-shell caching.
- Sandboxed browser-based HTML/CSS practice; no general-purpose remote code execution service.

## Database migrations

- `supabase/academy_private_schema.sql` — private lesson and progress model.
- `supabase/advanced_academy_assessments.sql` — assessment questions, account-owned attempts and server-side grading.
- `supabase/premium_academy_access.sql` — purchase requests, entitlements, founder approval and premium access gates.

Premium course bodies and answer keys are seeded privately in Supabase and are intentionally not committed to this public repository.

## Copyright and content use

Original ZERO LABS course lessons, assessment questions, answer explanations, project and lab instructions, research notes, original diagrams, interface design and brand materials are reserved to ZERO LABS to the extent ZERO LABS owns or controls those rights. Unless a separate licence is shown, the project does not offer those materials under an open-source or Creative Commons content licence. See [COPYRIGHT.md](COPYRIGHT.md) and the Trust Center's [Content & copyright notice](trust.html#intellectual-property).

Third-party photographs, fonts, libraries, trademarks and quotations remain subject to their respective owners' licences. The public GitHub repository can be viewed and forked through GitHub under GitHub's platform terms; that platform permission is distinct from an unrestricted licence to republish, sell or reuse original educational content outside GitHub.

## Contact

- Founder: **M. Yousaf Zia**
- General enquiries: [zerolabs.sec@gmail.com](mailto:zerolabs.sec@gmail.com)
- Founder / project lead: [myousaf4qwer@gmail.com](mailto:myousaf4qwer@gmail.com)
- WhatsApp: [+92 342 655 8342](https://wa.me/923426558342)

## Publishing

The production site is hosted at [myousaf4qwer-svg.github.io/zero-labs](https://myousaf4qwer-svg.github.io/zero-labs/). The repository publishes from the `main` branch through GitHub Pages. A push to `main` triggers the configured Pages publishing workflow.

For local review, open `index.html` in a browser. For secure-context features such as Web Crypto and service workers, test through GitHub Pages or a local HTTPS-capable development server.


## V5 institutional redesign

The V5 redesign refreshes the shared visual system, navigation surfaces, public pages, Academy, member workspace and responsive controls while preserving the original application and Supabase access model. The pricing page lists all 127 individually priced premium masterclasses, supports search/filter/sort, and explains the manual enrolment verification process. Existing catalogue prices are retained and the Supabase pricing seed is aligned with all 127 premium course IDs.

The refreshed favicon, social preview and installable-app theme use the current ZERO LABS visual identity. See [REDESIGN_V5_AUDIT.md](REDESIGN_V5_AUDIT.md) for implementation scope, price notes and backend deployment limitations.
