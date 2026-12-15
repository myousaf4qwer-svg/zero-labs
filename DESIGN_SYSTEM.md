# ZERO LABS — Institutional Brand & Design System V4

**Identity:** ZERO LABS / Independent Security Office  
**Founder:** M. Yousaf Zia  
**Positioning:** Independent cybersecurity education, responsible technical research and defensive engineering.

## Design objective

The V4 interface is a coherent institutional system for the public website, Academy, research library, service information and member learning surfaces. It should feel like a carefully maintained specialist institute: precise, calm, legible and accountable.

The interface avoids generic template styling, decorative science-fiction effects, simulated telemetry, glowing orbs, excessive glass effects and animation that competes with the content. Functional motion is limited to small focus, hover and navigation transitions. All content remains available without animation.

## Visual language

- Warm technical paper: `#F6F7F9`
- Secondary surface: `#E9EEF3`
- Institutional ink: `#142238`
- Primary navy: `#172A42`
- Technical blue: `#294766`
- Muted steel: `#566A80`
- Boundary and divider: `#D7DFE8`
- Signal accent: `#9FB4CA`
- Premium treatment: dark navy surface with steel-blue rules and high-contrast text

Dark appearance uses `#0F1824` page surfaces and `#162334` content surfaces, with pale text and subdued steel-blue boundaries.

## Typography and readability

Use the native system stack with Inter/Manrope as optional preferred families and a robust system fallback. Body copy should remain around 14–16 px with generous line height; smaller mono labels are reserved for metadata, route labels and section numbering. Headings use compact tracking and balanced wrapping, never condensed body text.

## Layout and navigation

- A consistent sticky masthead provides the primary routes, theme, language, search and enquiry action.
- Primary navigation includes Home, Academy, Research, Services, Security, About and Trust.
- The footer provides secondary routes for Labs, Tools, Security Checkup, certificate verification, policies and contact.
- Standard content uses a maximum reading width of approximately 1280 px with responsive side gutters.
- Homepage and About editorial sections use full-width bands with an aligned inner grid.
- Page heroes, section headings, grids, filters, forms and footer columns share a consistent vertical rhythm.

## Academy information architecture

The Academy remains divided into nine distinct academic departments. Each department is a separate entry point; courses are not combined into a single unstructured list. Category and level filters remain available within the catalogue. Standard learning and premium masterclasses are visually distinguishable, while course data, lesson access, quiz scoring, entitlements and progress remain governed by existing application and database rules.

## Interaction and accessibility

- The mobile navigation remains keyboard operable and retains the existing menu behavior.
- Active navigation and focus states remain visible.
- Controls have clear boundaries and readable labels.
- Dark appearance maintains contrast for cards, filters, lessons and forms.
- Arabic and Urdu remain right-to-left; Simplified Chinese and Japanese remain supported by the language selector.
- Reduced-motion preferences remove transitions; no content depends on animation.
- Semantic headings, landmarks, skip navigation and native form controls are retained.

## Content governance

Use only substantiated organizational claims. Do not imply accreditation, licensing, guaranteed service availability or certification beyond published evidence. Distinguish educational material from contracted services. Practical testing must remain subject to ownership, written authorization, agreed scope and responsible disclosure.

## Implementation note

The design system is implemented in `platform.css` and shared through `premium.js`. The service worker normalizes older static route shells to the current stylesheet version. Existing Supabase authentication, member records, protected lessons, course catalogue and payment-verification flow are not modified by visual changes.


## Shared visual and live-background update — 15 December 2026

A single final shared stylesheet layer now standardizes the masthead, page heroes, cards, controls, image frames and spacing across the shared renderer. The background uses slow CSS-only cloud gradients and a low-contrast moving network mesh; it is a visual treatment inspired by cloud infrastructure, not a Cloudflare service integration. Reduced-motion preferences disable the animation.

Photography must be a real, source-attributed photograph with a visible credit and a checked reuse licence. The added Academy image is a Wikimedia Commons photograph by Kiruthikapalani, licensed CC BY-SA 4.0. AI-generated imagery is not used.
