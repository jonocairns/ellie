> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 10: Be Intent And Other Design Work

## Goal

Add the two remaining case studies that were deferred from launch — Be Intent
as a full case study mirroring the House of Travel and Southern Cross
treatments, and Other Design Work as a standalone supporting page that frames
Ellie's pre-UX graphic, brand, and motion work.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md` (especially §9, §12, §17)
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/06-house-of-travel-case-study.md`
- `docs/implementation-slices/07-southern-cross-case-study.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`
- `_build/source-assets/MANIFEST.md`

## Visible Outcome

- `/work/be-intent` is a complete case study page with real content,
  artifacts, and outcomes, matching the visual and structural shape of
  `/work/house-of-travel` and `/work/southern-cross`.
- `/work/other-design-work` is a standalone supporting page presenting four
  pre-UX projects (motion graphics, M.E. Quest, UP Education rebrand,
  Campbell Institute prospectus) framed as career-origin context, not as
  product design work.
- `/work` index lists all four case studies in a single coherent layout.

## Includes

### Be Intent case study (`/work/be-intent`)

- Bespoke renderer alongside the existing House of Travel and Southern Cross
  renderers in `app/work/[slug]/page.tsx` (extract a shared layout if
  duplication crosses three implementations).
- Case study hero with title, summary, and meta aside (Company, Role,
  Period).
- Context section framing Be Intent as a health and wellbeing product
  spanning mobile app and web.
- Three themed sections with artifacts:
  - Theme 1 — Choose My Day redesign (cornerstone mood/intention feature;
    high-engagement morning/evening reflection ritual).
  - Theme 2 — To Do Lists (sub-2-minute habit loop, three priorities,
    user-chosen notification timing, "later" tab).
  - Theme 3 — Web navigation redesign (UX course project applying
    structured methodology to a real product to improve engagement).
- A short supporting section covering Other Be Intent features
  (notifications, My Intents feed preferences, end-of-day rating loop) —
  one paragraph plus one combined artifact.
- Outcome section.
- Related navigation linking to Southern Cross (previous) and Other Design
  Work (next).

### Other Design Work page (`/work/other-design-work`)

- Standalone route with its own renderer in `app/work/[slug]/page.tsx`.
- Framing: "Before I was a UX designer" — clearly positioned as
  career-origin material, not as product design work.
- Four project sections, each with a short narrative paragraph and an
  artifact:
  - Animation and motion graphics (Be Intent onboarding, quests, in-app
    UI animation).
  - M.E. Quest design (eight-part seminar series for at-risk students aged
    13–16; Skylight × Be Intent collaboration).
  - ACG Education → UP Education rebrand (team of three building the full
    brand and guidelines from an agency starting point).
  - Print layout and infographic design (Campbell Institute prospectus —
    conveying information clearly to overseas English-course students).
- Lighter page weight than the featured case studies: no "What this work
  changed" proof strip, no themed eyebrows, no four-step outcome card.
- Related navigation linking back to `/work` and to Be Intent (previous).

### Work index updates (`/work`)

- Add Be Intent and Other Design Work to the index after House of Travel
  and Southern Cross.
- Remove the trailing paragraph that currently hedges *"Be Intent and
  earlier graphic and motion work are documented but held back from the
  launch index."*
- Consider whether Be Intent should be `featured: true` (recommended — it
  is now a full case study) and how Other Design Work should appear
  (recommended: visually de-emphasised, possibly as a separate "Earlier
  work" group beneath the featured list, since it is not a product design
  case study).

### CMS content

- New Keystatic entries:
  - `content/case-studies/be-intent.mdoc`
  - `content/case-studies/other-design-work.mdoc`
- Use the existing `caseStudies` collection schema. If the schema needs an
  extra field to support the lighter Other Design Work treatment (e.g. a
  `kind` or `weight` flag), update the schema, the reader types, and the
  Keystatic config in the same slice and note the change in
  `AGENTS.md`.

### Metadata and sharing

- SEO title and description for both routes.
- Open Graph and Twitter/X metadata for both routes.
- Route-specific Open Graph preview images:
  - `public/og/be-intent.png`
  - `public/og/other-design-work.png`

## Source Assets

From `_build/source-assets/MANIFEST.md`. Copy only the best-fit production
version of each into `public/assets/be-intent/` and
`public/assets/other-design-work/`.

### Be Intent

| Source file | Likely production name | Use |
|---|---|---|
| `jfyvfs6B6g0QVmHC4mfkQVGup7U.png` | `choose-my-day-app.png` | Choose My Day app mood wheel + redesigned card variant |
| `c0DiVMYu0Imt4UhFXexomakaRkQ.png` | `choose-my-day-web.png` | Choose My Day web wireframe → high-fidelity (before/after) |
| `IPXzcyH2LS7f0qDjWOiDlr2E18A.png` | `choose-my-day-final.png` | Choose My Day web final laptop mockup — strong hero candidate |
| `wAT3USi5gxIHdbbsyuhOSRzsvM.webp` | `to-do-lists.webp` | To Do List priorities + later tab across desktop and mobile |
| `zCqUhEurETYDfSFlipU6KoDPPI.png` | `web-nav-redesign.png` | Web navigation redesign before/after |
| `rb9i8Hrm1rlzSZAgiQul04GSiXY.webp` *or* `eciNribLrMkW6ol40ZJ5thP4vPI.webp` | `other-features.webp` | Notifications, My Intents, Rate My Day mobile screens (pick the higher-quality render) |
| `XxVvQ16TjY78X521J4OwlNlmcdQ.png` | reuse existing homepage asset | Cover/preview — already extracted for the homepage card |

### Other Design Work

| Source file | Likely production name | Use |
|---|---|---|
| `DV2Xj0WpCukInZdzVCPVeU1fsE.gif` | `motion-reel.gif` | Motion graphics / character animation reel |
| `XpzwFLHOTFyiNTzgPGvZucMPzqI.webp` | `me-quest-collage.webp` | M.E. Quest brand collage (already shared with homepage) |
| `XbRoWNRXocxNfpsseFa7yLQO8.webp` | `up-education-rebrand.webp` | UP Education rebrand materials |
| `6w1NAIKnqgERKwMGIhhO9Vln1I.webp` | `campbell-institute-prospectus.webp` | Campbell Institute Prospectus 2019 print spread |
| `vAGSSlP6NsPxtCP8C2iu32L9iJA.png` | `be-intent-brand-hero.png` | Optional atmospheric brand image (use only if it supports the page) |

Record any renamed production assets in a sibling
`10-be-intent-and-other-work-assets.md` mapping file alongside the existing
`06-house-of-travel-assets.md` and `07-southern-cross-assets.md`.

## Excludes

- Launch hardening tasks already scoped in slice 09.
- Restructuring the homepage to feature four case studies (the homepage
  intentionally stays narrow — two featured case study cards plus the work
  index for the rest).
- Adding additional Be Intent or motion content that is not already
  documented in the PRD or extracted in `_build/source-assets/`.
- Adding a separate `/about` section for early-career graphic work (the
  PRD's three options for Other Design Work are resolved here in favour of
  a standalone `/work/other-design-work` page).

## Acceptance Criteria

- `/work/be-intent` tells one coherent product design story (three themed
  proof points plus a short supporting section).
- `/work/other-design-work` reads clearly as career-origin context, not as
  product design work.
- `/work` index includes both new entries with appropriate visual weight.
- Both new routes have meaningful SEO and OG metadata and route-specific
  social previews.
- Artifacts are large enough to inspect on desktop and usable on mobile.
- All artifact images have meaningful alt text or descriptive captions.
- Light and dark modes both support every artifact and frame.
- The hedging copy at the bottom of `/work` is removed.
- Existing House of Travel "Next case study" navigation is updated to
  point at the new Be Intent entry if related-work navigation is sequenced
  in case study order.
- `pnpm ci` passes.

## Accessibility Requirements

- Each new page has one clear `h1` and a logical heading outline.
- Dense artifacts include surrounding explanation so critical meaning is
  not image-only.
- Motion / GIF assets do not autoplay distractingly; if used, respect
  `prefers-reduced-motion` (a static poster image or a pause control).
- Outcome and metadata cards are readable as text.
- Back / next / work-index links are clearly labelled and keyboard
  accessible.
- Review the pages against the shared accessibility checklist.

## Sharing Requirements

- `/work/be-intent` and `/work/other-design-work` each have a unique share
  title and description.
- Social previews are specific to each page, not a generic site image.
- Canonical URLs are stable and human-readable.
- Review both routes against the shared sharing and metadata checklist.

## Documentation Requirements

- Add `10-be-intent-and-other-work-assets.md` mapping renamed production
  assets to their source files.
- Update `docs/implementation-slices/README.md` to include slice 10 in the
  slice order.
- Update §10 (Recommended Launch IA) and §18 (Working Decisions) of the
  PRD to reflect that Be Intent and Other Design Work are now part of the
  launch scope rather than deferred to v2.
- Update §17 risks table to remove or close the Be Intent launch-defer
  row.
- Update `AGENTS.md` only if a schema or pattern change is surprising
  (e.g. introducing a `kind` field on case studies, or a shared case
  study layout extraction).

## Review Focus

- Does Be Intent read as a credible product design case study and not as
  filler beneath HOT and SCHI?
- Does Other Design Work add personality and range without diluting the
  product designer positioning?
- Is the work index still scannable now that it carries four entries?
- Does the motion content (Other Design Work reel) feel restrained — in
  keeping with the PRD's *"confident, restrained motion"* principle —
  rather than flashy?

## Locked Decisions

- **No "What this work changed" proof strip on Be Intent.** Reserve that
  pattern for HOT and SCHI, where the metrics are concrete. Be Intent
  uses the hero, context, themes, and outcome only.
- **Extract a shared case study layout component during this slice.**
  Once three case studies use the same shell (hero + context + themes +
  outcome + related nav), keeping them as parallel renderers becomes
  duplication, not clarity. Extract a shared `CaseStudyShell` or similar
  and have HOT, SCHI, and Be Intent all consume it. Other Design Work is
  light enough that it can stay as its own renderer.
- **Laura's testimonial follow-up is out of scope.** Not blocking; do
  not chase during this slice.
