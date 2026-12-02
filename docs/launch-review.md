> **Superseded by [docs/PRD.md](PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Launch Review Notes

Status: Slice 09 launch hardening
Last updated: 2026-05-16

## Verification Commands

Run from the repository root through the Nix development shell:

```sh
nix develop -c pnpm check
nix develop -c pnpm typecheck
nix develop -c pnpm test
nix develop -c pnpm build
nix develop -c pnpm test:ui
nix develop -c pnpm knip
```

`nix develop -c pnpm ci` is the local equivalent for the blocking CI path:
Biome, TypeScript, Vitest, and production build.

## Launch Checklist

- Vercel project root is the repository root.
- Production domain target is `https://earle.co.nz`.
- Public launch routes are `/`, `/work`, `/work/house-of-travel`,
  `/work/southern-cross`, and `/about`.
- `/keystatic` is the admin UI (GitHub-auth gated) and is blocked in `robots.txt`.
- Sitemap is generated at `/sitemap.xml`.
- Robots policy is generated at `/robots.txt`.
- Custom 404 is available for unknown routes such as `/missing-page`.
- Vercel Analytics is mounted in `app/layout.tsx`.
- Contact email and LinkedIn are visible as text on public surfaces.
- CV links point to `/assets/CV.pdf`.

## Manual QA Notes

- Check all public routes at mobile and desktop widths before final approval.
- Check light, dark, and system theme states.
- Keyboard-test header nav, mobile drawer open/close, theme toggle, homepage
  CTAs, contact links, work links, and case-study previous/next links.
- Confirm route metadata and social preview images on a deployed Vercel preview
  before pointing DNS at production.
- Confirm LinkedIn and email links still match Ellie's preferred launch contact
  details.

## Deferred Items

- External Open Graph preview validation requires a deployed preview or
  production URL, not just local rendering.
