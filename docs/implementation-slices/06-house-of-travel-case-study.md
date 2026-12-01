> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 06: House Of Travel Case Study

## Goal

Ship the first complete featured case study: House of Travel as a cohesive story covering design practice, design systems, and shipped product work.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`
- `_build/source-assets/MANIFEST.md` if the local source asset archive is available.

## Visible Outcome

`/work/house-of-travel` is a full case study page with real content, real artifacts, outcomes, and responsive visual presentation.

## Includes

- Case study hero.
- Context section.
- Theme 1: establishing design practice.
- Theme 2: design systems.
- Theme 3: Tripbuilder Checkout API.
- Outcome section.
- Artifact/image frames for:
  - UX decision flowchart.
  - HOT design system preview.
  - Tripbuilder checkout flow.
- CMS-backed content where practical.
- SEO metadata.
- Case-study-specific Open Graph and Twitter/X metadata.
- Case-study-specific social preview image.
- Related navigation to Southern Cross and work index.

## Source Assets

Likely source files from `_build/source-assets/`:

- `TYDfZqorPsmoGYw4Egdbe3Mu1k.png`
- `QOkqLe9HedXt8FiAbPZIEsmn2A.png`
- `jFLDy0e0JTayBiE4NDpYbijKchA.png`
- `hRnAi5G20IoCr2u0g31TNC2LPcw.png`
- `koYsVouP1kDe1AMw4Aom9oupNc.png`
- `93VYfBWkacdyhMJv5GXDiPX9qc.png`
- `o1IkFTw6C2IirDbYx3WpO7iW6lk.png`
- `9wnGbC9nSMXYJoJtdmSNLR714.png`

Only the best-fit production versions should be copied into `public/assets/house-of-travel/`.

## Excludes

- Southern Cross case study.
- Be Intent v2 case study pages.
- Final CV handling unless already completed.

## Acceptance Criteria

- Page tells one coherent House of Travel story rather than three disconnected panels.
- Artifacts are large enough to inspect on desktop and usable on mobile.
- Images have meaningful alt text.
- "Nezasa's" encoding is correct if included.
- SEO title and description are set.
- Case study links are reachable from homepage and work index.
- Light and dark modes both support the artifact presentation.
- `pnpm ci` passes.

## Accessibility Requirements

- Case study has one clear `h1` and a logical heading outline.
- Dense artifacts include surrounding explanation so critical meaning is not image-only.
- Artifact images have meaningful alt text or adjacent descriptive captions.
- Outcome and metadata cards are readable as text.
- Back/next/work-index links are clearly labelled and keyboard accessible.
- Review the page against the shared accessibility checklist.

## Sharing Requirements

- `/work/house-of-travel` has a unique share title and description.
- Social preview communicates design systems, UX foundations, and Tripbuilder product work.
- Open Graph image is specific to House of Travel, not a generic site image.
- Canonical URL is stable and human-readable.
- Review the route against the shared sharing and metadata checklist.

## Documentation Requirements

- Record any renamed production assets and their source files.
- Update the PRD if case study narrative or launch scope changes materially.
- Update `AGENTS.md` if source asset mapping or content migration is surprising.

## Review Focus

- Does this communicate seniority and systems thinking?
- Does it show both UX/product thinking and UI/design-system craft?
- Is the page strong enough to send directly to a hiring manager?
