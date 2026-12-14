# ZERO LABS — Institutional Brand & Design System

**Identity:** ZERO LABS / Independent Security Office  
**Founder:** M. Yousaf Zia  
**Positioning:** Independent cybersecurity education, responsible security research and defensive technology resources.

## Art direction

The V3 editorial presentation combines Swiss editorial structure, institutional technology branding and restrained geometric security motifs. Layout relies on strong type hierarchy, a consistent grid, carefully controlled whitespace, precise dividers and minimal accent color. It avoids gaming motifs, excessive glow, glassmorphism and decorative clutter.

## Brand palette

| Token | Value | Usage |
|---|---|---|
| Deep Navy | `#101B2A` | Primary dark identity |
| Midnight Blue | `#142238` | Editorial dark surfaces |
| Institutional Blue | `#203653` | Primary action and emphasis |
| Warm Ivory | `#F4F3EE` | Light page background |
| Pure White | `#FFFFFF` | Light content surfaces |
| Lime Accent | `#D8ED65` | Small signal accents and focus details |
| Muted Grey | `#718096` | Secondary copy |
| Border | `#DCE1E6` | Dividers and boundaries |

Dark mode uses `#101722` page backgrounds, `#172333` surfaces, `#F4F3EE` primary text, `#A8B4C3` secondary text and the restrained lime accent.

## Typography

The editorial interface uses an Inter-first stack with Manrope as the display/fallback choice. Large headings are set with compact tracking and restrained weights; body copy uses comfortable line-height and controlled line length. No new external font dependency was introduced.

## Layout and components

- Shared editorial container: maximum width 1240px, with responsive side gutters.
- Page sections use consistent vertical rhythm and thin borders instead of repeated rounded cards.
- Primary, secondary and lime actions use square-cornered, high-contrast button treatments.
- Divisions, values and approach steps use numbered editorial layouts.
- Founder profiles use a two-column layout with the abstract identity panel first; mobile stacks the graphic above the profile.
- The home hero and About page use a secondary geometric zero motif as a decorative/brand-supporting mark.

## Logo governance

The existing recognizable ZERO LABS Z-mark, wordmark and favicon were inspected and retained unchanged. The geometric zero motif in the hero and editorial founder panel is a secondary visual device, not a replacement official logo. The repository did not contain an approved founder portrait; the founder panel therefore uses an abstract monogram/technical composition and does not depict a person. Replace it only with a portrait supplied or explicitly approved by the founder.

## Theme behavior

The current persistent system-aware theme switch is preserved. The editorial components consume shared light and dark tokens, and all new sections use the existing theme state rather than creating a second theme mechanism.

## Accessibility and motion

New sections use semantic headings, descriptive labels, real links and visible keyboard focus. Decorative SVG elements are hidden from assistive technology. Hover transitions are brief and `prefers-reduced-motion: reduce` disables them.

## Preserved application architecture

HTML, CSS and vanilla JavaScript remain in place. The current page renderer, global shell, service worker, Academy course cards, member progress, account dialog, Supabase client and existing route behavior remain in the shared application script. No backend schema, access policy, authentication setting or payment setting is changed.


## Reusable wordmark lockups

The existing recognized blue Z-mark remains in the shared navigation and favicon. Two standalone, scalable SVG wordmark lockups are supplied for documents, research covers, presentations and future brand materials:

- [Light-surface lockup](brand/zero-labs-lockup-light.svg): vivid-blue Z mark, deep-navy wordmark and muted-grey descriptor.
- [Dark-surface lockup](brand/zero-labs-lockup-dark.svg): the same vivid-blue Z mark with warm-white wordmark and muted light-grey descriptor.

These files are presentation variants of the retained ZERO LABS identity, not a replacement logo design. The abstract YZ graphic in the founder section remains a clearly labelled identity motif, not a portrait.


## Premium Academy collection

The specialist masterclass catalogue uses a deliberate dark-surface identity rather than relying on a small gold badge or low-contrast decorative effects. The outer collection uses deep navy, a restrained signal-lime rule and a quiet technical grid. Programme cards use a slightly raised midnight-blue surface, a clear expert-series index, large course titles, comfortable body copy, distinct subject labels and a dedicated price/access row.

Readable defaults are intentional: course descriptions use a 15.5px body size with generous line height; course titles scale from approximately 21px to 25px; prices are prominent; secondary labels remain legible against the dark surface. Primary copy uses warm ivory, supporting copy uses pale blue-grey, and lime is reserved for the expert-series marker, key metadata and progress accent.

The collection introduction reports the premium programme count from the course catalogue, the eight-lesson structure and the ten-question graded assessment. Its adjacent access panel explains the existing standard-member enrolment and manual-verification process alongside the administrator entitlement. It does not imply card checkout, accreditation or guaranteed outcomes.

The premium design is also applied to the premium masterclass featured on the homepage. Course URLs, member entitlements, search/filter controls, progress tracking and existing authentication/payment configuration remain application behavior and are not changed by this visual system. Desktop uses three columns, tablet uses two and narrow screens use one; keyboard focus and reduced-motion preferences remain supported.


The specialist collection's decorative orbital geometry is constrained to its parent surfaces. The geometry must never enlarge the premium panel's internal scroll area or obscure text at mobile widths.
