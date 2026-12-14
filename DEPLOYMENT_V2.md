# ZERO LABS V2.0 — Candidate deployment and rollback guide

**Current state:** draft release candidate on `redesign-v2`. Do not publish it by changing the Pages source or copying files into `main`.

## Review before release

1. Open the [draft pull request](https://github.com/myousaf4qwer-svg/zero-labs/pull/1) and confirm its head commit is the latest `redesign-v2` commit.
2. Wait for the repository's Security and quality checks workflow to complete successfully on that exact head SHA. A green run on an older commit is not sufficient.
3. Complete the still-open authenticated tests using a dedicated QA account and a test inbox: login, registration confirmation, password recovery, session persistence, protected lesson retrieval, progress writes, quiz submission/history, logout and permitted admin boundaries.
4. Verify Google OAuth only after the Google Cloud web client and Supabase Google provider have been deliberately configured by the project owner. Do not put OAuth secrets in GitHub source or frontend files.
5. Confirm the contact email-draft behavior is acceptable. It is not a server-side submission endpoint and has no server-side spam protection.
6. Check the SVG preview on the intended social platforms. Provide a PNG/JPEG fallback if a platform does not accept SVG cards.
7. Review privacy/retention text and have the project owner approve it before public release.

## Release procedure

- Keep the pull request as **Draft** until all release blockers are closed or explicitly accepted by the owner.
- Before merging, confirm `main` still points to the expected production commit and the recovery branch `backup/production-v1-2026-12-14` still exists.
- Only an authorized repository maintainer should mark the pull request ready and merge it after review. This guide does not authorize an automatic merge.
- After merge, inspect **Repository → Settings → Pages** and confirm the repository's existing Pages publishing source. Do not change it to a new branch or workflow without confirming the current setup.
- Verify the deployed site URL, representative pages, navigation, Academy route loading, CSP/referrer metadata and the social-preview asset. Confirm the GitHub Pages deployment has completed for the merge commit before announcing release.
- If the configured Pages source does not publish from `main`, stop and reconcile its configuration; do not copy or force-push candidate files into another publishing branch.

## Rollback

- Stop further release changes and identify the merge commit that introduced V2.
- Use a reviewed **revert commit** for that merge (or a reviewed sequence of revert commits). Do not force-push or delete the production branch.
- Allow the existing Pages publisher to deploy the revert commit, then verify the production site and protected Academy access.
- Keep the recovery branch unchanged until the rollback has been verified.

## Current release limitations

- No V2 deployment has been performed.
- No Supabase schema, data or auth provider settings were changed for V2.
- A successful source/renderer test is not a substitute for real authenticated backend testing.
- The Android wrapper has not been rebuilt for this website-only candidate and is not part of this release candidate's tested scope.
