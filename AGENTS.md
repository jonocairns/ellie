# AGENTS.md

The role of this file is to describe common mistakes and confusion points that agents might encounter on this project. If you ever encounter something in the project that surprises you, please alert the developer working with you and indicate that this is the case in the AGENTS.md file to help prevent future agents from having the same issue.

## Project Guidance

- The Next.js app lives at the repository root. Do not scaffold a nested app
  directory.
- Planning and implementation notes stay in `docs/`.
- Raw extracted Framer/source assets belong in `_build/source-assets/`, which is
  intentionally gitignored. Copy only approved production assets into `public/`.
- Use `nix develop` for the local toolchain and run project commands with
  `pnpm`.
- Keep public route metadata centralized through `lib/metadata.ts` unless a
  route has a clear reason to diverge.
- Playwright and Knip are available as local scripts, but are not blocking CI in
  the first foundation slice.

## Surprise Notes

- pnpm 10 reserves `pnpm ci` as an unimplemented built-in command instead of
  running the package script named `ci`. The Nix dev shell wraps pnpm so
  `pnpm ci` delegates to `pnpm run ci`, preserving the slice acceptance command.
