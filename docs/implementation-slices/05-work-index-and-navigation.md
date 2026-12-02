> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 05: Work Index And Navigation

## Goal

Create the portfolio browsing experience: a clear work index, reliable navigation, mobile nav, and active paths into the two launch case studies.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

Visitors can browse from homepage to work index to case studies with a coherent navigation system across desktop and mobile.

## Includes

- `/work` route.
- Work index intro copy.
- Cards for launch case studies:
  - House of Travel.
  - Southern Cross.
- Optional lower-emphasis mention of deferred Be Intent or Other Design Work if useful.
- Header navigation states.
- Mobile navigation using shadcn `sheet` or an equivalent accessible pattern.
- Footer navigation.
- Basic breadcrumbs or contextual back links if useful.
- Work index metadata and social preview configuration.

## Excludes

- Full case study content.
- Search/filtering.
- Project-level URLs beyond the two launch case studies.
- Separate contact page.

## Acceptance Criteria

- Navigation works across homepage, work, about, and case study routes.
- Mobile nav is keyboard accessible.
- Work index makes the two featured case studies clearly scannable.
- The route structure matches the PRD:
  - `/work`
  - `/work/house-of-travel`
  - `/work/southern-cross`
- No dead links in primary navigation.
- Light and dark modes work on all touched routes.
- `pnpm ci` passes.

## Accessibility Requirements

- Header navigation has clear landmarks and link text.
- Mobile navigation opens, closes, and manages focus predictably.
- Escape closes drawer-style navigation if used.
- Current page state is visually clear and exposed accessibly where useful.
- Work cards are reachable and understandable by keyboard and screen reader users.
- Review navigation and work index against the shared accessibility checklist.

## Sharing Requirements

- `/work` has a unique title and description.
- `/work` has Open Graph and Twitter/X metadata.
- Work cards use stable, human-readable URLs.
- Navigation does not create duplicate or ambiguous canonical URLs.
- Review the route against the shared sharing and metadata checklist.

## Documentation Requirements

- Update docs if route structure or navigation labels change.
- Update the sharing checklist if canonical URL behavior changes.
- Update `AGENTS.md` if routing or navigation behavior is surprising.

## Review Focus

- Can a recruiter quickly find the strongest work?
- Does the work index avoid diluting the launch with lower-priority projects?
- Does the nav feel polished without being overbuilt?
