# Security Policy — ZERO LABS

ZERO LABS welcomes responsible reports about security issues affecting this website and its services.

## Reporting

Email **zerolabs.sec@gmail.com** with:
- A clear description of the issue and its potential impact.
- The affected page or component.
- Reproduction steps that do not access another person's data.
- Screenshots or sanitized evidence where useful.

Please do not include passwords, session tokens, personal data, or live exploit payloads in an initial report. We will acknowledge reports as soon as reasonably possible and work to validate and address confirmed issues.

## Scope and safe testing

- Only test systems and accounts that you own or have explicit written permission to assess.
- Do not access, modify, delete, or retain another person's data.
- Do not perform denial-of-service, spam, social engineering, credential attacks, or destructive testing.
- Do not test Supabase, GitHub, hosting providers, or other third-party infrastructure beyond the permissions those providers explicitly grant.
- Stop testing and report immediately if you encounter sensitive data.

## Privacy and Academy access

The website's member activity feature records authenticated account events and page paths for signed-in users. It is not a keystroke logger and does not monitor activity outside the website.

Academy lesson content and assessment prompts are available only to authenticated, non-anonymous members through Row Level Security. Each member's lesson progress and assessment-attempt history are restricted to their own account. Quiz answer keys are stored in the non-exposed `app_private` schema and are not granted to browser roles. Assessment scores are calculated by a database function after submission; browser code does not supply the score. The pass threshold is 70%.

Internal admin checks run through a non-exposed database schema. Internal trigger functions are not granted as public client RPC endpoints. Public GitHub Pages files must not contain private lesson content, quiz answer keys, service-role keys, database passwords, or other privileged secrets. The browser may contain the Supabase publishable key, which is intended for public clients and must always be combined with restrictive RLS.

Do not submit secrets or sensitive personal information through public contact channels. This policy does not grant permission to test any system.
