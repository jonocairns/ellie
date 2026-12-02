> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Accessibility Checklist

Status: Draft
Project: Portfolio website for Ellie
Last updated: 2026-05-16

---

## Purpose

Accessibility is a baseline quality requirement for every visible slice, not a final polish pass.

This checklist should be used when implementing and reviewing slices that affect UI, navigation, content, media, themes, or interaction.

## Baseline Standard

Target WCAG 2.2 AA where practical for launch.

This does not mean every advanced edge case must be solved in v1, but the site should be usable with keyboard navigation, screen readers, zoom, reduced motion, and both light and dark themes.

## Global Requirements

- Use semantic HTML before adding ARIA.
- Use one clear `h1` per page.
- Keep heading levels logical and non-skipped where practical.
- Provide visible focus states for all interactive elements.
- Ensure keyboard access for navigation, theme toggle, accordions, drawers, links, and buttons.
- Avoid icon-only actions unless they have accessible names.
- Do not rely on colour alone to communicate meaning.
- Maintain sufficient colour contrast in light and dark modes.
- Respect `prefers-reduced-motion`.
- Ensure text remains usable at 200% browser zoom.
- Use descriptive link text instead of repeated vague labels where possible.
- Keep tap targets comfortable on mobile.

## Navigation

- Header navigation must be keyboard reachable.
- Mobile navigation must open, close, and move focus predictably.
- Escape should close modal/drawer style navigation.
- Focus should not be trapped accidentally outside active dialogs/drawers.
- Current page state should be visually clear and exposed accessibly where useful.
- Skip link should be considered once the final page shell is in place.

## Theme And Dark Mode

- Theme toggle must have an accessible name.
- Theme state should be understandable to screen reader users.
- Light and dark modes must both meet contrast expectations.
- Do not create hover/focus states that disappear in either theme.
- Artifact/image frames should remain visually distinct in both themes.
- Avoid theme transitions that cause distracting full-page flashes.

## Images And Media

- Content images need meaningful alt text.
- Decorative images should use empty alt text or be hidden from assistive tech.
- Complex artifacts should include surrounding prose that explains what matters.
- Large screenshots should not be the only place critical information appears.
- GIFs and motion assets should not auto-play in a way that blocks reading or causes distraction.
- If animated media is important, provide a reduced-motion fallback where practical.

## Case Studies

- Case study pages should be navigable by headings.
- Outcome cards should be readable as text, not just visual badges.
- Image captions should clarify context where screenshots are dense.
- Back/next links should be keyboard accessible and clearly labelled.
- Long pages should preserve orientation through headings and section structure.

## Forms And Contact

- Email and LinkedIn must be visible as text, not only icons.
- Contact links should have accessible names.
- If a contact form is added later, labels, errors, required states, and success states must be accessible.

## Motion And Interaction

- Use motion to support orientation, not as required comprehension.
- Respect `prefers-reduced-motion`.
- Avoid parallax or scroll-jacking.
- Avoid animations that delay access to important content.
- Accordions and disclosure controls must expose expanded/collapsed state.

## Manual Review Checklist

Before a visual slice is considered done:

- Navigate the touched route using keyboard only.
- Confirm focus order matches visual order.
- Confirm focus states are visible.
- Check mobile navigation with keyboard where practical.
- Check light and dark themes.
- Check at 200% zoom.
- Confirm images have alt text or are intentionally decorative.
- Confirm headings create a useful page outline.
- Confirm contact links and CTAs have clear names.
- Confirm reduced-motion mode does not break the experience.

## Automation

Recommended for launch hardening:

- Use Playwright smoke tests for primary routes.
- Add axe checks through Playwright if time allows.
- Keep automation as a backstop, not a replacement for manual keyboard and visual QA.
