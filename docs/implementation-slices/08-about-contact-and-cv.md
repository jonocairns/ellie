> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 08: About, Contact, And CV

## Goal

Complete the credibility and conversion layer: About page, visible contact details, and domain-hosted CV.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

Visitors can understand who Ellie is, download her CV from the domain, and contact her from multiple obvious locations.

## Includes

- `/about` page with bio and working style.
- Contact details visible as text.
- LinkedIn link.
- Email link.
- CV PDF added to `public/`.
- "Download CV" links updated to domain-hosted PDF.
- Footer contact treatment.
- CMS-backed settings for contact and CV path.
- SEO metadata for About page.
- About page social preview metadata.

## Excludes

- Dedicated `/contact` page unless needed.
- Contact form.
- Scheduling integration.
- Email capture.
- Public phone number unless explicitly added later.

## Acceptance Criteria

- About page answers the recruiter question: "Who is Ellie?"
- CV downloads from the site domain, not Google Drive.
- Contact details are visible on homepage and About page.
- Contact links are accessible and not icon-only.
- Footer provides a clear contact path.
- Light and dark modes are polished.
- `pnpm ci` passes.

## Accessibility Requirements

- Contact details are visible as text and not icon-only.
- Email, LinkedIn, and CV links have clear accessible names.
- CV link communicates that it downloads or opens a PDF.
- About page has one clear `h1` and a logical heading outline.
- Footer contact links are keyboard accessible.
- Review the page and contact surfaces against the shared accessibility checklist.

## Sharing Requirements

- `/about` has a unique title and description.
- About page Open Graph and Twitter/X metadata are present.
- About page preview supports recruiter/hiring-manager sharing.
- CV URL is stable and hosted on the domain.
- Review the route against the shared sharing and metadata checklist.

## Documentation Requirements

- Record accepted About copy if it becomes source content.
- Update docs if contact policy changes, especially if phone number is added.
- Update `AGENTS.md` if CV handling or contact-link behavior is surprising.

## Content Notes

The PRD identifies About content as a gap. Draft the first version from existing PRD positioning, then review and refine it separately.

## Review Focus

- Does the About page strengthen the case studies rather than repeat them?
- Is the contact path obvious without feeling salesy?
- Does the CV CTA remain prominent but not overpower the work?
