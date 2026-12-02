> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 07: Southern Cross Case Study

## Goal

Ship the second featured case study: Southern Cross Health Insurance as a story about simplifying complex insurance journeys for members.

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

`/work/southern-cross` is a complete case study page with measurable outcomes, real artifacts, and a polished responsive layout.

## Includes

- Case study hero.
- Context around the Digitising Core Insurance value stream.
- Lead section for Procedure Checker.
- Manage My Cover section.
- Click to Contact / Click to Action section.
- Supporting design-ops note for File Storage Restructure.
- Outcome cards for:
  - 4,000+ Procedure Checker searches in 24 hours.
  - Decreased churn.
  - Decreased call volumes.
  - Improved speed-to-answer or call completion.
- Artifact/image frames.
- CMS-backed content where practical.
- SEO metadata.
- Case-study-specific Open Graph and Twitter/X metadata.
- Case-study-specific social preview image.
- Related navigation to House of Travel and work index.

## Source Assets

Likely source files from `_build/source-assets/`:

- `qoSzpxGnRk2mDxCZ4bp1bSGrNw.png`
- `IljeiGuO9J7fLjQVm1MzoD2dk0.png`
- `HLSRIDZfAb2nYMFo5b0VFL6j4Ec.png`
- `0YrcCLywcP1Gns9L34EsPpPwA2Q.png`
- `Z6L2TF1qjGuyRKfEHafPtODG4.png`

Only production-selected assets should be copied into `public/assets/southern-cross/`.

## Excludes

- Additional SCHI project-level pages.
- Full testimonial attribution by employer.
- New assets beyond the extracted source material.

## Acceptance Criteria

- Page frames SCHI around simplifying complex insurance decisions.
- Procedure Checker outcome is prominent.
- Manage My Cover and Click to Contact are clearly differentiated.
- File Storage Restructure is treated as supporting design-ops evidence, not the lead story.
- Images have meaningful alt text.
- SEO title and description are set.
- Case study links are reachable from homepage and work index.
- Light and dark modes both support the artifact presentation.
- `pnpm ci` passes.

## Accessibility Requirements

- Case study has one clear `h1` and a logical heading outline.
- Measurable outcomes are rendered as text, not visual-only badges.
- Dense insurance/product screenshots include useful alt text and/or captions.
- Artifact presentation remains usable at mobile widths and 200% zoom.
- Related navigation links are clearly labelled and keyboard accessible.
- Review the page against the shared accessibility checklist.

## Sharing Requirements

- `/work/southern-cross` has a unique share title and description.
- Social preview communicates complex insurance UX and measurable outcomes.
- Open Graph image is specific to Southern Cross, not a generic site image.
- Canonical URL is stable and human-readable.
- Review the route against the shared sharing and metadata checklist.

## Documentation Requirements

- Record any renamed production assets and their source files.
- Update the PRD if case study narrative or launch scope changes materially.
- Update `AGENTS.md` if source asset mapping or content migration is surprising.

## Review Focus

- Does this clearly communicate impact and complexity?
- Does the page avoid becoming a list of unrelated projects?
- Are legal, insurance, and content-heavy constraints presented as design strengths?
