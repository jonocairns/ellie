> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 04: Homepage Vertical Slice

## Goal

Build the first meaningful public-facing page: the homepage with positioning, featured work, selected testimonials, and contact path.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

The homepage feels like the actual portfolio direction. It should be reviewable for tone, hierarchy, visual language, responsive behavior, and theme quality.

## Includes

- Hero section with current headline preserved.
- Draft positioning sub-copy based on the PRD.
- Primary CTA to work.
- Secondary CTA to download CV.
- Featured work cards for:
  - House of Travel.
  - Southern Cross.
- Selected testimonials section with 3-4 curated testimonials.
- Contact strip with visible email and LinkedIn.
- Responsive layout.
- Light and dark theme treatment.
- Initial image/artifact treatment for featured work cards.
- Homepage title, description, canonical URL, and social preview metadata.

## Excludes

- Final case study prose.
- Final About page.
- Full testimonial archive.
- Be Intent and Other Design Work launch pages.

## Acceptance Criteria

- Homepage answers who Ellie is and what kind of work she does within the first screen or two.
- Visitor can reach a case study in 1-2 clicks.
- Contact path is visible without relying on icons.
- Hero CTA and CV CTA are present.
- Featured work cards link to the correct routes.
- The page works on mobile and desktop.
- Light and dark themes both look intentional.
- `pnpm ci` passes.

## Accessibility Requirements

- Homepage has one clear `h1`.
- CTA links have clear text and accessible names.
- Featured work cards are keyboard accessible without invalid nested links.
- Testimonial content is readable as text, not embedded only in images.
- Contact links are visible as text and work for keyboard users.
- Images have meaningful alt text or are explicitly decorative.
- Review the page against the shared accessibility checklist.

## Sharing Requirements

- Homepage has a deliberate share title and description.
- Homepage Open Graph and Twitter/X metadata are present.
- Homepage preview image is defined, even if initially simple.
- Shared preview communicates Ellie as a product/UI/UX designer.
- Review the route against the shared sharing and metadata checklist.

## Documentation Requirements

- Record final homepage positioning copy if it becomes accepted source content.
- Update the PRD if homepage structure changes materially.
- Update `AGENTS.md` if content, asset, or layout assumptions are surprising.

## Content Notes

Preserve the current headline:

> Ideas shaped by curiosity & empathy lead to truly meaningful design experiences.

The existing italic body copy can be used as source material, but the PRD calls for tighter 1-2 sentence positioning sub-copy.

## Review Focus

- Does the homepage feel specific to Ellie?
- Does it avoid looking like a generic shadcn landing page?
- Is the technical polish visible without overwhelming the work?
