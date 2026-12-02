# M2 plan: design tokens

*Written 3 Dec 2026. Ellie made all six decisions the same day: see
section 10. Where a decision changed the proposal, section 10 wins.*

## What a token is, in one paragraph

A token is a named design value, like `colour.accent` or `space.6`, defined
once in one file. Every component asks for the name, never the raw number.
Think of it like a paint chart in a house renovation: the builders only ever
order "Resene Thorndon Cream", never "a creamy colour, roughly". Change the
chart once and every wall that used that name changes with it. On the live
Framer site, values were typed in by hand in each place (14 font sizes, 28
animation settings), which is why small edits feel risky there.

All numbers below were measured from the live site's code on 3 Dec 2026
(earle.co.nz, all six pages) and from this repo's `app/globals.css`.

## 1. How it will work (briefly)

- **One source file** (`tokens/tokens.ts`) holds every value. A small script
  turns it into a CSS file the browser reads (CSS "custom properties", which
  are the browser's version of named paint colours), and Tailwind (the tool
  the components use for styling) is set up to offer *only* those names.
  Tailwind's own built-in sizes and colours are removed, so there's nothing
  else on the shelf to grab.
- **Sizes in `rem`, not `px`.** 1rem = 16px by default, but if a visitor has
  set their browser to larger text, rem-based sizes grow with it and px sizes
  don't. Good for accessibility, and invisible otherwise. Tables below show px
  so they're easy to compare.
- **Phone first.** Each style is written for the phone, then adjusted at the
  tablet and desktop breakpoints. Like dressing in layers: the base layer
  works everywhere, and bigger screens add a layer on top.
- **Token check.** A script that reads every component and fails the build if
  it finds a raw value: a hex colour, a px font size, a hand-typed Tailwind
  value like `mt-[13px]`, or a hard-coded animation time. It runs as part of
  `pnpm run ci`, so it runs on every pull request automatically.
- **`/styleguide` page**, hidden (not in the nav, not in the sitemap, told
  search engines not to index it), showing every token, in light and dark
  mode, with the contrast ratio of every text and background pairing and a
  clear fail flag for any below WCAG AA.

## 2. Breakpoints

| | Live Framer site | Proposed |
| --- | --- | --- |
| Phone | up to 990px | up to 990px (the base layer) |
| Tablet | 991 to 1199px | `tablet`: 991px and up |
| Desktop | 1200px and up | `desktop`: 1200px and up |
| Stray | one 1400px rule | dropped |

Page widths and side margins (these are layout tokens too):

| | Live site | Proposed |
| --- | --- | --- |
| Content column, max width | 996px (62 uses) | `width.content` 996px, kept |
| Whole page, max width | 1600px | `width.page` 1600px, kept |
| Side margin: phone / tablet / desktop | 20 / 32 / 64px | `gutter` 20 / 32 / 64px, kept |

## 3. Colour

Colours come from this repo, not Framer (decided 27 Nov). The live site's
navy, greys and peach are listed only so you can see what changes.

**Live site now:** navy text and backgrounds (`#151C2E`, `#1F2849`,
`#19233D`), greys (`#5A5A69`, `#5E5E5E`, `#7A7A7A`, `#8C8C96`), off-whites
(`#EFF0F6`, `#DADDE6`), oranges (`#F09564` is the most-used colour on the
site, plus `#CE6337`, `#B35129`, `#FF8400`), peach `#F6E4DA`, dark browns.

**Proposed: two layers.**

1. **Primitives** are the paint tins, named by what they are
   (`green-900`, `cream-50`, `orange-500`). Components never use these
   directly.
2. **Role tokens** are the jobs, named by what they're for (`background`,
   `text`, `text-muted`, `accent`). Each role points at a different tin in
   light and dark mode. Components only use roles, which is what makes dark
   mode work automatically.

The repo's current roles, with contrast against the main background (AA
needs 4.5 for normal text, 3.0 for large text and for buttons/icons):

| Role | Light | Contrast | Dark | Contrast |
| --- | --- | --- | --- | --- |
| background | `#FAF6F0` cream | | `#0D1C1B` deep green | |
| surface (cards) | `#FCFBF8` | | `#142424` | |
| surface-subtle | `#F0EAE0` | | `#223433` | |
| text | `#122121` | 15.4 ✅ | `#F4EFE7` | 15.3 ✅ |
| text-muted | `#465857` | 7.0 ✅ | `#C3BBAC` | 9.2 ✅ |
| primary (dark green / gold) | `#183E3D` | 10.8 ✅ | `#EAB475` | 9.4 ✅ |
| secondary (peach / green-grey) | `#F9E2C7` | (background) | `#233937` | (background) |
| accent (orange) | `#DA5E1B` | **3.5 ⚠️** | `#EE8649` | 6.8 ✅ |
| text on accent button | cream on `#DA5E1B` | **3.5 ⚠️** | dark on `#EE8649` | 6.8 ✅ |
| error | `#CA2121` | 5.2 ✅ | `#E45353` | 4.7 ✅ |
| border | `#D2C9BC` | 1.5 (decorative only) | `#344B4A` | 1.9 (decorative only) |

**The one problem:** in light mode the orange is fine for big headings,
icons and decoration, but too faint for small text and for button labels.
Proposal: add `accent-strong` `#AC4A15` (the same orange, darker), which
scores 5.2 on the background and 4.7 on `surface-subtle`. Small orange text
and orange buttons use `accent-strong`; the brighter `#DA5E1B` stays for
large and decorative uses. Interestingly, the live site does much the same
thing with its own darker orange `#B35129`. **[DECIDE 2]**

Borders at 1.5 are fine as long as they're decorative (dividing lines, card
edges). The site has no form fields, which is where borders would need 3.0.

## 4. Fonts

| | Live site | Proposed |
| --- | --- | --- |
| Main font | Plus Jakarta Sans for almost everything (headings and body) | Plus Jakarta Sans |
| Second font | Inter, for image captions (italic), the footer copyright and some body text | Newsreader (a serif, from the repo) |
| Weights in use | Jakarta regular, medium, semibold, bold, extrabold; Inter light to extrabold, plus italics | Jakarta: regular 400, medium 500, semibold 600, bold 700. Newsreader: regular 400, medium 500, plus italic |

Which font does which job is still open **[DECIDE 1]**:

- **Option A (recommended): Newsreader for titles, Plus Jakarta Sans for
  body text.** Body text, nav, labels and buttons stay in the font the live
  site already uses, so most of the page feels familiar; titles gain a bit
  of editorial warmth from the serif. This is also how Jono's version is set
  up.
- **Option B: Plus Jakarta Sans for titles, Newsreader for body text.**
  Closer to the live site's headings, but every paragraph changes to a
  serif, which is the bigger visual change.

Either way, captions move from Inter italic to the body font's italic, so
Inter goes away.

## 5. Type scale

The live site has 14 font sizes (12 to 42px) and 19 different line heights in
three units. Below, what each size is actually used for, grouped into 7 named
steps. Each step has one size per breakpoint and one line height. Line height
is written as a multiplier (1.5 = one and a half times the font size), so it
stays right if the size changes.

| Step | Used for on the live site | Live sizes (desktop / tablet / phone) | Proposed (desktop / tablet / phone) | Line height |
| --- | --- | --- | --- | --- |
| `display` | Home hero: "I'm a UX designer who creates…" | 42 / 38 / 30 | 42 / 36 / 30 | 1.3 (live: 1.6 to 1.65) |
| `heading-1` | Page and section titles: "Southern Cross Health Insurance", "Previous Design Work", blog title | 40 / 32 / 24 to 32 | 40 / 32 / 28 | 1.25 (live: 1.4 to 1.6) |
| `heading-2` | Case study sub-projects, blog post titles: "Making disconnected systems feel connected", "Thinking about inclusivity…" | 40, 30 / 28, 26 / 24 | 30 / 26 / 24 | 1.3 |
| `heading-3` | Work card titles, small headings: "01 House of Travel Holdings", "Establishing UX Practice" | 24 / 22 / 20 | 24 / 22 / 20 | 1.35 |
| `body-large` | Case study body text, nav links, "CASE STUDY 03" labels | 20 / 20 / 18 | 20 / 20 / 18 | 1.5 |
| `body` | Default paragraphs, testimonials | 18 / 18 / 16 to 18 | 18 / 18 / 16 | 1.5 (live: 150%, most common) |
| `small` | Image captions, blog dates, "WHO I AM" labels, footer | 14 (and 12 for the footer) | 14 everywhere | 1.5 |

Notes:

- Live line heights on big text are very loose (1.6 on a 40px heading means
  64px between lines). Tightening big headings to 1.25 to 1.3 is the usual
  practice and reads better, but it's the most visible change here. You'll
  see it on the style guide before anything is final.
- The footer's 12px copyright moves up to 14px. 12px is hard to read for many
  people, and the accessibility statement will hold the site to that.
  **[DECIDE 3]**
- Letter spacing: three tokens. `tight` (-0.02em, for the big steps, as the
  live site does on some headings), `normal` (0, everything else) and `wide`
  (0.04em, for the uppercase labels like "CASE STUDY 03", "WORK" and
  "BLOG ENTRY #2").

## 6. Spacing

Live site gaps: 10px (92 uses), 16 (38), 24 (28), 36 (16), 8 (14), 12 (12),
6 (11), 30, 14 (8 each), 7, 5, 42 (6 each), 32, 40, 4, 48, 68, 75, 78 and
some fractions like 7.14px and 8.4px. Paddings add 3, 18, 64, 92 and others.

Proposed: one scale on a 4px grid, so every gap is a multiple of 4.

| Token | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 20 | 24 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| px | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64 | 80 | 96 |

Live values snap to the nearest step: 5, 6, 7 → 8; **10 → 12** (the most
common gap, 2px bigger); 14 → 16; 30 → 32; 36 → 40; 42 → 40; 68, 75, 78 → 80;
92 → 96. You'll see the result on the style guide and on each page as it's
rebuilt.

## 7. Corner radius

| | Live site | Proposed |
| --- | --- | --- |
| Small | 10px (image and content boxes); 8px in places | `radius.small` 10px |
| Medium | 20px (work tiles, quotes, principles: the most common); 16px on two principle cards | `radius.medium` 20px (16px cards move to 20) |
| Large | 30px (images, phone layout) | `radius.large` 30px |
| Round | 50% (one circle, the back-to-top button) | `radius.round`, for circles and pill shapes |

That's the PRD's 3 radii plus "round", which is a shape rather than a size.

## 8. Shadows

The live site has 4 to 5 multi-layer shadows (Framer's built-in soft
shadows). Proposed: three named heights, like objects sitting at different
distances above the page.

| Token | Use | Like the live site's |
| --- | --- | --- |
| `shadow.low` | Cards at rest | the faint 2-layer card shadow |
| `shadow.medium` | Cards on hover, back-to-top button | the 3-layer `0 10px 10px` shadow |
| `shadow.high` | Nav dropdown menu | the deepest multi-layer shadow |

Each is a soft multi-layer shadow tinted with the page's dark green rather
than pure black, so it sits naturally on cream. In dark mode, shadows barely
show on a dark background, so the dark versions are stronger and cards also
get a slightly lighter surface colour to show they're raised.

## 9. Motion

The live site has 28 different entrance animations. Full audit:
`docs/HANDOVER.md` Appendix A.

| | Live site | Proposed |
| --- | --- | --- |
| Durations | 0.12, 0.2, 0.3, 0.4, 0.45, 0.5, 0.6, 1s | `fast` 0.2s (hovers), `base` 0.4s (most entrances, the live site's most common), `slow` 0.6s (large or first-load moments) |
| Easing curves | ~20 slightly different ease-out curves, plus 3 spring settings | `ease-out` `cubic-bezier(0, 0, 0.24, 1)` (a tidied version of the live site's most common curve: starts fast, settles gently) for entrances; `ease-in-out` for hover colour changes; `spring`, a CSS curve that imitates the live site's gentle bounce (bounce 0.2) |
| Delays | hand-set: 0, 0.15, 0.2, 0.45, 0.5, 0.65, 0.7, 0.85s | `stagger` 0.1s: items in a group appear one after another, each 0.1s after the one before, so a row of 4 cards takes 0.3s to start them all. No hand-set delays. |
| Hover | colour 0.4s and 0.2s (near-linear), background 0.12s | colour and background: `fast` + `ease-in-out` |

Four named entrance patterns:

| Pattern | Live site | Proposed | Reduced-motion version |
| --- | --- | --- | --- |
| `fade-in` | fade, 0.4s (34 + 4 + 2 + 2 uses with different settings) | fade, `base` | fade, `fast` |
| `flip-up` | tilt back 40° or 70° then flip up into place, perspective 1200 (35 uses) | 40° tilt, perspective 1200, `base`, `spring` | fade only, `fast` |
| `slide-down` | drop in from 100 to 150px above (9 uses) | from 120px above, `base` | fade only, `fast` |
| `slide-in` | slide in from 230 to 380px to the side (3 uses) | from 240px to the side, `slow` | fade only, `fast` |

"Reduced motion" is a setting people turn on in their device when movement
makes them unwell or distracts them. When it's on, everything still appears,
but by fading quickly rather than moving.

**How to build the animations [DECIDE 4].** Recommended: plain CSS (the
browser's own styling language), with a tiny bit of code that notices when an
item scrolls into view and switches its animation on. No extra library;
robust and fast. The alternative is adding the "Motion" animation library
(the same one Framer uses underneath), which reproduces springs exactly but
adds weight to every page and one more thing to keep updated. The CSS spring
curve gets close enough that you'd be hard pressed to tell.

**Distances [DECIDE 5].** The proposal keeps the live site's character (one
flip angle, 120px drop, 240px side slide). If you'd like it calmer, the
usual modern choice is shorter moves (around 24 to 48px).

## 10. Decisions (Ellie, 3 Dec 2026)

1. **Fonts:** Newsreader is an accent font for **main headings only**
   (`display` and `heading-1`). Smaller headings and subheadings
   (`heading-2`, `heading-3`) and all body text use Plus Jakarta Sans. Each
   type step names its own font, so any exception Ellie defines later is a
   one-line change.
2. **Orange:** add the darker `accent-strong` `#AC4A15` for small orange text
   and orange buttons.
3. **Smallest text:** keep 12px as its own type step (`x-small`, for
   occasional use), and move the footer text to `small` (14px). So the scale
   has 8 steps, not 7.
   **Units:** we always talk in **px** (pixels), the standard unit in both
   web design (Figma) and development. Never pt, which is a print unit
   (14pt is about 18.7px). The code stores sizes in rem behind the scenes
   (px ÷ 16), but conversations, designs and docs use px.
4. **Animations:** plain CSS, no library for now. Every motion value is a
   token in one place, and the style guide has replay buttons so Ellie can
   tweak and compare. A library such as Motion can be added later and read
   the same tokens, if a specific interaction needs it.
5. **Distances:** keep the live site's big, characterful movements, made
   consistent (one flip angle, one drop distance, one side-slide distance).
6. **Placeholder pages:** Jono's May pages may look rough on previews until
   they're rebuilt in M4. They're listed as temporary exceptions to the token
   check, and the list must be empty by the end of M4.

## 11. Build order (after the decisions)

Each step is a small commit on the branch `rebuild/m2-tokens`:

1. Token source file and the script that generates the CSS.
2. Tailwind set to offer only token names.
3. The token check, added to `pnpm run ci`.
4. Motion patterns and the scroll-into-view switch, with reduced-motion
   versions.
5. `/styleguide` page (hidden) with contrast ratios.
6. Run all checks, open the pull request, share the preview link with Ellie.

## 12. Ellie's review of the style guide (3 Dec 2026)

- **Type, spacing, contrast, corners, breakpoints:** approved for now. Ellie
  will fine-tune them once they're in use on the rebuilt pages (M4).
- **Shadows:** dark-mode shadows were too heavy. Their opacity is now
  roughly halved, and raised tiles use `surface-raised`, which is lighter in
  dark mode (`#213634`), so they lift off the page by colour as well.
- **Glass tiles (for M3):** Ellie loves the header's frosted-glass blur and
  wants the same effect on tiles in light and dark mode. That belongs to the
  tile component in M3: a translucent surface plus a background blur, both
  added as tokens then. Check the contrast of text on the glass over
  whatever sits behind it.
- **Motion:** each animation now has its own settings in `motion.patterns`.
  - fade-in: 400ms → 550ms.
  - flip-up: longer (spring settling in about 0.6s rather than 0.4s, about
    0.9s in total), and it now turns around its middle like a sign flipping
    upright, not from the bottom edge like a pop-up book.
  - Stagger: 100ms → 150ms between items, so sequences feel slower overall.
  - slide-down and slide-in: unchanged (Ellie likes them).
  - New `dropdown` pattern for menu drawers such as the WORK menu: the
    drawer slides 48px down from behind the nav while invisible, and only
    starts fading in halfway through (`fadeStart: 0.5`), so it never shows
    over the nav text. Used by the nav component in M3.
  - Follow-up (same day): the dropdown fade felt slightly over-corrected,
    so it now starts a third of the way through (`fadeStart: 0.35`, was
    0.5). The drawer can overlap the nav text very slightly as it appears.

## 13. Layout grid and "DesignCeption" (3 Dec 2026)

- **DesignCeption:** Ellie's name for the idea of eventually making the
  style guide a public part of the site's showcase (the site showing how
  it's designed). For now `/styleguide` stays hidden; making it public is a
  later decision. Build it to a showcase standard with that in mind.
- **New layout grid tokens** (`layoutGrid` in `tokens/tokens.ts`). Values
  proposed by Claude; Ellie will tune them once pages are rebuilt (M4).

  | | Phone | Tablet | Desktop |
  | --- | --- | --- | --- |
  | Columns | 4 | 8 | 12 |
  | Gap between columns | 16px | 24px | 24px |
  | Gutter (space at the screen edge) | 20px | 32px | 64px |

  Content still stops at 996px wide; on wide screens the extra space goes
  into the gutters. Components use the `layout-grid` class and `col-span-*`.
  Names are our own (gutter = edge space, gap = between columns), not taken
  from the reference picture Ellie shared, which was for the visual style.
- The spacing section of `/styleguide` shows wireframe pages on a phone,
  tablet and desktop, drawn to scale from these tokens, with the columns
  tinted.

## 14. Action button colour and show-don't-tell (3 Dec 2026)

- **Ellie's general rule: show, don't tell** where it can be done
  elegantly (recorded in AGENTS.md). First example: the style guide's
  "Replay" text buttons are now solid play-icon buttons.
- **New colour role `action`** (plus `action-foreground` for the icon):
  light `orange-500` `#DA5E1B` (existing tin), dark `sage-500` `#647C73`
  (new tin). Icon on button: 3.7 light, 4.4 dark (needs 3); button on page:
  3.5 light, 3.9 dark. White *text* on the light orange would fail (needs
  4.5), so `action` is for icon-only buttons; buttons with words use
  `accent-strong`.
- **For M3:** the play button (no border, pill that hugs the icon, `action`
  colour, the lowest shadow (`shadow-low`) appearing on hover) is temporary and lives in
  `components/styleguide/motion-demo.tsx`. Fold it into the button
  component as the icon-only "action" variant, with a component token
  pointing at `action`, and replace the temporary one.
- **Naming rules** for tokens (primitive family + step, roles by job,
  component tokens from M3) are written at the top of `tokens/tokens.ts`.
- Follow-up (same day): the play button was too big. New `iconSize` token
  (`small`: 14px, used as `size-icon-small`), our own play icon
  (`components/icons/play-icon.tsx`) with only just-visible rounded
  corners and a triangle about 13px tall, and tighter side padding (button
  now about 46 × 30px). Ellie's Figma example was for the look, not the
  sizes.
- Follow-up: dropdown fade start moved again to 0.3 (Ellie, 3 Dec 2026).
- Follow-up: the play button darkens slightly on hover using a new
  **state layer** token (`stateLayers.hover`: black at 6% laid over the
  button's own colour), rather than a new hover colour. One overlay works
  on any colour, in both modes. Add the `state-layer` class; the overlay
  fades in (`fast`, `in-out`) instead of snapping. M3 buttons should use
  the same approach. Checked against WCAG 2.2 AA: hover changes have no
  contrast requirement; the focus ring is what must be clearly visible.
- Follow-up: buttons get their own hover shadow, `button-hover` (a
  component token): closer to the button than `low`, a little darker and
  crisper, fading in with the overlay. The play button has no shadow at
  rest.
