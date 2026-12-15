# ZERO LABS

**Think in systems. Defend with intention.**

ZERO LABS is an independent cybersecurity education and research initiative founded by **M. Yousaf Zia**. This repository contains its responsive static website, built with HTML, CSS and vanilla JavaScript, with Supabase providing member authentication and protected Academy data.

## Experience

- **Academy:** 195 learning tracks across nine academic departments: 68 standard courses and 127 protected premium masterclasses, with 1,412 lessons and 1,796 graded assessment questions. Signed-in members can track progress across devices.
- **Assessment integrity:** question prompts and options are available only to authenticated members. Correct answers and grading logic are stored in a private database schema; the database calculates scores and saves each member's attempts. The pass mark is 70%.
- **Premium masterclasses:** 127 expert programmes spanning adversary emulation, cloud incident command, AI assurance, executive leadership, ethical web and API testing, network segmentation, enterprise directory security, cloud assessment, red-team operations, wireless defense and reverse engineering. Each has eight lessons and ten assessment questions, with practical examples and authorized lab exercises. Standard-member purchases are manually verified; administrator accounts receive complimentary access.
- **ZERO Signal Checkup:** an eight-point personal security checklist. Selections remain in local browser storage; it is not a verified security rating.
- **Practice Labs:** safe decision-making scenarios that run entirely in the browser.
- **Offline-ready public experience:** a web app manifest and service worker cache public learning pages and assets after the first successful visit. Protected Academy content still requires an active online member session.
- **Toolbench:** a URL anatomy explainer, a browser-side SHA-256 utility for harmless sample text, and defensive security-header references.
- **Research Desk:** plain-language defensive field notes.
- **Services:** scope-led security review and education enquiries.
- **Trust Center:** authorization, privacy, responsible disclosure and website limitations.
- **Contact:** a project-brief form that opens a draft in the visitor's email application. There is no server-side contact submission endpoint.

## Privacy and security boundaries

The public website is hosted with GitHub Pages. Supabase Auth provides member sessions. The browser uses only the Supabase publishable key; privileged database keys must never be committed to this repository or delivered to the browser.

Academy lesson progress and assessment attempts are stored against the authenticated account and protected by Row Level Security. Quiz answer keys remain in the non-exposed `app_private` schema and scores are calculated by a database function. The public JavaScript bundle contains course metadata, PKR catalogue references, fixed USD display equivalents and interface code, not protected lesson content or answer keys. PKR remains the database price source; the USD display is a rounded reference, not a live exchange-rate quote. Premium payment requests are currently handled through a manual verification workflow; the website does not process card payments or store card details.

The personal checkup remains local to the visitor's browser. Browser-based utilities do not send their input to ZERO LABS. Do not enter passwords, authentication codes, government identifiers or confidential information.

All real security testing requires explicit written authorization, clear targets and exclusions, an agreed schedule, data-handling rules and a reporting process. Public accessibility is not permission. Course material is educational and does not constitute professional certification, legal advice or a guarantee of job readiness.


### Premium course value and enrolment

Each paid track includes eight protected lessons, eight applied lab briefs, ten database-graded questions, a 70% pass threshold, account-based progress tracking and a defined final project deliverable. Course pages explain the relevant learning outcomes, specialist tool categories and expected project evidence before enrolment. Study-time figures are estimates for self-paced learning, not guaranteed completion times. The programme does not claim formal accreditation, a professional certification, instructor mentoring or job placement. Payment requests are manually reviewed; the site does not automatically charge cards or unlock access before verification.

## Database migrations

- `supabase/academy_private_schema.sql` documents the original private lesson and progress model.
- `supabase/advanced_academy_assessments.sql` adds multi-question assessments, account-owned attempt records and server-side grading. Question content and correct answers are seeded privately in the connected Supabase project and are intentionally not stored in this public repository.
- `supabase/premium_academy_access.sql` documents private purchase requests, account-bound entitlements, founder approval, course-level Row Level Security and premium quiz-grading gates. Premium lesson/question content and answer keys remain in Supabase and are not committed here.

## Contact

- Founder: **M. Yousaf Zia**
- General enquiries: [zerolabs.sec@gmail.com](mailto:zerolabs.sec@gmail.com)
- Founder / direct contact: [myousaf4qwer@gmail.com](mailto:myousaf4qwer@gmail.com)
- WhatsApp: [+92 342 655 8342](https://wa.me/923426558342)

## Publish

The site is designed for GitHub Pages. In the repository, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, then save.

## Local development

Open `index.html` in a browser for basic public-page review. For browser APIs that require a secure context (such as Web Crypto), test via GitHub Pages or a local HTTPS-capable development server.


## Earlier specialist curriculum milestone (historical — superseded by the current catalogue below)

The Academy now contains **156 tracks**, including **112 premium specialist masterclasses**, **1,148 protected lessons** and **1,454 graded assessment questions**. Every lesson includes technical foundations, reference material, tool explanations, locally scoped or read-only CLI examples, a professional workflow, two worked examples and an applied practice brief.

The 28 newest premium specializations add binary and kernel security, UEFI and hardware assurance, Bluetooth/NFC/RF, space systems, BGP/RPKI, SD-WAN/SASE, hypervisors, memory and OS forensics, GraphQL, CDN security, exposure and vulnerability management, responsible disclosure, detection-as-code, security analytics, quantum-safe migration, AI agent assurance, physical access, NAC, deception and privileged-access governance.

Command examples are restricted to local systems, synthetic artifacts or explicitly authorized training environments. No lesson or answer key is embedded in the public JavaScript bundle.

## Earlier course expansion milestone — 14 December 2026 (historical)

The verified catalogue contains **156 courses**: **44 standard tracks** and **112 premium masterclasses**, with **1,148 protected lessons**, **1,454 graded questions** and **1,454 private answer keys**. Forty programmes were added across programming languages, digital marketing, SEO, social media, freelancing, product design and video production.

Programming coverage includes HTML/CSS, Python, JavaScript/TypeScript, Java, C/C++, C#/.NET, Go, Rust, PHP/Laravel, Ruby/Rails, Swift, Kotlin, Dart/Flutter, SQL, R, Bash/PowerShell, Lua, MATLAB, Perl and Scala. Premium programmes extend selected languages into production architecture, systems, data and cloud engineering.

Professional tracks include digital marketing foundations, SEO strategy, social media/community management, freelance client delivery, UI/UX design and video production. Premium offerings add growth experimentation, technical SEO operations, paid-media measurement and freelance studio operations.

All new material is original ZERO LABS instruction supported by official documentation. Market relevance was informed by developer and workforce skills reports; those sources are signals, not employment or income guarantees. Premium access and manual payment verification remain unchanged. Quiz keys stay in `app_private`; no premium lesson body or answer key is shipped in frontend JavaScript.

## Department-first Academy redesign — 14 December 2026

The course database now contains **195 courses across nine academic departments**: **68 standard tracks**, **127 premium masterclasses**, **1,412 protected lessons**, **1,796 graded questions** and **1,796 private answer keys**. Database checks report zero missing answer keys, zero lesson-count mismatches and zero premium invariant failures.

The 39 additions include Assembly, Nix, GDScript, Visual Basic .NET, VBA, Groovy, Zig, MicroPython, Lisp, Elixir, Objective-C, Haskell, Delphi, Fortran, Erlang, Julia, Clojure, Gleam, Ada, F#, OCaml, COBOL, Prolog, Solidity, Mojo, Odin and Elm, plus AI integration, agent workflows, data analytics, cloud DevOps, e-commerce, CRM, project management, documentation, remote collaboration, copywriting, brand design and freelance financial operations.

The Academy has separate departments for Cybersecurity & Ethical Hacking; Software Engineering & Programming; AI, Data & Automation; Cloud, DevOps & Platform Engineering; Networks, Hardware & Emerging Systems; Digital Marketing & Growth; Freelancing & Business Operations; Design & Creative Media; and Professional Practice & Communication. Premium programmes are grouped inside their matching departments.

A content-quality pass rewrote **356 existing lessons** across the earlier programming, business and selected cybersecurity tracks. Content includes course-specific concepts, specialist detail, tools, code or case examples, validation/failure modes and practical project briefs.

No exact duplicate course titles were found. Similar subjects were retained as distinct levels or specialisms to protect existing progress, notes, bookmarks, purchase records and entitlements. No course records were destructively deleted.


## International interface and motion system — 14 December 2026

The public site language selector now includes English, Urdu, Arabic, Simplified Chinese and Japanese. The interface translates navigation and common page controls locally in the browser. Technical lesson material may remain in English while specialist translations are prepared; no third-party translation service receives page content. Arabic and Urdu use right-to-left document direction, while Chinese and Japanese use their native writing direction and system-font fallbacks.

The shared visual system adds a slim page-reading progress indicator, restrained section entrance motion, refined Academy card hover depth and locale-aware typography. Motion follows the visitor's reduced-motion preference. The shared stylesheet is version 50 and the service-worker shell is version 58.

Current Academy data remains **195 courses (68 standard / 127 premium), nine academic departments, 1,412 protected lessons and 1,796 graded questions**. Authentication, private quiz keys, Row Level Security, entitlements, learner progress and manual payment verification are unchanged.


## Specialist institute presentation — 15 December 2026

The public site has been repositioned around specialist cybersecurity education and research. The homepage now foregrounds application and API assurance, cloud and platform security, identity engineering, detection and incident response, digital forensics, secure software delivery, network architecture and security governance.

The professional capability register describes potential scope-led areas for enquiry and learning. It does not represent guaranteed service availability, a staffed 24/7 security operations centre, a certification body or external accreditation. Any technical engagement remains subject to confirmed competence, capacity, ownership, written authorization and agreed scope.

The visual system removes the full-page animated glow/grid layer, cursor-driven spotlights/tilt and decorative orbit graphics. Pages use a flat institutional palette, technical registers, clear discipline cards and evidence-focused methodology. English, Urdu, Arabic, Simplified Chinese and Japanese language options remain in place. Course records and the AI/data department remain part of the existing Academy catalogue; no learner-bearing course or member data is removed.

Stylesheet version: 51. Service-worker shell: v59. Public metadata now uses the specialist security-institute positioning. Authentication, RLS, private assessment keys, entitlements, member progress and manual payment verification remain unchanged.
