> **Superseded by [docs/PRD.md](../PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Slice 02: Theme And Design System Shell

## Goal

Establish the visual system foundation: Tailwind tokens, shadcn/ui setup, light/dark mode, and the first reusable layout primitives.

## Required Reading

- `AGENTS.md`
- `docs/portfolio-website-prd.md`
- `docs/portfolio-website-technical-plan.md`
- `docs/design.md`
- `docs/implementation-slices/README.md`
- `docs/implementation-slices/accessibility-checklist.md`

## Visible Outcome

The site starts to feel like a designed portfolio rather than a scaffold. Reviewers can toggle between light and dark modes and see intentional styling across header, buttons, cards, and page sections.

## Includes

- Configure shadcn/ui.
- Add only the initial components needed for the shell.
- Add `next-themes`.
- Implement theme provider.
- Implement theme toggle.
- Define light and dark CSS variables.
- Add base typography, spacing, border, and surface tokens.
- Create layout components:
  - `SiteHeader`
  - `SiteFooter`
  - `PageShell`
- Create basic UI patterns:
  - Button styles.
  - Card styles.
  - Section containers.
  - Focus states.

## Excludes

- Final homepage layout.
- Final case study layouts.
- CMS-backed content.
- Animation system beyond basic transitions.

## Acceptance Criteria

- Light and dark modes work, with system preference as the default mode.
- Theme choice persists across reloads.
- No obvious flash of incorrect theme on first paint.
- Header, footer, buttons, and cards are legible in both themes.
- Focus states are visible in both themes.
- Reduced-motion preference is respected where transitions exist.
- `pnpm ci` passes.

## Accessibility Requirements

- Theme toggle has an accessible name and communicates its purpose.
- Focus states are visible across all initial shadcn/custom components.
- Light and dark tokens meet contrast expectations for text, links, buttons, cards, and borders.
- Components do not rely on colour alone to communicate state.
- Motion and transitions respect `prefers-reduced-motion`.
- Review this slice against the shared accessibility checklist.

## Documentation Requirements

- Document any theme-token decisions that become important implementation constraints.
- Update the PRD or technical plan if dark-mode behavior changes.
- Update `AGENTS.md` if any styling, shadcn, or theme setup issue is surprising.

## Design Notes

The theme should not look like stock shadcn. shadcn is the component base; the portfolio identity should come from custom tokens, composition, typography, and image treatment.

## Open Decisions

- Whether to preserve the current orange accent.
- Whether the dark theme should feel navy/editorial, charcoal/minimal, or warmer and more textured.
- Whether the wordmark should preserve the script-style personality or move cleaner.
