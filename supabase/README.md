# ZERO LABS / Private Academy database

The Academy front end is hosted on GitHub Pages. Supabase Auth provides member sessions. Lesson content, assessment questions and answer keys are stored in Supabase, not in the public JavaScript bundle.

## Live project status

The production Supabase project currently contains:
- 116 Academy tracks: 18 standard tracks across beginner, intermediate, advanced and expert levels, plus 98 paid expert masterclasses
- 880 protected lessons, including 784 premium lessons
- 1,106 assessment questions and 1,106 private answer keys
- 98 premium masterclasses with PKR catalogue prices and database-enforced account entitlements
- Account-owned lesson progress and quiz-attempt tables
- Row Level Security on every exposed Academy table
- Server-side grading with a 70% pass threshold

The new advanced/expert track material and assessment data were inserted directly into the Supabase project. Question prompts/options are member-only. Correct answers and explanations remain in the non-exposed `app_private.academy_quiz_keys` table.

## Premium masterclasses

Ninety-eight expert programmes are available as paid masterclasses. The original 70-track catalogue includes:
- Adversary Emulation & Purple Team Command — PKR 7,500
- Cloud Resilience & Incident Command — PKR 8,500
- Secure AI Product Assurance — PKR 9,500
- Executive Security Leadership & Board Strategy — PKR 8,500
- Web Application Ethical Hacking & Exploit Validation — PKR 11,900
- Network Penetration Testing & Segmentation Assurance — PKR 12,500
- Active Directory Security & Enterprise Attack Simulation — PKR 13,900
- Cloud Penetration Testing & Configuration Assurance — PKR 13,900
- Red Team Operations & Purple Team Validation — PKR 14,500
- Wireless Security Assessment & Wi-Fi Defense — PKR 10,900
- API Security Testing & Authorization Assurance — PKR 11,900
- Reverse Engineering & Malware Analysis Lab — PKR 13,900
- Exploit Research & Secure Proof-of-Concept Engineering — PKR 14,900
- Advanced Vulnerability Research & Coordinated Disclosure — PKR 15,900
- Browser Security Architecture & Client-Side Defense — PKR 14,900
- OAuth 2.1 & OpenID Connect Security Engineering — PKR 14,900
- SAML Federation & Enterprise SSO Assurance — PKR 14,900
- Enterprise PKI & Certificate Infrastructure Engineering — PKR 16,900
- Cryptographic Engineering & Key Management — PKR 17,900
- Windows Enterprise Endpoint Security & Hardening — PKR 15,900
- Linux Server Hardening & Enterprise Defense — PKR 14,900
- macOS Enterprise Security & Fleet Assurance — PKR 15,900
- Endpoint Detection & Response Engineering — PKR 16,900
- SIEM Architecture & Advanced Correlation Engineering — PKR 16,900
- SOAR Security Automation & Response Orchestration — PKR 16,900
- Elite SOC Operations & Security Program Engineering — PKR 15,900
- Cyber Threat Intelligence & Strategic Analysis — PKR 15,900
- Advanced Threat Hunting & Hypothesis-Driven Investigation — PKR 16,900
- MITRE ATT&CK Mapping & Detection Engineering — PKR 15,900
- Ransomware Resilience, Recovery & Crisis Leadership — PKR 16,900
- Email Security & Business Email Compromise Defense — PKR 14,900
- Phishing-Resistant Authentication & Identity Defense — PKR 14,900
- Insider Risk Detection & Privacy-Aware User Analytics — PKR 15,900
- Enterprise Database Security & Data Access Governance — PKR 15,900
- PostgreSQL & Supabase Security Engineering — PKR 15,900
- Secrets Management & Workload Identity Architecture — PKR 16,900
- CI/CD Pipeline Security & Build Integrity — PKR 15,900
- Software Supply Chain, SBOM & Artifact Assurance — PKR 16,900
- Microservices & Service Mesh Security Engineering — PKR 16,900
- Serverless & Event-Driven Application Security — PKR 15,900
- AWS Security Engineering & Architecture Masterclass — PKR 17,900
- Microsoft Azure Security Engineering Masterclass — PKR 17,900
- Google Cloud Security Engineering Masterclass — PKR 17,900
- SaaS Security Posture & Enterprise Application Governance — PKR 15,900
- Cloud Forensics & Incident Investigation — PKR 16,900
- Cloud-Native Runtime Threat Detection & Defense — PKR 16,900
- Kubernetes Incident Response & Cluster Recovery — PKR 16,900
- Network Traffic Forensics & Protocol Analysis — PKR 15,900
- Advanced Firewall & Perimeter Security Architecture — PKR 15,900
- VPN & Enterprise Remote Access Security Assurance — PKR 14,900
- DNS Security & Critical Infrastructure Defense — PKR 14,900
- SPF, DKIM & DMARC Enterprise Email Authentication — PKR 14,900
- IoT Security Assessment & Device Lifecycle Assurance — PKR 15,900
- Industrial OT & ICS Cybersecurity Assurance — PKR 17,900
- Embedded Firmware Security & Secure Boot Engineering — PKR 17,900
- Automotive Cybersecurity & Vehicle Systems Assurance — PKR 17,900
- 5G Telecom Security & Core Network Assurance — PKR 19,900
- Blockchain Security & Smart Contract Assurance — PKR 19,900
- DeFi Protocol Risk & Decentralized Finance Assurance — PKR 19,900
- Privacy Engineering & Enterprise Data Governance — PKR 15,900
- Data Loss Prevention & Sensitive Data Governance — PKR 15,900
- Digital Identity Verification & Fraud Defense — PKR 15,900
- Payment Systems Security & PCI DSS Assurance — PKR 17,900
- Advanced Threat Modeling & Security Architecture Masterclass — PKR 15,900
- Security Testing Automation & Safe Fuzzing Engineering — PKR 16,900
- Secure Code Review, SAST & DAST Engineering — PKR 15,900
- Browser Extension & WebAssembly Security — PKR 15,900
- Android Security Research & Platform Hardening — PKR 16,900
- iOS Application Security & Privacy Engineering — PKR 16,900
- Enterprise Backup, Disaster Recovery & Cyber Resilience — PKR 15,900

Each paid track includes eight protected lessons, eight applied lab briefs, two worked examples within each lesson, ten graded assessment questions and a 70% pass threshold. The course pages display the learning outcomes, relevant tool categories and expected capstone deliverables before enrolment. The programme is self-paced; estimated hours are guidance, not guaranteed completion times. It does not promise external accreditation, professional certification, instructor mentoring or employment. The eight added ethical hacking masterclasses cover web applications, network segmentation, Active Directory, cloud assessment, red-team operations, wireless security, API security and reverse engineering. Prices are stored on the database course record, not accepted from the browser. The current enrolment flow is **manual payment verification**: a member submits a request; the site does not charge a card; the founder verifies payment through the chosen external channel and approves the request in the founder console. The member receives an account-bound entitlement only after approval. No payment gateway or automatic card processing is currently connected.


### Additional 28 specialist masterclasses

The following specialist tracks complete the 98-course premium catalogue. The values below are the authoritative database prices in PKR:

- Binary Program Security & Memory Safety Analysis — PKR 17,900
- Windows Internals & Kernel Security Engineering — PKR 18,900
- Linux Kernel, Drivers & System Call Security — PKR 17,900
- UEFI, BIOS & Platform Firmware Assurance — PKR 18,900
- Hardware Security, Side-Channel & Trusted Execution — PKR 19,900
- Bluetooth & BLE Security Assessment — PKR 16,900
- NFC, RFID & Physical Access Technology Assurance — PKR 16,900
- Software-Defined Radio & RF Security Assessment — PKR 18,900
- Satellite & Space Systems Cybersecurity — PKR 19,900
- BGP, RPKI & Internet Routing Security — PKR 18,900
- SD-WAN, SASE & Secure Edge Architecture — PKR 17,900
- Hypervisor & Virtualization Security Engineering — PKR 18,900
- Memory Forensics & Volatile Evidence Analysis — PKR 18,900
- Windows Digital Forensics & Event Reconstruction — PKR 17,900
- Linux Digital Forensics & Artifact Investigation — PKR 17,900
- GraphQL Security & API Query Governance — PKR 16,900
- CDN, Web Cache & Reverse Proxy Security — PKR 17,900
- External Attack Surface & Exposure Management — PKR 16,900
- Enterprise Vulnerability Management & Risk-Based Remediation — PKR 16,900
- Bug Bounty Operations & Responsible Vulnerability Disclosure — PKR 17,900
- Detection-as-Code & Sigma/YARA Rule Engineering — PKR 17,900
- Security Data Science & Behavioral Analytics — PKR 18,900
- Quantum-Safe Cryptography Migration & Post-Quantum Readiness — PKR 19,900
- AI Agent Security & Tool-Boundary Assurance — PKR 19,900
- Physical Security Systems & Access-Control Assurance — PKR 16,900
- Network Access Control & Device Trust Engineering — PKR 16,900
- Network Deception, Honeypots & Defensive Lure Operations — PKR 17,900
- Identity Governance, Privileged Access & PAM Engineering — PKR 18,900

## Expanded specialist curriculum

The six additional tracks are:
- **Advanced:** Identity & Access Management Engineering; Mobile Application Security Engineering; Container & Kubernetes Security; Malware Analysis & Defensive Triage.
- **Expert:** AI & Machine Learning Security; Cybersecurity Governance, Risk & Compliance.

Each new specialist track contains six lessons and eight assessment questions. Malware analysis content is limited to safe handling, isolated defensive analysis, detection and reporting.

## Database files

- [revoke_profile_activity_excess_privileges.sql](./revoke_profile_activity_excess_privileges.sql) — removes table-level TRUNCATE/REFERENCES/TRIGGER/MAINTAIN rights from browser roles on profiles/activity events, keeps required member reads/activity inserts, and tightens future public-table defaults. This script has been applied to production and is safe to re-run.

- [academy_private_schema.sql](./academy_private_schema.sql) — original Academy tables, indexes, grants and RLS policies.
- [advanced_academy_assessments.sql](./advanced_academy_assessments.sql) — incremental schema for question banks, private answer keys, member-owned attempts and server-side grading. It contains no question content or answer keys.
- [harden_existing_auth_functions.sql](./harden_existing_auth_functions.sql) — restricts internal trigger functions, moves the admin-check helper out of the exposed public schema, and consolidates member/admin read policies.
- [premium_academy_access.sql](./premium_academy_access.sql) — creates private purchase-request and entitlement tables; server-side access, request, approval and rejection functions; course-level RLS; and a premium entitlement check in quiz grading. It contains no lesson text, question prompts or correct answers.
- [index_academy_and_activity_foreign_keys.sql](./index_academy_and_activity_foreign_keys.sql) — indexes foreign keys and recent-activity query paths.

The live project has already had these changes applied. Do not rerun migrations against production unless you understand the change and have a current backup. Course metadata and public schema are safe to review, but premium lesson/question content and the 1,106 private answer keys must never be exported to this repository.

## Access model

- Anonymous users have no SELECT grant on Academy lesson or assessment prompt tables.
- Authenticated, non-anonymous members can read free course lessons and assessment question/options. Premium lesson and question reads additionally require an active account entitlement or founder-admin access.
- Correct answers and explanations are in the internal `app_private` schema, with no table privileges granted to `anon` or `authenticated`.
- `public.submit_academy_quiz` is executable only by authenticated members. It validates the submitted question set, grades against the internal answer key and saves the database-calculated result.
- Members can read only their own quiz-attempt history; they cannot directly insert or edit attempt rows.
- A member can read, create and update only their own `academy_progress` row, and the row is accessible only while the member has access to that course.
- Premium enrolment requests and entitlements are stored in non-exposed `app_private` tables with no direct browser-role table grants. Members can submit a request and read their own latest status through narrowly scoped RPCs. Only a founder administrator can list, approve or reject requests.
- Course pricing is read from the database when a request is created. Browser-supplied price values are not accepted. Approval records the verified payment reference and grants the corresponding user/course entitlement.
- Progress writes are checked against actual lesson IDs for the selected course.
- The older answer-bearing `academy_quizzes` table has had browser-role SELECT privileges and its member-read policy revoked.
- The internal admin helper is in the unexposed `app_private` schema; trigger functions are not callable as public client RPC endpoints.
- Browser roles do not have table-level `TRUNCATE`, `REFERENCES`, `TRIGGER` or `MAINTAIN` privileges on `profiles` or `activity_events`; only required authenticated `SELECT` and activity `INSERT` permissions are retained. Future `public` tables created by `postgres` no longer receive broad anon/authenticated table defaults.

Course metadata is mirrored in the public JavaScript because it is displayed on the public Academy catalogue. PKR remains the database price source; the public catalogue also shows a fixed, rounded USD reference for international visitors. It is not a live currency conversion, and settlement amount and currency are confirmed manually. Protected lesson content and answer keys are not embedded there. Never put a service-role key in browser JavaScript.

## Verification performed

- Confirmed 116 course rows, 880 lesson rows and 1,106 question rows, with 1,106 matching private answer keys.
- Confirmed ninety-eight premium courses have a database price and that purchase/entitlement tables are inaccessible to direct authenticated table reads.
- Read-only member-session test confirmed free lessons remain visible while premium lessons are hidden without a purchase entitlement. The premium course access helper returned false for an unpaid member.
- Confirmed anonymous access is not granted to private answer keys or the quiz submission RPC.
- Confirmed authenticated members are allowed to submit a quiz while direct SELECT access to private answer keys remains denied.
- Simulated an authenticated member submission through the grading function and verified that the attempt was visible to that member. The test transaction was rolled back, leaving no test attempt.
- Verified each course has the expected number of lessons and assessment questions.
- Ran Supabase security, performance and health checks after the changes.

A real browser sign-in and lesson-completion flow still needs a human end-to-end check. Automated source and database checks do not prove the complete browser UX.

## Auth plan limitation

The live Supabase project is currently on the **Free** plan. Supabase's current project advisor still reports leaked-password protection as disabled. This cannot be fixed with a SQL migration. Review the project's plan and Auth password-security settings before considering an upgrade. Keep email confirmation enabled.

Do not run destructive tests against real user data.


## Expanded curriculum data

The live catalogue contains 116 courses, including 98 premium courses, 880 lessons and 1,106 assessment questions with 1,106 matching private answer keys. All lesson bodies are stored in Supabase and fetched only after the authenticated session and course entitlement checks succeed. Private answer keys remain in `app_private.academy_quiz_keys`; correct choices are never shipped in the public bundle.

Each lesson includes tool explanations, reference frameworks, local or read-only command examples, two worked cases, a professional method and a practice brief. Command examples are designed for localhost, synthetic artifacts or an explicitly authorized isolated lab.

## Consent-based site traffic analytics

The 15 December 2026 migration site_traffic_analytics_20261215 adds public.site_visits for the founder's daily website-traffic report. Browser tracking is off until the visitor opts in to Analytics. The browser supplies only a random first-party UUID and the current page path; a database trigger stamps the time and Pakistan-local date and derives the authenticated member ID from the Supabase request context. The browser cannot set or spoof the member ID or event timestamp.

RLS is enabled. The anon and authenticated roles receive column-level INSERT permission only for visitor_id and page_path; direct SELECT, UPDATE and DELETE are not granted. A private app_private reporting function verifies the existing admin role before returning today's counts and the latest 50 consented route visits through the authenticated-only public.get_admin_site_traffic() RPC. Guest rows are labelled with short random browser identifiers, not treated as real-world identities. Analytics does not store IP addresses, full referrers, device fingerprints or location data.

Daily counts use the Asia/Karachi calendar day. Each browser is counted once per route per day, so reloads do not inflate the page-entry total. Existing traffic before this migration is not backfilled.
