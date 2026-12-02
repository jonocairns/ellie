> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 03: CMS Content Model And Editorial Preview

## Goal

Add Keystatic and prove that editable content can drive visible pages.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Visible Outcome

The site renders at least one CMS-backed page or section using real or near-real content. Keystatic local mode is reachable, and content changes can be made through the local CMS flow.

## Includes

- Install and configure Keystatic local mode.
- Add `/keystatic` route.
- Create initial content structure.
- Add starter content files.
- Add data-loading helpers.
- Render CMS-backed content on at least one visible route.
- Add basic SEO fields to content model.

## Recommended Content Structure

```txt
content/
├── pages/
│   ├── home.mdx
│   └── about.mdx
├── case-studies/
│   ├── house-of-travel.mdx
│   └── southern-cross.mdx
├── testimonials/
│   └── *.json
└── settings/
    └── site.json
```

## Editable Fields

- Homepage headline and intro.
- Homepage CTA labels and links.
- Case study title, summary, role, company, and body.
- Testimonials.
- Contact details.
- Social links.
- CV path.
- SEO title and description.
- Open Graph title, description, and preview image where page-specific overrides are needed.

## Excludes

- Full content migration.
- Final case study visual layouts.
- Final asset naming and optimization.
- Complex editorial workflows.

## Acceptance Criteria

- `/keystatic` loads in development.
- At least one route renders content from `content/`.
- Content files are committed as Markdown/MDX/JSON, not hidden in a remote CMS.
- CMS fields match the PRD launch needs.
- `pnpm build` works with the content model.
- `pnpm ci` passes.

## Accessibility Requirements

- Content models include alt text fields for meaningful images.
- Content models support SEO titles and descriptions.
- Rich text/MDX rendering preserves semantic headings, lists, links, and paragraphs.
- CMS-backed links should render with clear accessible text.
- Review visible CMS-rendered output against the shared accessibility checklist.

## Sharing Requirements

- Content models support route-level title and description metadata.
- Case studies support specific sharing titles, descriptions, and preview images.
- Site settings include canonical site URL.
- Metadata should be renderable without client-side JavaScript.
- Review CMS-backed metadata against the shared sharing and metadata checklist.

## Documentation Requirements

- Document the final content folder structure if it differs from the proposed structure.
- Update the technical plan if Keystatic local-mode setup differs from expectations.
- Update `AGENTS.md` if Keystatic behavior is surprising.

## Notes

This slice should answer the first maintenance question: can the content model be edited locally through Keystatic while remaining file-backed and deployable through Vercel? GitHub/Cloud-backed editing can come later once the schema is stable.
