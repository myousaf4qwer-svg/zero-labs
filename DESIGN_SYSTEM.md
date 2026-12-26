# ZERO LABS — Institutional Design System V6

**Project identity:** ZERO LABS / Independent Security Office  
**Founder:** M. Yousaf Zia  
**Positioning:** Independent cybersecurity education, responsible technical research and defensive engineering.  
**Core line:** THINK IN SYSTEMS. DEFEND WITH INTENTION.  
**Institutional model:** Academy / Research / Security.

## Design objective

ZERO LABS is presented as a specialist technical institution: precise, calm, evidence-led and credible. The shared visual system applies to the public website, Academy, course pages, research library, services, utilities and authenticated member surfaces.

The default presentation is a deep-navy institutional interface with steel-blue accents, high-contrast typography, fine structural rules and restrained ambient motion. A light appearance remains available through the existing theme control. The system prioritizes readable content and clear task flows over decoration.

## Visual language

### Default dark appearance

- Page canvas: `#081321`
- Alternate canvas: `#0D1C2D`
- Content surface: `#122237`
- Deep footer: `#050D17`
- Primary text: `#EEF4FB`
- Supporting text: `#A7B8CC`
- Institutional blue: `#8DBDEB`
- Signature highlight: `#D8ED65` (reserved for concise emphasis and key states, not long-form text)
- Dividers: translucent steel-blue
- Focus state: visible, high-contrast blue outline

The light appearance retains the established warm paper, navy and steel palette. Theme selection is preserved where a visitor has already made an explicit choice.

## Typography and readability

Use the native system stack with Inter/Manrope as preferred optional families and robust system fallbacks. Body copy should remain legible at approximately 14–16 px with generous line height. Monospaced typography is reserved for metadata, section numbers, route labels and technical annotations. Headings use balanced wrapping and controlled tracking, not condensed body text.

## Layout and navigation

- A consistent sticky masthead provides the primary routes, theme, language, search, account and enquiry actions.
- Primary navigation includes Home, Academy, Research, Services, Security, About and Trust.
- The footer provides secondary routes for Labs, Tools, Security Checkup, certificate verification, policies and contact.
- Standard content uses a maximum reading width of approximately 1280 px with responsive side gutters.
- Homepage editorial sections use full-width bands with aligned inner grids.
- Page heroes, section headings, cards, filters, forms and footer columns share a consistent vertical rhythm.
- Mobile navigation remains keyboard operable and retains the established menu behavior.

## Homepage direction

The homepage retains its current information architecture and substantive content, but uses a deeper institutional canvas, blue-accented editorial headings, structured programme cards and more deliberate section contrast. Existing licensed, credited photographs remain in use; no AI-generated imagery is introduced. Image credits and reuse licence references must remain visible.

Ambient movement is limited to low-contrast CSS atmosphere and fine-pointer light response. Motion is not a source of information or a required interaction. Reduced-motion preferences disable non-essential animation, and small-screen layouts reduce visual effects.

## Academy information architecture

The Academy remains divided into nine established academic departments and its current subject taxonomy. Course pages, lesson records, quizzes, progress, premium entitlements and manual payment-verification flows remain governed by the existing application and database rules. The redesign does not replace course content, expose lesson answers in the public bundle, change user records or alter Supabase policies.

## Interaction, accessibility and privacy

- Maintain visible keyboard focus and semantic page landmarks.
- Use high-contrast text and control boundaries.
- Keep forms, filters, dialogs and navigation keyboard accessible.
- Preserve Arabic and Urdu right-to-left behavior and Simplified Chinese/Japanese language support.
- Respect reduced-motion preferences.
- Keep cookie consent choices and the existing privacy-first analytics behavior intact.
- Do not expose administrator functions or visitor records to unauthenticated visitors.

## Content governance

Use only substantiated organizational claims. Do not imply accreditation, licensing, guaranteed service availability or certification beyond published evidence. Distinguish educational material from separately agreed services. Practical testing must remain subject to ownership, written authorization, agreed scope and responsible disclosure.

## Implementation

The shared system is implemented in `platform.css` and rendered through `premium.js`. The application normalizes legacy page shells to the current stylesheet asset key; the service worker refreshes that shared asset and advances its cache version when visual changes are released.

Existing Supabase authentication, member records, protected lessons, course catalogue, assessment grading, entitlements and payment-verification workflow are preserved by this visual release.

## V3.0 redesign release

- Dark institutional appearance is the default for visitors without a saved theme choice.
- Shared headers, navigation, hero areas, editorial sections, cards, forms, search, account and cookie surfaces use a unified navy/steel visual language.
- Homepage atmosphere is deliberately subtle and CSS-driven.
- Existing real, credited photography and licensing notices are retained.
- Service-worker cache and shared stylesheet version are advanced together.
- Quality-check expectations are updated to match the new stylesheet/cache version.


## V4 brand architecture and homepage

The homepage leads with the established ZERO LABS line: **Think in Systems. Defend with Intention.** It introduces three connected pillars before the specialist discipline and Academy catalogue detail:

1. **Academy** — structured cybersecurity, software, cloud, AI and digital-systems learning.
2. **Research Desk** — source-led technical notes with visible scope and limitations.
3. **Security** — defensive guidance and practical resources grounded in authorization, privacy and remediation.

The three-pillar model is an information architecture for the initiative, not a claim that ZERO LABS is a licensed or accredited institution. The nine academic departments remain within the Academy. Existing course routes, protected lesson data, account authentication, learner progress, assessment grading, premium entitlements and founder controls remain unchanged.

The signature lime is used sparingly as a brand highlight. Navy, off-white, white and muted steel remain the primary surfaces and text system. The original ZERO LABS mark and wordmark are retained.


## V5 implementation layer — December 2026

V5 adds a consistent presentation layer without replacing the current page modules or rewriting the product architecture. The shared stylesheet now aligns the masthead, drop-down navigation, page heroes, section headings, catalogue cards, course filters, forms, learner workspace, research/resources pages, footer and responsive spacing.

The default dark presentation uses deep navy `#081321`, institutional navy `#172B49`, steel-blue separators and the signature lime `#D8ED65` as a limited accent. The existing warm light appearance remains available. Cards and controls use a clearer surface hierarchy, visible keyboard focus and restrained borders rather than glow-heavy effects.

The V5 pricing register uses the existing catalogue values. It exposes all 127 course-specific premium fees with search, price-band filtering and sorting. It does not claim that displayed USD values are converted live or that requesting enrolment completes payment.

The PWA icon and social preview use a consistent geometric ZERO LABS mark and the current brand line. The installable app theme is aligned with the deep-navy shell.

The V5 asset versions are `platform.css?v=58` and service-worker cache `zero-labs-shell-v69`. Existing authentication, protected learning, database-backed progress, administrator controls, consent, privacy and localization behavior remain separate from this presentation layer.
