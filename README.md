# Ellie Portfolio

[![CI](https://github.com/jonocairns/ellie/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/jonocairns/ellie/actions/workflows/ci.yml)
[![Vercel](https://therealsujitk-vercel-badge.vercel.app/?app=ellie)](https://vercel.com/jonosma/ellie)

Portfolio website rebuild for Ellie.

![Landing page](docs/screenshots/landing.png)

## Development Environment

Use the Nix flake for the base toolchain:

```sh
nix develop
```

The dev shell provides:

- Node.js
- pnpm
- GitHub CLI (`gh`)

After the Next.js app is scaffolded, project commands should run through pnpm from the repository root.

## Local Setup

```sh
nix develop
pnpm install
pnpm dev
```

The development server runs from the repository root, which is also the Vercel
project root.

## Scripts

```sh
pnpm dev            # Start the Next.js dev server
pnpm build          # Create a production build
pnpm start          # Serve the production build locally
pnpm check          # Run Biome checks
pnpm typecheck      # Run TypeScript
pnpm test           # Run Vitest
pnpm test:ui        # Run local Playwright smoke tests
pnpm knip           # Run unused dependency/file/export checks
pnpm ci             # In nix develop, run the checks currently required by CI
```

CI currently runs Biome, TypeScript, Vitest, and the production build. Playwright
and Knip are configured for local use and can become blocking checks after the
configuration stabilizes.

Note: pnpm 10 reserves `pnpm ci` as an unimplemented built-in. The Nix dev shell
wraps pnpm so the required local command delegates to `pnpm run ci`; outside the
Nix shell, use `pnpm run ci`.

## Launch Review

Launch hardening notes live in `docs/launch-review.md`. Before production
approval, run:

```sh
nix develop -c pnpm check
nix develop -c pnpm typecheck
nix develop -c pnpm test
nix develop -c pnpm build
nix develop -c pnpm test:ui
nix develop -c pnpm knip
```

Then manually review the public launch routes in light and dark mode at mobile
and desktop widths. Validate `/robots.txt`, `/sitemap.xml`, `/missing-page`,
contact links, and social previews on a deployed Vercel preview.

## Project Shape

- `app/` contains the Next.js App Router routes.
- `components/` contains layout, theme, and shadcn/ui-derived components.
- `lib/metadata.ts` defines the initial metadata convention for public routes.
- `public/og/` is reserved for final `1200x630` social preview images.
- `docs/` contains planning documents and implementation slices.
- `_build/source-assets/` is ignored and reserved for raw source assets from the
  previous site.
