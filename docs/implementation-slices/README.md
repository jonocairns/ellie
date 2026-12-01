> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Implementation Slices

Status: Draft
Project: Portfolio website for Ellie
Last updated: 2026-05-16

---

## Purpose

This folder breaks the portfolio rebuild into visible, shippable vertical slices.

Each slice should leave the site in a reviewable state on a local build or Vercel preview. The goal is to avoid long invisible setup phases and instead bring the project to life incrementally.

These slices are based on:

- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/accessibility-checklist.md`
- `docs/implementation-slices/sharing-and-metadata-checklist.md`

## Slice Order

1. [Foundation and Preview Shell](./01-foundation-and-preview-shell.md)
2. [Theme and Design System Shell](./02-theme-and-design-system-shell.md)
3. [CMS Content Model and Editorial Preview](./03-cms-content-model-and-editorial-preview.md)
4. [Homepage Vertical Slice](./04-homepage-vertical-slice.md)
5. [Work Index and Navigation](./05-work-index-and-navigation.md)
6. [House of Travel Case Study](./06-house-of-travel-case-study.md)
7. [Southern Cross Case Study](./07-southern-cross-case-study.md)
8. [About, Contact, and CV](./08-about-contact-and-cv.md)
9. [Launch Hardening](./09-launch-hardening.md)
10. [Be Intent and Other Design Work](./10-be-intent-and-other-work.md)

## Working Rules

- Agents should read the target slice plus all documents listed in that slice's required-reading section before starting work.
- Each slice should be demoable before moving on.
- Each slice should include enough real content to judge layout and tone.
- Technical work should be tied to a visible user outcome wherever possible.
- Server Components should be the default unless interactivity is required.
- shadcn/ui should be used as editable building blocks, not as a stock visual identity.
- Dark mode should be considered in every visual slice, not deferred to the end.
- Accessibility should be checked in every visible slice using the shared checklist.
- Sharing metadata should be treated as a product feature for all public routes.
- CI should stay green after every slice.
- Documentation should be updated as part of the slice when implementation decisions change.
- If an agent encounters something surprising, they should tell the developer and add a note to `AGENTS.md`.

## Definition Of Shippable

A slice is shippable when:

- The affected route or feature works in local development.
- The production build passes.
- The UI is responsive at mobile and desktop widths.
- Light and dark modes are usable for any touched surfaces.
- Keyboard and focus behavior are acceptable for interactive elements.
- Content is real enough to make design decisions.
- Public routes have appropriate title/description metadata once they are real routes.
- Relevant docs are updated if implementation diverges from the plan.
- Any known gaps are recorded in the slice notes or follow-up list.
