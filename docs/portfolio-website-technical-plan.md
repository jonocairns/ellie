> **Superseded by [docs/PRD.md](PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Portfolio Website Technical Plan

Status: Draft
Project: Portfolio website for Ellie
Last updated: 2026-05-16

---

## 1. Purpose

This document records the technical direction for rebuilding Ellie's portfolio website from Framer into a maintainable, CMS-backed, Vercel-hosted site.

It should be read alongside `docs/portfolio-website-prd.md`, which defines the product goals, content strategy, IA, and launch scope.

The technical goal is not only to publish portfolio content, but to make the site itself demonstrate strong product craft: polished UI, responsive layouts, thoughtful interaction details, accessible dark mode, clean content architecture, and fast pages.

## 2. Confirmed Direction

The site will be built as a Next.js app at the repository root.

### Core stack

| Area | Decision |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Dev environment | Nix flake |
| Package manager | pnpm |
| Styling | Tailwind CSS |
| UI foundation | shadcn/ui components |
| CMS | Keystatic |
| Content storage | Git-backed Markdown/MDX/JSON files |
| Theme | Light and dark mode in v1 |
| Analytics | Vercel Analytics |
| Formatting/linting | Biome |
| Functional tests | Vitest + React Testing Library |
| UI smoke tests | Playwright |
| Dependency hygiene | Knip |
| CI | GitHub Actions |
| Hosting | Vercel |

## 3. Why Next.js Instead Of Astro

Astro remains a strong option for a mostly static content site, but the project direction now favors Next.js.

Reasons:

- The site should visibly demonstrate frontend/product craft, not just contain portfolio content.
- React will be used for display components and interaction details.
- shadcn/ui is most natural in a React/Next.js project.
- Dark mode is simpler with `next-themes` and a React component model.
- Vercel Analytics has first-class Next.js ergonomics.
- Next.js leaves more room for future interactive features without changing frameworks.
- Keystatic supports Next.js, so the CMS requirement is preserved.

The discipline is to build the site like a content-led portfolio, not a SaaS app. Use Server Components by default and Client Components only where interactivity is required.

## 4. Product Constraints That Affect Technical Choices

- The site is public and SEO-sensitive.
- The launch site focuses on homepage, about, and two featured case studies.
- Ellie should be able to edit copy and content without code.
- Layout and visual design do not need to be CMS-editable.
- Contact details must be visible as text, not hidden behind icon-only UI.
- CV must be hosted on the domain.
- Source assets from the Framer site should be preserved during the build.
- The implementation should remain low-maintenance after launch.

## 5. Repository Shape

The Next.js app should become the repository root.

Recommended final shape:

```txt
/
├── app/
├── components/
├── content/
├── lib/
├── public/
│   ├── assets/
│   └── ellie-earle-cv.pdf
├── .github/
│   └── workflows/
│       └── ci.yml
├── AGENTS.md
├── flake.nix
├── keystatic.config.ts
├── knip.json
├── next.config.ts
├── package.json
├── playwright.config.ts
├── pnpm-lock.yaml
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── vitest.config.ts
└── README.md
```

The extracted Framer assets are build-phase support files. They should eventually move out of the production app surface. Planning documents should remain in `docs/` long-term.

```txt
/
├── _build/
│   └── source-assets/
│       ├── MANIFEST.md
│       └── original extracted files
└── docs/
    ├── portfolio-website-prd.md
    ├── portfolio-website-technical-plan.md
    └── implementation-slices/
```

Only assets actually used by the production site should be copied into `public/assets/`.

## 6. Application Architecture

Use the Next.js App Router.

Recommended launch routes:

```txt
/
├── /work
├── /work/house-of-travel
├── /work/southern-cross
├── /about
└── /keystatic
```

Recommended route responsibilities:

| Route | Purpose |
|---|---|
| `/` | Positioning, featured work, selected testimonials, contact strip |
| `/work` | Work index with launch case studies and optional deferred work hints |
| `/work/house-of-travel` | Featured case study |
| `/work/southern-cross` | Featured case study |
| `/about` | Bio, approach, CV link, contact |
| `/keystatic` | CMS editing UI |

## 7. Component Strategy

Use custom components over large generic abstractions.

Recommended component groups:

```txt
components/
├── layout/
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   └── page-shell.tsx
├── sections/
│   ├── hero.tsx
│   ├── featured-work.tsx
│   ├── testimonial-strip.tsx
│   └── contact-strip.tsx
├── case-study/
│   ├── case-study-hero.tsx
│   ├── case-study-section.tsx
│   ├── artifact-frame.tsx
│   └── outcome-card.tsx
├── theme/
│   ├── theme-provider.tsx
│   └── theme-toggle.tsx
└── ui/
```

`components/ui/` should contain only shadcn components that are actively used.

Initial shadcn components to consider:

- `button`
- `card`
- `badge`
- `separator`
- `dropdown-menu`
- `sheet`
- `accordion`

Avoid adding the full shadcn catalog upfront.

## 8. Server And Client Component Rules

Default to Server Components.

Use Client Components for:

- Theme provider and theme toggle.
- Mobile navigation if it uses drawer state.
- Interactive accordions or progressive disclosure.
- Any future animated or stateful UI requiring browser APIs.

Avoid Client Components for:

- Static page sections.
- Case study prose.
- Content lists that can render server-side.
- SEO-critical content.

This keeps the site fast while still allowing visible interaction craft where it matters.

## 9. Styling And Design System

Use Tailwind CSS with CSS variables in the shadcn-compatible theme model.

Core principle: shadcn is a foundation, not the visual identity. The final site should not look like a stock shadcn template.

Recommended approach:

- Define theme tokens in global CSS.
- Use Tailwind utilities for layout and composition.
- Use component variants for reusable UI states.
- Preserve enough custom styling to create an editorial, portfolio-specific look.
- Avoid default generic SaaS aesthetics.

Slice 02 implementation note:

- Theme tokens use shadcn-compatible HSL CSS variables, but the palette is custom
  rather than stock neutral. Light mode uses warm paper surfaces with deep
  green/ink text and a restrained burnt-orange accent. Dark mode uses deep
  green/ink surfaces with warm foreground text and the same orange family for
  emphasis.
- The root font tokens remain Plus Jakarta Sans for body/UI and Newsreader for
  editorial headings.
- `surface`, `surface-raised`, and `surface-subtle` tokens sit alongside
  shadcn's `background`, `card`, `primary`, and `muted` tokens so layout bands,
  cards, and framed sections can differ without hard-coded route colors.
- Focus rings use the accent/ring token with a background offset in both themes.
  Motion-bearing utility classes and global reduced-motion rules must continue
  to respect `prefers-reduced-motion`.

Design should support:

- Strong typography.
- Responsive case-study layouts.
- High-quality image/artifact presentation.
- Intentional light and dark themes.
- Clear focus and hover states.
- Reduced-motion support.

## 10. Dark Mode

Dark mode is required for v1.

Use:

- Tailwind class-based dark mode.
- `next-themes` for theme persistence and system preference handling.
- CSS variables for all theme colors.

Requirements:

- Default to system preference with a visible toggle for light and dark mode.
- Avoid flash of incorrect theme on first paint.
- Do not rely on raw color inversion.
- QA all content images and artifact frames in both themes.
- Keep accessibility contrast acceptable in both themes.

Dark mode is part of the product craft signal, so both themes should feel intentional.

## 11. CMS Architecture

Use Keystatic for editable content.

Build-phase editing model:

- Use Keystatic local mode first.
- Develop and validate the content schema locally.
- Keep content in repo as Markdown/MDX/JSON.

Future editing model:

- Ellie edits content in Keystatic.
- Keystatic writes content to the GitHub repo.
- Vercel rebuilds after content commits.
- Developers change layout, components, and visual system in code.

Recommended content areas:

```txt
content/
├── pages/
│   ├── home/
│   │   └── index.json
│   └── about/
│       └── index.json
├── case-studies/
│   ├── house-of-travel.md
│   └── southern-cross.md
├── testimonials/
│   └── *.json
└── settings/
    └── site/
        └── index.json
```

Recommended editable fields:

- Homepage headline and intro copy.
- Featured work summaries.
- Case study title, summary, metadata, body sections, outcomes, and images.
- About page body copy.
- Testimonials.
- Contact details.
- Social links.
- CV file path.
- SEO title and description, plus per-route Open Graph title, description, and
  image overrides.

Slice 03 implementation notes:

- Singletons use structured JSON (`format: { data: 'json' }`). Singleton paths
  end with a trailing slash so Keystatic writes `{path}/index.json` rather than
  a flat `{path}.json` file. Without the trailing slash Keystatic treats `path`
  as the file prefix.
- Case studies are stored as `.md` files with YAML frontmatter and a Markdoc
  body field (`format: { contentField: 'body' }`). Body rendering is not wired
  up in this slice — case study templates land in slices 06 and 07.
- Testimonials are JSON files, one per person, with a `featured` flag used by
  the homepage strip in slice 04.
- The `pageMetadata` helper in `lib/metadata.ts` accepts `ogTitle` and
  `ogDescription` overrides so per-page CMS fields flow through to Open Graph
  and Twitter card metadata.
- `/about` is the first CMS-backed route. The home and work routes still ship
  hard-coded copy for slice 02; slice 04 wires `/` to the homepage singleton.

Not CMS-editable in v1:

- Layout structure.
- Navigation structure beyond labels/links if needed.
- Theme tokens.
- Component behavior.
- Page templates.

## 12. Content Rendering

Prefer MDX for pages and case studies if rich content blocks are needed.

Use structured frontmatter for metadata:

- `title`
- `slug`
- `summary`
- `role`
- `period`
- `company`
- `featured`
- `coverImage`
- `seoTitle`
- `seoDescription`

Case study pages should render from content files, but page templates should remain code-owned.

## 13. Assets

The extracted Framer assets are source material, not necessarily production assets.

Rules:

- Preserve originals in `_build/source-assets/`.
- Copy only selected launch assets into `public/assets/`.
- Rename production assets descriptively where useful.
- Keep alt text in content or component props.
- Do not rely on filename hashes in content where avoidable.
- Optimize images during or before production migration.

Example production naming:

```txt
public/assets/
├── house-of-travel/
│   ├── ux-decision-flowchart.png
│   ├── design-system-preview.png
│   └── tripbuilder-checkout-flow.png
└── southern-cross/
    ├── procedure-checker.png
    ├── manage-my-cover.png
    └── click-to-contact.png
```

## 14. Analytics

Use Vercel Analytics for launch.

Implementation:

- Add `@vercel/analytics`.
- Include analytics in the root layout.
- Keep analytics provider-specific code isolated so it can be replaced later if needed.

No cookie banner should be needed for basic privacy-friendly analytics, but this should be checked before launch based on the final analytics configuration and deployment jurisdiction.

## 15. CI

Use GitHub Actions from the start.

Recommended checks:

- Run commands through `nix develop` where practical. This is preferred eventually but can be introduced after the first CI path is stable.
- Install dependencies with `pnpm install --frozen-lockfile`.
- Run Biome check.
- Run TypeScript typecheck.
- Run functional tests with Vitest.
- Run production build.

Recommended scripts:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "biome lint .",
    "format": "biome format . --write",
    "format:check": "biome format .",
    "check": "biome check .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:ui": "playwright test",
    "knip": "knip",
    "ci": "pnpm check && pnpm typecheck && pnpm test && pnpm build"
  }
}
```

Recommended workflow:

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm ci
```

Required test tooling:

- Vitest for functional/unit/component-level tests.
- React Testing Library for component behavior tests.
- Playwright as a local script for browser-level smoke tests of launch routes and theme/navigation behavior.
- Knip as a local script for dependency and unused export hygiene.

Future checks:

- Run CI through `nix develop`.
- Make Knip blocking in CI once its configuration is stable.
- Make Playwright blocking in CI once browser setup is stable.
- Lighthouse CI.
- Link checker.
- Accessibility checks.

## 16. Deployment

Use Vercel GitHub integration.

Expected behavior:

- Pushes to `main` deploy production.
- Pull requests get preview deployments.
- Keystatic content commits trigger Vercel rebuilds.

The app at repository root keeps deployment simple and avoids custom root-directory configuration.

## 17. Accessibility And UX Baseline

Baseline requirements:

- Semantic landmarks.
- Keyboard-accessible navigation.
- Visible focus states.
- Proper heading hierarchy.
- Meaningful alt text.
- No icon-only contact links.
- Sufficient contrast in light and dark mode.
- Respect `prefers-reduced-motion`.
- Avoid motion that blocks content access.

## 18. Sharing And Metadata Baseline

Sharing links should be treated as a first-class product feature.

Baseline requirements:

- Unique title and description for every public launch route.
- Open Graph and Twitter/X metadata for every public launch route.
- Canonical URLs using `https://earle.co.nz`.
- Intentional social preview images for homepage, work, case studies, and about.
- Stable, human-readable case study URLs.
- Sitemap and robots configuration before launch.
- Redirects from existing Framer URLs are not required for launch because the current site has not been public for long.

Recommended preview image path:

```txt
public/og/
├── home.png
├── work.png
├── house-of-travel.png
├── southern-cross.png
└── about.png
```

Metadata should be generated server-side and should not depend on client JavaScript.

## 19. Performance Baseline

Targets:

- Static or server-rendered content where possible.
- Minimal client JavaScript.
- Optimized images.
- Self-hosted fonts if custom fonts are used.
- Avoid heavy animation libraries unless justified.

Next.js should not be used as an excuse to ship unnecessary client-side app code.

## 20. Implementation Sequence

Recommended first build slice:

1. Keep planning documents in `docs/` and move extracted source assets to `_build/source-assets/`.
2. Use the Nix flake for the local development environment with Node.js, pnpm, and GitHub CLI.
3. Scaffold Next.js at repository root with TypeScript and pnpm.
4. Add Tailwind CSS.
5. Add shadcn/ui configuration and minimal initial components.
6. Add `next-themes` and dark mode foundation.
7. Add Keystatic configuration and starter content schema.
8. Add Vercel Analytics.
9. Add Biome, Vitest, React Testing Library, Playwright, Knip, and CI.
10. Create route stubs for launch IA.
11. Add site-wide metadata conventions and initial sharing defaults.
12. Start content migration and asset curation.

## 21. Open Technical Decisions

- Exact visual language for light and dark themes.
- Whether to use MDX everywhere or Markdown plus structured JSON for simpler content.
- Whether case study image metadata lives in frontmatter, inline MDX, or separate data fields.
- Final analytics privacy/legal review before launch.
- Font selection and self-hosting approach.
- Exact treatment for the static designed Open Graph image set.

## 22. Decision Summary

Next.js is the preferred framework because the portfolio should itself demonstrate frontend and interaction craft. Keystatic remains the preferred CMS because the content model is simple, Git-backed editing is enough, and Ellie does not need a complex hosted editorial system.

The site should be technically expressive but operationally simple.
