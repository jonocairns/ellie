> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 01: Foundation And Preview Shell

## Goal

Create the Next.js project at the repository root and get a visible, deployable shell online as quickly as possible.

This slice is about proving the technical foundation without disappearing into setup.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

A Vercel preview or local build shows a basic portfolio shell with:

- Header with Ellie Earle wordmark placeholder.
- Navigation links for Work and About.
- Homepage placeholder hero.
- Footer with placeholder contact links.
- Working light/dark theme toggle if included in this slice, or a clearly reserved placement for it.

## Includes

- Keep planning docs in `docs/` and move extracted source assets into `_build/source-assets/` if this is done before scaffolding.
- Add root `AGENTS.md` with project-agent guidance.
- Add Nix flake for the underlying toolchain.
- Add Node.js, pnpm, and GitHub CLI through the Nix dev shell.
- Scaffold Next.js App Router at repo root.
- Configure pnpm.
- Configure TypeScript.
- Configure Tailwind CSS.
- Configure basic app metadata.
- Establish the initial metadata helper or convention for page titles, descriptions, canonicals, and social previews.
- Add Vercel Analytics package and root layout placeholder integration.
- Add Biome.
- Add Vitest and React Testing Library for functional/component tests.
- Add Playwright as a local script for basic browser UI smoke tests.
- Add Knip as a local script for unused dependency/file/export checks.
- Add GitHub Actions CI.
- Add initial README updates for local development.

## Excludes

- Final visual design.
- Keystatic schema.
- Real case study content.
- Production asset migration.
- Final typography and brand direction.
- Comprehensive test coverage.

## Key Routes

- `/`
- `/work`
- `/about`

The routes can be placeholders, but they should render successfully.

## Acceptance Criteria

- `pnpm install` works from repo root.
- `nix develop` provides Node.js, pnpm, and GitHub CLI.
- `pnpm dev` starts the site.
- `pnpm build` passes.
- A minimal Vitest test passes.
- A minimal Playwright smoke test is available locally.
- Knip is configured and runnable.
- `pnpm ci` passes locally.
- GitHub Actions workflow exists.
- The app renders visible pages for homepage, work, and about.
- Vercel can deploy from repo root without custom project-directory configuration.

## Accessibility Requirements

- Establish semantic page landmarks in the root shell.
- Add a sensible document language.
- Ensure placeholder navigation uses real links.
- Avoid introducing inaccessible placeholder buttons or icon-only controls.
- Use the shared accessibility checklist for any visible UI added in this slice.

## Sharing Requirements

- Establish site-wide metadata defaults.
- Set placeholder metadata for homepage, work, and about routes.
- Define where Open Graph images will live, even if final images are added later.
- Use the shared sharing and metadata checklist for public routes.

## Documentation Requirements

- Update `README.md` with the current local setup commands.
- Update `AGENTS.md` if any project setup behavior is surprising.
- Update the technical plan if actual tooling or scripts differ from the planned commands.

## Notes

This slice intentionally keeps content and design minimal. It should establish the project skeleton and make the future site visible.
