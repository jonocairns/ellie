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
- Keystatic singleton `path` is interpreted as a file prefix unless it ends with
  a trailing slash. `path: 'content/pages/about'` resolves to
  `content/pages/about.json`; `path: 'content/pages/about/'` resolves to
  `content/pages/about/index.json`. Slice 03 uses the trailing-slash form so
  each singleton owns its directory and can colocate assets later.
- The Next.js admin subpath is `@keystatic/next/ui/app` (App Router) — the
  shorter `@keystatic/next/ui` import does not exist. The route handler lives
  at `@keystatic/next/route-handler` and is mounted under
  `app/api/keystatic/[...params]`.
- `fields.slug({ name: {...} })` stores the human-readable value at the schema
  key (e.g. `title: "House of Travel"` in frontmatter). The slug itself is the
  filename only. To avoid duplicate keys, point `slugField` at the slug field
  directly rather than adding a parallel `title`/`name` field.
- The CMS admin is mounted at `/keystatic` (UI) and `/api/keystatic/*` (route
  handler). Both paths are hardcoded by Keystatic's client bundle — the client
  builds internal links like `/keystatic/branch/.../collection/...` and routes
  off `window.location.pathname`, so renaming the UI folder breaks navigation.
- Keystatic case study files must use the `.mdoc` extension, not `.md`. The
  collection schema sets `body: fields.markdoc(...)` with
  `format: { contentField: 'body' }`, so the reader scans for `.mdoc` files and
  silently returns an empty slug list when only `.md` files exist. Slice 03
  shipped `.md` files; slice 04 renamed them to `.mdoc` when the homepage tried
  to read featured case studies and got nothing back.
- Slice 04 secondary "Download CV" CTA is driven by `siteSettings.cvPath`.
  While `cvPath` is empty the CTA is hidden entirely rather than disabled — do
  not ship a broken CV link. Set `cvPath` in `content/settings/site/index.json`
  once the PDF is hosted at `public/ellie-earle-cv.pdf` (or similar) and the
  button will appear automatically.
- `components/layout/site-footer.tsx` is an async server component because it
  awaits `getSiteSettings()`. Rendering it from another async server layout
  works in Next.js App Router; if a client wrapper ever needs the footer,
  thread the settings in as props instead of converting the footer to a client
  component.
- The shadcn sheet component is backed by Radix Dialog, so the mobile navigation
  drawer already handles focus trapping, Escape close, and focus restoration.
  Keep the client island in `components/layout/site-nav.tsx`; the header itself
  can remain a server component.
- `next build` may rewrite `next-env.d.ts` from `.next/dev/types/routes.d.ts`
  to `.next/types/routes.d.ts`. Treat this as generated churn unless the task is
  intentionally updating Next route type generation.
