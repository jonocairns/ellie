> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 09: Launch Hardening

## Goal

Prepare the site for production launch by tightening quality, metadata, accessibility, performance, analytics, and deployment configuration.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

The site is ready for a final launch review on Vercel preview and can be pointed at `earle.co.nz` once approved.

## Includes

- Production build verification.
- CI verification.
- Functional test verification.
- Local Playwright smoke test verification.
- Local Knip verification.
- Metadata pass for all routes.
- Open Graph image strategy.
- Sharing preview verification.
- Favicon/app icon pass.
- Sitemap and robots configuration.
- 404 page.
- Accessibility pass.
- Shared accessibility checklist review for all launch routes.
- Shared sharing and metadata checklist review for all public launch routes.
- Responsive QA.
- Dark mode QA.
- Vercel Analytics verification.
- Link check.
- Image optimization pass.
- Final content typo pass.
- Domain launch checklist.

## Excludes

- Major redesign.
- New case studies.
- New CMS capabilities unless they are launch blockers.
- Be Intent and Other Design Work v2 content.

## Acceptance Criteria

- `pnpm ci` passes.
- Vitest functional tests pass.
- Playwright smoke tests pass locally.
- Knip passes locally or has intentional, documented ignores.
- Vercel preview deploy is healthy.
- All launch routes have titles and descriptions.
- All public launch routes have Open Graph and Twitter/X metadata.
- All public launch routes have canonical URLs.
- Social preview images exist for launch routes or use an intentional fallback.
- No primary navigation dead links.
- CV link works.
- Contact links work.
- Images have alt text.
- Site is usable with keyboard navigation.
- Light and dark modes pass visual QA.
- Analytics loads in production/preview as expected.
- Sitemap and robots are present.
- 404 page exists.
- No obvious mobile layout breaks.

## Accessibility Requirements

- Complete the shared accessibility checklist across all launch routes.
- Keyboard-test homepage, work index, both case studies, About, and navigation.
- Verify focus states in light and dark modes.
- Verify text contrast in light and dark modes.
- Verify images have alt text or are intentionally decorative.
- Verify reduced-motion behavior.
- Add Playwright + axe checks if time allows.

## Sharing Requirements

- Complete the shared sharing and metadata checklist across all public launch routes.
- Verify homepage, work index, both case studies, and About page previews.
- Confirm canonical URLs use `https://earle.co.nz`.
- Confirm social preview images resolve from production.
- No legacy Framer redirects are required for launch unless this decision changes.
- Confirm `/keystatic` is not treated as a public marketing/share route.

## Optional Additions

- Lighthouse CI.
- Automated link checker in CI.
- Automated metadata assertions in smoke tests.
- Basic accessibility automation.

## Documentation Requirements

- Update launch notes or README with final deployment and verification commands.
- Record any intentional QA exceptions or deferred launch issues.
- Update `AGENTS.md` if deployment, Vercel, analytics, or CI behavior is surprising.

## Launch Routes

- `/`
- `/work`
- `/work/house-of-travel`
- `/work/southern-cross`
- `/about`
- `/keystatic`

## Review Focus

- Is the site credible enough to share with recruiters?
- Does it feel premium and specific rather than template-driven?
- Is the implementation stable enough for Ellie to maintain content through Keystatic?
