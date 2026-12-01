> **Superseded by [docs/PRD.md](PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Portfolio Design Direction

Status: Draft
Project: Portfolio website for Ellie
Last updated: 2026-05-16

---

## 1. Purpose

This document translates the portfolio reference sites and product requirements into a practical design direction for the rebuild.

It should guide visual design, component decisions, dark mode, motion, case-study layout, and sharing-preview treatment.

This is not a rigid visual spec. It is a direction-of-travel document for agents and developers implementing the vertical slices.

## 2. Sources Reviewed

Primary reference:

- https://www.juliannmapletoft.com/

Secondary references:

- https://karoliskosas.com/
- https://naomicreates.co.za/

Notes:

- Juliann Mapletoft's site was reviewed directly and is the primary visual/content-structure reference.
- Karolis Kosas was partially reviewed through indexed content because the site returned a server error during direct fetch.
- Naomi Creates could not be reliably fetched during this review. Keep it as a secondary reference for manual visual review if available in browser.

## 3. Direction Summary

The site should feel like an editorial portfolio with enough interaction polish to demonstrate product/frontend craft.

Use Juliann Mapletoft as the primary influence for:

- Friendly first-person entry.
- Clear work-card structure.
- Bold, simple portfolio navigation.
- Direct contact surface.
- Playful but readable personal tone.

Use Karolis Kosas as a secondary influence for:

- Strong restraint.
- Project-first hierarchy.
- Minimal navigation.
- Work presented through confident visuals and concise framing.
- Letting outcomes and artifacts carry the story.

Do not copy either reference directly. The goal is to combine friendliness and clarity with a more senior, product-led editorial feel.

## 4. Desired Feel

The site should feel:

- Editorial.
- Warm.
- Confident.
- Premium but not corporate.
- Specific to Ellie.
- Spacious.
- Craft-led.
- Easy to scan.
- Human without becoming cute.

The site should not feel:

- Like a stock shadcn dashboard.
- Like a generic SaaS landing page.
- Over-animated.
- Overly pastel or whimsical.
- Too corporate.
- Too minimal to explain the work.
- Like a dense UX case-study template.

## 5. Visual Principles

### Lead With A Human Voice

The homepage should open with personality and clarity. The current headline is strong and should stay central:

> Ideas shaped by curiosity & empathy lead to truly meaningful design experiences.

The supporting copy should be shorter, sharper, and more recruiter-facing than the current Framer paragraph.

### Make Work Easy To Reach

Visitors should be able to reach House of Travel or Southern Cross in one obvious action from the homepage.

Featured work cards should have:

- Clear title.
- Short one-line project framing.
- One useful proof point.
- Strong visual artifact.
- Obvious link target.

### Use Artifacts As Evidence

Screenshots and design artifacts should be treated like gallery pieces:

- Large enough to inspect.
- Framed with breathing room.
- Supported by concise captions.
- Never the only source of critical meaning.

### Keep Layouts Editorial

Prefer asymmetric editorial layouts over generic centered sections.

Use:

- Offset image/text pairings.
- Wide artifact bands.
- Sticky or persistent section context where useful.
- Strong section titles.
- Clear rhythm between prose, proof points, and visuals.

Avoid:

- Repetitive card grids everywhere.
- Alternating left/right sections that feel templated.
- Overly nested boxes.
- Dense process timelines unless they clarify the story.

## 6. Typography

Typography should carry much of the identity.

Recommended approach:

- Use an expressive display or serif-adjacent headline face if it supports the brand.
- Pair it with a highly readable sans for body copy.
- Consider a mono/accent face sparingly for labels, metadata, or project tags.
- Avoid default-looking stacks such as plain Inter everywhere.

Type hierarchy should support:

- Big homepage statement.
- Strong case-study page titles.
- Scannable section labels.
- Comfortable long-form reading.
- Compact proof points and metadata.

## 7. Color And Theme

Dark mode is part of v1 and should feel intentional.

Default behavior:

- Use system preference by default.
- Provide a visible theme toggle.

Theme direction:

- Light mode should feel warm, editorial, and calm.
- Dark mode should feel deep and premium, not simply inverted.
- Orange can remain as an accent candidate because it already exists in the current site and gives warmth.
- Navy/dark green/ink tones are plausible dark-theme foundations.
- Avoid purple-default shadcn aesthetics.

Color should support the work, not compete with it.

## 8. Motion

Motion should be restrained and purposeful.

Good uses:

- Subtle page-load reveal.
- Gentle card hover states.
- Theme toggle feedback.
- Mobile navigation transition.
- Small artifact reveal or parallax-like depth if it does not harm accessibility.

Avoid:

- Scroll-jacking.
- Long intro animations.
- Motion that delays reading.
- Complex animation libraries unless there is a strong reason.

Respect `prefers-reduced-motion`.

## 9. Components

shadcn/ui should be used as a component foundation, not as the visual language.

Use shadcn for:

- Buttons.
- Cards.
- Sheet/mobile nav.
- Dropdowns if needed.
- Accordions if content genuinely benefits from disclosure.

Customize:

- Border radii.
- Shadows.
- Color tokens.
- Typography.
- Spacing.
- Card composition.
- Focus states.

Avoid importing components speculatively.

## 10. Homepage Direction

Homepage structure:

1. Header with simple nav.
2. Hero with preserved headline, concise positioning, work CTA, CV CTA.
3. Featured work cards for House of Travel and Southern Cross.
4. Selected testimonials.
5. Contact strip with email and LinkedIn.

Homepage mood:

- Clear within the first screen.
- More editorial than landing-page.
- Confident use of white/negative space.
- Strong image/artifact moments.

## 11. Case Study Direction

Case studies should be direct, outcome-led, and visually generous.

Recommended rhythm:

1. Case-study hero.
2. Context and role.
3. Key outcomes or proof points.
4. Narrative sections.
5. Artifact bands.
6. Closing outcome/impact.
7. Related work navigation.

House of Travel should emphasize:

- Establishing UX practice.
- Design systems.
- Shipped Tripbuilder flow.
- Systems thinking and developer handoff quality.

Southern Cross should emphasize:

- Simplifying complex insurance decisions.
- Procedure Checker outcome.
- Manage My Cover complexity.
- Contextual help and call outcomes.
- Design ops as supporting evidence.

## 12. Contact Direction

Contact should be visible and text-based.

Launch contact:

- Email.
- LinkedIn.

Do not publish phone number for launch unless explicitly approved later.

Contact should feel direct and calm, not salesy.

## 13. Sharing Preview Direction

Open Graph images should be intentionally designed static assets for v1.

They should:

- Use the same visual system as the site.
- Be readable at small sizes.
- Include route-specific framing.
- Avoid dense screenshots as the only visual.
- Use artifacts as texture or supporting evidence, not as the whole message.

Recommended set:

```txt
public/og/
├── home.png
├── work.png
├── house-of-travel.png
├── southern-cross.png
└── about.png
```

## 14. Accessibility Implications

Design decisions must preserve:

- Clear focus states.
- Sufficient contrast in both themes.
- Keyboard-accessible navigation.
- Reduced-motion compatibility.
- Text alternatives for artifacts.
- No icon-only contact actions.

Use `docs/implementation-slices/accessibility-checklist.md` for implementation checks.

## 15. Practical Design Guardrails

- Do not overuse cards.
- Do not let shadcn defaults define the brand.
- Do not hide core case-study information inside screenshots.
- Do not make dark mode an afterthought.
- Do not use motion to compensate for weak hierarchy.
- Do not publish unreviewed source assets.
- Do not expose phone number by default.

## 16. Open Design Decisions

- Final font pairing.
- Final accent color.
- Whether the wordmark preserves script-like personality or moves cleaner.
- Exact homepage hero composition.
- Exact OG image visual system.
- Whether any meaningful motion beyond basic transitions is worth adding.
