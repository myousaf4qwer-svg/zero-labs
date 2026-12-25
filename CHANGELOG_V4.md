# ZERO LABS V4 — Brand and Homepage Upgrade

**Branch:** `redesign-v4-independent-security-office`  
**Status:** Development candidate; production `main` is unchanged.

## Added

- Established the homepage headline: **THINK IN SYSTEMS. DEFEND WITH INTENTION.**
- Added an institutional entry point explaining three connected pillars: Academy, Research Desk and Security.
- Added direct, task-oriented calls to action for Academy, Research Desk and Security.
- Updated the social preview content to match the brand line and three-pillar model.
- Added `BRAND_STRATEGY_V4.md` and updated `DESIGN_SYSTEM.md` with V4 positioning and visual governance.

## Improved

- Clarified the public promise around cybersecurity education, source-led research and defensive engineering.
- Replaced a generic homepage capability action with clearer routes to existing destinations.
- Added responsive three-column / single-column pillar cards with keyboard focus states and reduced-motion support.
- Kept existing credited photography, wordmark and Z-mark.

## Preserved

- All 205 course route files and existing Academy catalogue metadata.
- Supabase Auth, protected lessons and assessment content, server-side grading, account-owned progress and premium entitlement controls.
- Existing services, Security hub, Trust Center, member workspace, Android source and GitHub Pages architecture.
- No database schema, policies, account records, course records, access grants or payment data were changed.

## Release engineering

- Shared stylesheet cache advanced to `platform.css?v=57`.
- Service-worker shell cache advanced to `zero-labs-shell-v68`.
- Updated regression checks for the new brand line, three-pillar section and asset versions.

## Verification boundary

The changes are committed to the V4 branch through GitHub. A pull-request CI run is required before calling the release validated. Production has not been deployed by this branch.
