> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Sharing And Metadata Checklist

Status: Draft
Project: Portfolio website for Ellie
Last updated: 2026-05-16

---

## Purpose

Sharing links should be a first-class product requirement.

Recruiters, hiring managers, design leads, collaborators, and Ellie herself should be able to share the homepage, work index, and individual case studies with rich previews that clearly communicate the page value.

## Baseline Requirements

- Every public launch route has a unique title.
- Every public launch route has a useful meta description.
- Every public launch route has Open Graph metadata.
- Every public launch route has Twitter/X card metadata.
- Canonical URLs are set.
- Shared previews should work for homepage, work index, case studies, and About page.
- Case study links should be stable, readable, and human-friendly.
- Social preview images should be intentionally designed static assets, not default framework output.

## Launch Routes

Sharing metadata should be verified for:

- `/`
- `/work`
- `/work/house-of-travel`
- `/work/southern-cross`
- `/about`

`/keystatic` should not be treated as a public marketing route.

## URL Requirements

- Use readable slugs.
- Avoid implementation detail in URLs.
- Avoid trailing route churn once links are shared.
- Keep old Framer route redirects in mind before launch if needed.

Recommended launch URLs:

```txt
/
/work
/work/house-of-travel
/work/southern-cross
/about
```

## Metadata Requirements

Each public route should define:

- `title`
- `description`
- `canonical`
- `openGraph.title`
- `openGraph.description`
- `openGraph.url`
- `openGraph.siteName`
- `openGraph.images`
- `twitter.card`
- `twitter.title`
- `twitter.description`
- `twitter.images`

## Preview Image Strategy

Recommended image size:

- `1200x630` for Open Graph.

Preview images should:

- Include enough text to identify the page.
- Use the site's actual visual system.
- Avoid tiny unreadable screenshots.
- Avoid relying only on a dense artifact image.
- Work in light and dark social surfaces.
- Be designed consistently across page types.

Possible preview image set:

```txt
public/og/
├── home.png
├── work.png
├── house-of-travel.png
├── southern-cross.png
└── about.png
```

## Content Guidance

Homepage preview should answer:

- Who is Ellie?
- What kind of work does she do?

Case study previews should include:

- Company/project name.
- One-line value proposition.
- Strongest outcome or proof point if available.

About preview should include:

- Ellie's positioning and contact/career context.

## Redirects And Backward Compatibility

Current decision: redirects from existing Framer URLs are not required for launch because the current site has not been public for long.

If this decision changes, possible redirects are:

```txt
/my-work                    -> /work/house-of-travel
/my-work/southern-cross     -> /work/southern-cross
/my-work/be-intent          -> /work
/my-work/other-design-work  -> /work
```

These redirects would protect existing shared links and search index paths if needed later.

## Verification

Before launch:

- Check previews in at least one Open Graph preview tool.
- Check LinkedIn preview behavior.
- Check Slack/Discord/iMessage preview behavior if practical.
- Confirm canonical URLs use `https://earle.co.nz`.
- Confirm images resolve on Vercel preview and production.
- Confirm metadata does not expose draft/internal CMS content.

## Automation

Recommended:

- Add route metadata assertions in smoke tests if Playwright is added.
- Add sitemap generation.
- Add robots configuration.
- Keep metadata generation centralized enough to avoid drift.
