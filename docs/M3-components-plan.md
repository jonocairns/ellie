# M3 plan: component library

*Started 3 Dec 2026 at the end of the M2 session. Read this, then
`docs/M2-tokens-plan.md` sections 10 to 14 (Ellie's token decisions and
review notes), before building anything.*

## Where things stand

- **M2 is done and merged** (pull request #7): every design value is a token
  in `tokens/tokens.ts`, shown on the hidden `/styleguide`, with the token
  check and contrast tests running in `pnpm run ci`.
- **M3 part 1 is done and merged** (pull request #8, merged 4 Dec 2026):
  the navigation (tabs, WORK dropdown, phone and tablet menus), Ellie's
  new logo and favicon, Newsreader on heading-2 and heading-3, and the
  eyebrow text style. See the progress log below.
- **M3 part 2 is done and merged** (pull request #9, merged 11 Dec 2026):
  footer and back-to-top, the light/dark switch, the design system
  unhidden as "About this site".
- **M3 part 3 is done and merged** (pull request #11): the About this
  site navigation and the light/dark switch on
  `/design-system/components`. See the progress log.
- **M3 part 4 is done and merged** (pull request #12, 14 Dec 2026):
  one Button component (primary, action, quiet), pressed shadows,
  dark-mode page and shadow tweaks, the quiet hover pill, the LinkedIn
  icon, and the About this site sidebar regrouped. See the 14 Dec log.
- **M3 part 5 is done and merged** (pull request #13, 14 Dec 2026):
  contact buttons (outline variant), work card, border and press tokens,
  the nav's icon button folded into the shared button. See the 14 Dec log.
- **M3 part 6 is done and merged** (pull request #14, 15 Dec 2026):
  testimonial, copy tooltip on the contact buttons, form dropdown,
  light/dark captions, highlighted eyebrow. See the 15 Dec log.
- **M3 part 7 is done and merged** (pull request #15, 15 Dec 2026):
  review tidy-ups. See the 15 Dec log.
- **M3 part 8 is done and merged** (pull request #16, 16 Dec 2026): the
  tooltip rule, button states table, secondary button, library groups. See
  the 15 Dec log.
- **M3 part 9 is done and merged** (pull request #17, 16 Dec 2026):
  component library housekeeping, states tables everywhere, primary and
  secondary buttons restyled, one press reaction. See the 16 Dec log.
- **Next** (branch `rebuild/m3-page-hierarchy`): "Next session" below.
  Still to come in M3: case study section, image group, video.

## Next session (written 16 Dec 2026)

1. **Page hierarchy and the WORK dropdown first.** Ellie has ideas about
   the hierarchy and said "I am beginning to hate the dropdown under
   'work' now". Hear her ideas before suggesting any. Worth knowing:
   - Today WORK opens a drawer with the three case studies and Other
     Design Work (desktop: on hover; phone and tablet: in the menu).
   - The PRD keeps the live site's structure and its dropdown, but also
     adds a work index page, which the live site doesn't have. With that
     page, WORK could be an ordinary link. That's an option, not a
     decision.
   - A change here changes the PRD (sections 1, 5, 7 and 9 mention
     the structure or the dropdown). Ask Ellie to OK the wording; the master
     copy is in her Google Drive.
   - Prototype or screenshot first: it affects every page.
2. **Then the case study section.** Show `cs-live.png` and `cs-plan.png`
   again with a short reminder of what would change (log, "case study
   section, layouts compared"), as the hierarchy may change the answer.
   Prototype with her real content once she OKs a layout; nothing goes
   into the site until she approves the prototype.

Small things still open:

- Not tried on a real phone by Claude: the press looks and the tap circle.
- Should the style guide's layout grid drawings go in a layout dropdown
  like everything else? Ellie hasn't said.
- Should the work card example's "View case study" link say "Button
  text", like the other examples? Ellie hasn't said.
- The contact buttons example says "Hold a button, then tap the tooltip
  to copy." on desktop too, where you hover.

## What M3 delivers (PRD section 9)

Nav with the WORK dropdown, footer and back-to-top, buttons, cards,
testimonial, case study section, image group, video. Each one shown on
`/design-system/components` in all its states (normal, hover, keyboard focus, disabled
where relevant), in light and dark mode, at phone, tablet and desktop
sizes. Look and behaviour come from the live Framer site (earle.co.nz),
built only from tokens.

**Start with the nav and its WORK dropdown** (agreed with Ellie).

## How Ellie reviews (agreed 3 Dec 2026)

1. Build one component, or a small group, at a time.
2. Show it in the component library (`/design-system/components`). Paste the preview link (and the pull request
   link) and say what to look at. For quick back-and-forth, run the site
   locally (`nix develop -c pnpm dev`) and give her http://localhost:3000.
3. Ellie gives feedback in the chat: screenshots, quick Figma mock-ups or
   words. Tweak until she's happy, then move on.
4. When every component is done, mark the pull request ready. **Ellie
   merges it and writes the merge summary herself. Claude never merges.**

## Carried over from M2: must be done in M3

- **Buttons.** Fold the temporary play button
  (`components/design-system/motion-demo.tsx`, `ReplayButton`) into the button
  component as an icon-only "action" variant: no border, pill that hugs the
  icon, `action` colour, `size-icon-small` icon, `PlayIcon` from
  `components/icons/play-icon.tsx`. Then use it on the style guide.
- **Hover for all buttons:** the `state-layer` class (black overlay at 6%
  that fades in) plus the `button-hover` shadow, no shadow at rest. Don't
  add separate hover colours.
- **Disabled controls** use `opacity-disabled` (16%).
- **Buttons with words** use `accent-strong` (darker orange), not `action`:
  white text on the light-mode `action` orange fails contrast.
- **Tiles / cards:** a self-naming tile whose controls sit inside it (see
  the motion demo's `Tile`), plus Ellie's **glass effect**: she loves the
  header's frosted blur and wants it on tiles in light and dark mode. Add a
  translucent surface and a blur amount as tokens, and check text contrast
  on the glass.
- **Nav dropdown** uses the `dropdown` motion pattern (`data-dropdown` /
  `data-open`; slides from behind the nav text, fade starts at 0.3).
- **Focus states:** design a clearly visible keyboard focus state for every
  component and show it on `/design-system`. This is where accessibility should
  be prominent (WCAG 2.2 AA requires a visible focus indicator; hover
  changes have no contrast requirement).
- **Component tokens:** when a component needs its own value, add a
  component token that points at a role (naming rules at the top of
  `tokens/tokens.ts`).
- **Placeholder pages:** remove each file from the temporary exceptions list
  in `scripts/check-tokens.ts` as it's rebuilt (list must be empty by the
  end of M4).
- Jono's old components (`components/ui/button.tsx`, `card.tsx`,
  `sheet.tsx`, `components/layout/*`) use Tailwind classes that no longer
  exist. Rebuild them from tokens rather than patching.

## Still open (ask Ellie when relevant)

- **Living orange background (Ellie's idea, 15 Dec 2026; later, its own
  pull request):** a soft, blurred orange glow filling the screen behind
  every page, fixed while the page scrolls, slowly shifting as if
  breathing. It would also give the glass tiles something to frost.
  Needs: the asset or a design for the glow (none in the repo; Jono's old
  home page had two blurred orange circles that no longer render), a slow
  looping motion pattern with a reduced-motion version (still), and a
  contrast check of text over it.

- **Layout grid column tint in dark mode:** the orange tint on the style
  guide's grid drawings reads a bit brown on dark green. Not yet discussed.
- **Layout grid values** (4/8/12 columns, gaps 16/24/24px) are Claude's
  proposal; Ellie will tune them in M4 with real pages.
- **Type, spacing and breakpoints** are approved for now; Ellie will
  fine-tune them once pages are rebuilt (M4).
- **"DesignCeption":** Ellie's idea to eventually make `/styleguide` a
  public part of the showcase. It stays hidden for now; build it to a
  showcase standard.

## Progress log

### 4 Dec 2026: navigation (first component set)

Built from the live site's nav (screenshots taken at 1440, 1000 and 390px)
in our tokens, and shown on `/styleguide` under "Navigation".

- **Bar:** frosted glass (new `glass` tokens: page colour at 85% plus a
  16px blur), stays at the top. Tabs on the left, light/dark switch and
  logo on the right, like the live site.
- **Tabs:** HOME, WORK, BLOG in capitals, 20px semibold. Muted at rest;
  on hover the text darkens and the orange bar grows halfway; the current
  section has the full bar (`nav-indicator` component token, 3px wide).
- **WORK dropdown (desktop, 1200px and up):** opens on hover like the live
  site, and on click, Enter or Space; closes on Escape, a click outside or
  focus moving away. Orange drawer (`nav-menu` component token → 
  `accent-strong`) that slides out from behind the bar with the `dropdown`
  motion pattern. The current case study sits on the new `selected` state
  layer (black at 16%) and is bold.
- **Phone and tablet (below 1200px):** menu button that turns into an
  orange cross, and a drawer listing HOME, WORK with its case studies, and
  BLOG, as on the live site.
- **Logo:** the live site's "Ellie Earle" SVG, coloured with the `logo`
  component token (→ `accent`).
- **Contrast:** tested for text on the glass over the worst-case
  background, and for menu text on the selected layer, in both modes.
- **Questions for Ellie:** see the pull request (WORK menu label wording,
  how visitors reach the new work index page, spacing between tabs).

### 4 Dec 2026: Ellie's first nav review

- **WORK menu current page:** no darker pill (felt cluttered). A bar beside
  the label instead, like the main tabs, in the menu's text colour (cream
  in light mode, dark green in dark mode; `nav-menu-indicator`). Hover
  keeps its background. The `selected` state layer was removed. The phone
  menu uses the same bar (orange) for its current case study.
- **Previews were blank on Vercel:** the site's security rule
  (`frame-ancestors 'none'` in `proxy.ts`) blocked all framing. Now only
  `/styleguide/frames/*` may be framed, and only by the site itself.
- **Glass blur missing in production:** the build dropped the standard
  `backdrop-filter` line from the Tailwind plugin version of `.glass`. It
  now lives in `app/globals.css`. Tint lowered from 85% to 80% so the blur
  shows; contrast still passes the worst-case test.
- **New logo and favicon** from Ellie's files (`assets/brand/`): two-colour
  wordmark ("ellie" in the new `brand` role, "earle" in `accent`), a
  favicon that switches with the browser's light/dark setting
  (`app/icon.svg`), and a home-screen icon (`app/apple-icon.tsx`). Colours
  mapped to our palette, not the Framer hexes in the files.
- **Trial:** `heading-2` and `heading-3` now use Newsreader, medium weight.
  Ellie to compare with semibold in situ (frame page sample).
- **Open:** whether to keep the work index page (`/work`). Ellie leans to
  removing it; the Framer site dropped visitors into the latest case study.

### 4 Dec 2026: Ellie's second nav review (approved)

- **Headings:** Newsreader **medium** for `heading-2` and `heading-3`
  confirmed (semibold looked odd).
- **Eyebrow text style** (`type-eyebrow` + `text-eyebrow`): the small
  capitals label like "CASE STUDY 02". Rule: at most one per section, only
  when it adds something the title doesn't (overused, it reads as
  template filler). Jono's May pages still use hand-set versions; replace
  them deliberately in M4.
- **Nav answers:** "Other Design Work" everywhere. "All work" is the first
  item in the WORK drawer; clicking WORK while the drawer is open also
  goes there. The "← All work" back link on case studies is removed (it
  doubled up).
- **One line rule everywhere** (tabs, WORK drawer, phone menu): no
  background shading. Hover: line at half height and 50% strength
  (`opacity-indicator-hover`). Current page: full height, full strength.
- **Choosing a page in a drawer:** the line grows to full first (200ms),
  then the page changes and the drawer fades out over the new page
  (`useSelectThenNavigate`). Ellie approved the quick close fade: snappy,
  but the selection visibly lands.
- **Drawers are frosted glass** like the bar (orange drawer and its
  tokens removed). Ellie reviewed recorded clips in light and dark before
  this was applied. An outline around the desktop drawer was tried and
  dropped: the shadow alone separates it.
- **Working method (Ellie, 4 Dec 2026):** for global or behavioural
  changes, show a screenshot or a recorded clip first and apply after her
  OK. Clips are recorded locally with Playwright and converted with
  ffmpeg (`nix shell nixpkgs#ffmpeg`).
- **Phone and tablet menus (third round, approved from clips):**
  - The line rule is desktop only. In the phone and tablet menus there
    are no lines: the current page is orange, and a tapped item fades to
    orange (200ms) before the page changes.
  - Orange is `accent-strong`: the lighter orange in dark mode (Ellie's
    request), the stronger one in light mode, because the lighter one
    fails AA for text there (Ellie agreed).
  - Phone: the menu covers the screen below the bar to the bottom edge,
    square, no outline or shadow.
  - Tablet: the menu slides in from the left (`data-dropdown="side"`),
    full height, 320px wide (`nav-drawer` size token), same timing.
  - These menus use denser glass (`glass-dense`, 94%) so orange text
    passes AA over anything behind; a token test checks it.
  - WORK stays a heading in these menus, like the live site; All work
    is the first item under it.
- **Merged** by Ellie on 4 Dec 2026 (pull request #8).

### 8 Dec 2026: nav tweaks (separate pull request #10)

Ellie's requests, on branch `rebuild/m3-nav-tweaks`
(https://github.com/jonocairns/ellie/pull/10), approved from clips first:

- **Desktop WORK drawer on hover:** the chevron flips up straight away;
  the drawer slides out after a short beat (`dropdown.hoverDelay`,
  150ms). A quick pass over WORK flips the chevron but doesn't open the
  drawer. Click, Enter and Space still open it at once.
- **One sheet of glass:** while any menu drawer is open, the nav bar fades
  to the denser glass (`glass-dense`, 94%), in time with the drawer. The
  desktop WORK drawer uses the dense glass too, so bar and drawer match
  (before, both were 80% but the drawer's shadow made it look darker).
- **Slower phone and tablet drawer:** new `drawer` motion pattern
  (550ms, was 400ms). Closing, it slides back while fading instead of a
  quick fade. On phones it now drops its full height from behind the bar
  like a blind, visible all the way: the old 48px slide happened mostly
  while invisible, so on Ellie's phone it read as a plain fade.
- **Lines back on top-level items (phone and tablet):** correction to the
  4 Dec round. Only the case studies under WORK drop the vertical line
  (orange for current and tapped). HOME, WORK and BLOG keep the line,
  behaving as on desktop.
- **WORK is tappable on phone and tablet:** it goes to All work, the same
  as the All work item, so either tap gets there. (Replaces the 4 Dec
  "WORK stays a heading" rule.)

### 8 Dec 2026: footer and back-to-top (built, awaiting Ellie's review)

Built from the live site (screenshots at 1440, 1000 and 390px) and shown
on the design system (now `/design-system/components`, under
Organisms). **Swapped into every page on 8 Dec 2026** after Ellie
approved from screenshots and a clip; the new pieces live in
`components/footer/`, and Jono's old footer and button are deleted.

- **Footer:** the live site's pale band (`footer` → `surface-subtle`),
  centred permission/IP note and "© year Ellie Earle" in 12px
  (`x-small`), muted text (`footer-foreground`). Wording from the live
  site's 2026 version, kept in `lib/footer.ts`. Text is limited to the
  content width (996px) so it doesn't run in one 1300px line on desktop.
  Below desktop the footer has extra room at the bottom so the button
  never covers the text (it does on the live site).
- **Back-to-top:** 56px round icon-only action button (`back-to-top` →
  `action`: orange in light mode, sage in dark), a new full-width chevron
  icon at the new `large` icon size (24px). Hover: state layer plus
  `button-hover` shadow, no shadow at rest (M2 button rule). Focus: the
  standard ring. Sits in the bottom-right corner, the page gutter in from
  each edge. It's a link to `#top`, so the browser scrolls (smoothly unless
  reduced motion) and keyboard focus returns to the top.
- **New motion pattern `rise`:** the button rises 120px from below the
  screen edge as it fades in, once you've scrolled a full screen down, and
  sinks away near the top. Hidden, it can't be clicked or tabbed to.
- **Questions for Ellie:** see the pull request.

### 8 Dec 2026: design system unhidden, footer links

- **Renamed and unhidden:** the style guide is now the design system at
  `/design-system` (`/styleguide` redirects). Heading "Design system";
  the file-name note in the intro removed; the intro is a placeholder for
  Ellie to rewrite. Still `noindex` and out of the sitemap until launch
  (M7): decide then whether search engines should list it.
- **Footer links** (Ellie agreed, 8 Dec 2026): "Design system" and
  "Accessibility" above the permission note, on every page at every
  size; not in the main nav (WORK is full enough, and it's a different
  kind of thing from the case studies). Links come from `lib/footer.ts`.
- **Split in two** (Ellie, 8 Dec 2026): `/design-system` is an overview
  leading to the **style guide** (`/design-system/style-guide`: the
  tokens) and the **component library** (`/design-system/components`),
  grouped Atomic Design style: atoms, molecules, organisms, templates.
  Nav and footer are organisms. Empty groups have placeholder text.
  Builder's notes (file and class names) reworded for visitors.
- **Work page card:** a "Personal project" card linking to the design
  system at the end of `/work`; wording and look are placeholders.
- **Accessibility page:** a short placeholder at `/accessibility` so the
  footer link leads somewhere; `noindex` until Ellie writes the real
  statement.

### 11 Dec 2026: light/dark switch (Ellie's design)

- Ellie's own design (`assets/brand/Mode-switch-*.svg`) replaces the
  sun/moon button: a knob on a faint track (16%). Light mode: orange knob,
  white sun, on the right. Dark mode: white knob, dark green moon, on the
  left. Knob 24px, track 44px. New `brand-accent` role and `mode-switch-*`
  component tokens; contrast tested.
- Moved to the very top right, after the logo.
- Hover (mouse only) or keyboard focus shows a small label, "Switch to
  dark mode" / "Switch to light mode" (`tooltip` tokens). It hides on
  click until the pointer leaves.
- Click runs in two steps, not all at once (Ellie, from clips and her
  phone): the knob slides at once (150ms, eases out) while its icon fades
  from sun to moon or back, colours unchanged; a short beat (40ms); then
  the page, knob included, cross-fades (200ms) using the browser's view
  transitions. Tuned with Ellie on her phone: slide 250 → 200 → 150ms,
  beat 120 → 80 → 40ms, fade 250 → 200ms. A version with a separate icon step and longer beats
  felt laggy. `mode-switch` motion pattern. Reduced motion: instant.
- Settled (11 Dec 2026): only the icon changes during the slide; the
  knob's colour changes with the page.
- Not yet on `/design-system/components`.

### 11 Dec 2026: "About this site"

- **Footer:** one link, "About this site" (→ `/design-system`). The
  Accessibility link is gone; the statement will become part of About
  this site. The `/accessibility` placeholder page still exists, unlinked.
- **Header in that section** (`components/layout/header-parts.tsx`): the
  main navigation is replaced by "Back to portfolio": a small left
  chevron and capitals (new `tagline` type style) in the wordmark's
  colour, no circle, level with the logo's tagline. It returns to the
  last portfolio page visited (remembered for the browser session), or
  home. The logo gains "ABOUT THIS SITE" under the wordmark (Ellie's
  files in `assets/brand/logo-about-this-site-*.svg`; `logo-tagline` →
  `accent`, the same orange as "earle", so the logo barely changes
  between modes).
- **Links in that section** (Ellie, 11 Dec 2026): only the wordmark
  links home (the logo always goes home, from anywhere); "ABOUT THIS
  SITE" under it is plain text. The footer link there says "Back to
  portfolio", like the header, and goes to the same place.
- **Rule added to AGENTS.md:** Ellie's designs are visual references;
  build from existing tokens and components, and flag anything that
  would need a new token or component before adding it.
- **Pull request #9 made ready to merge** with the footer, back-to-top,
  switch and About this site work. Buttons and the remaining components
  move to a new branch and pull request.
- **Phone and tablet menus:** a tapped item turns orange at once and the
  drawer starts closing in the same moment (no wait); desktop keeps the
  200ms line beat. Wordmark stays the normal size, so
  the lockup is 32px tall on phone and tablet, 48px on desktop.

### 11 Dec 2026: About this site navigation (M3 part 3)

Ellie's design (Figma file "Ellie Earle UX portfolio", node 20:902),
second version. Code: `components/nav/about-site-nav.tsx`, pages and
sections in `lib/navigation.ts` (`aboutSiteNavigation`).

- **Layout:** a sidebar on tablet and desktop (320px, the existing
  `nav-drawer` width), stays in view while scrolling. On phones, a bar
  under the header ("STYLE GUIDE / Colour") with a menu button on the
  right; the menu drops down from behind it.
- **Content:** each page (Style guide, Component library) with its
  sections under it. Only the pages are pages; sections are jump links.
  The section you're reading is orange and follows the scroll; the
  current page has the nav's orange line (on phones, beside the bar's
  page name while the menu is open). Every item on one line; "Breakpoints
  and widths" shows as "Layout" in the nav. The open phone menu leaves
  out the current section (the bar names it). Accessibility left out
  until the statement exists; the placeholder `/accessibility` page was
  deleted.
- **Jumping to a section:** the browser's own smooth scroll, eased at
  both ends like back-to-top (Ellie: a fixed 400ms scroll was too fast
  and jarring). On phones it starts at once, behind the closing menu.
- **Colour:** new role `surface-contrast` (green-900 light, green-750
  dark; component token `section-nav`). Its contents use dark-mode
  colours in both modes (`dark` class), so contrast pairs on it have
  `textMode: "dark"`. Ellie's lighter dark-mode green (#3F5B57) failed
  contrast for grey and orange text.
- **Header in the section:** "About this site" (heading-3) on the left,
  linking to the overview, which is the section's main page; the plain
  logo on the right. The logo with "ABOUT THIS SITE", its files, the
  `logo-tagline` colour and the `tagline` text style were removed
  (unused). "Back to portfolio" moved to the bottom of the nav (x-small
  capitals, cream words, orange chevron).
- **Pages start with their first section:** the page name is a hidden
  heading (the nav shows it); the placeholder page intros went, and the
  "DESIGN SYSTEM" link above titles went (the header does that job).
- **Light/dark switch** shown under Atoms on `/design-system/components`.
- **Ellie's rule (11 Dec 2026):** when tidying, remove tokens,
  components and files that nothing uses any more.
- **Still Ellie's call** (11 Dec tokens): switch knob colours
  (`brand-accent` vs `accent`), merging the `track` and `disabled`
  opacities (both 16%), and the switch size (44px built; Figma shows
  32px).

### 14 Dec 2026: buttons (first draft, awaiting Ellie's review)

- **Live site** (screenshots at 1440, 1000 and 390px): four kinds of
  button. "View CV" (peach fill, navy 30px semibold words, 20px corners,
  62px tall; hover darker orange); the contact icons (50px orange outline
  circles that fill on hover); "VIEW CASE STUDY" with a chevron (no fill;
  hover turns the text brown); back to top (56px navy circle).
- **Draft** (`components/button/button.tsx`, on
  `/design-system/components` under Atoms): one button, three variants,
  existing tokens only. `primary` (words: `accent-strong`, body-large
  semibold, 20px corners, 62px tall); `action` (icon only, `action`
  colour; small = the play button, large = back to top); `quiet` (no
  fill, takes the surrounding text colour; e.g. "View case study" and the
  nav's menu button). Hover = state layer, plus the `button-hover` shadow
  on filled buttons; focus ring; disabled 16%. Not yet swapped into the
  site: the play button, back-to-top, nav icon buttons and Jono's old
  `components/ui/button.tsx` move over once Ellie approves.
- **Questions for Ellie:** contact icons (reuse `action`, or a new
  outline variant that fills on hover; either way a LinkedIn icon is
  needed, as our icon set has none); the state layer is black, so the
  quiet button's hover is invisible in dark mode (the nav menu button
  already has this).
- **Sidebar on short screens:** its contents are 780px tall; on a
  1366×768 laptop it has 688px, so "Back to portfolio" is below the
  fold. Suggested: pin "Back to portfolio" to the bottom of the sidebar
  and let only the page list scroll above it, fading out at the cut-off.

### 14 Dec 2026: Ellie's decisions, round 1

- **Play buttons only** (Ellie corrected: she meant the play button,
  not back to top): white with a dark green icon in dark mode, at 90% at
  rest (new per-mode token `modeOpacity.action-rest`, 1 in light mode;
  Ellie said 80 or 90%, shown both) and solid on hover, focus and click.
  They use new component colours `replay-button` (pointing at
  `brand-accent`, the switch knob's colours) on the small action button.
- **Back to top:** stays orange / sage (`action`), now 52px (20px icon +
  16px padding); the 24px `large` icon size and the `back-to-top` colour
  tokens were removed as unused. Back-to-top and play now use the shared
  `Button`.
- **Play buttons:** hidden while their example plays, then fade in
  (fade-in pattern) each time it ends; no disabled state on the site.
  The disabled look stays in the library.
- **"View case study" (quiet):** approved.
- **Switch:** knob colours as built (white knob in dark mode); track and
  disabled stay separate tokens, both 16%. Size (44 vs 32px) still open.
- **Sidebar:** "Back to portfolio" pinned to the bottom; the page list
  scrolls above it with a fade if needed. Ellie wants fewer items so
  nothing scrolls on desktop or tablet: options A (only the current page
  open), B (fewer, grouped style guide sections), C (both) shown.
- **Still open:** contact icons (A filled or B outline), dark-mode hover
  on quiet buttons, switch size, sidebar option.

### 14 Dec 2026: Ellie's decisions, round 2 (supersedes round 1 where they differ)

- **All action buttons** (back to top and play): white with a dark
  green icon in dark mode, 80% at rest (`modeOpacity.action-rest`), solid
  on hover, focus and press. `action` now equals the knob's old
  `brand-accent`, so `brand-accent` and the short-lived `replay-button`
  tokens were removed; the knob uses `action`.
- **Back to top: 46px** (14px arrow + 16px padding, existing tokens). A
  20px arrow would need a new size token; shown to Ellie, her call.
- **Pressed state** (new shadow token `pressed`, Ellie's rule): anything
  clickable with a shadow pulls the shadow in closer and darker on click
  or tap. Done for filled buttons, the switch knob and the design system
  link tiles; a "Pressed" column is in every state demo
  (`data-demo="pressed"`).
- **Sidebar, option C:** only the open page lists its sections (also in
  the phone menu); the style guide is grouped into five sections (Colour
  and contrast, Type, Space and layout, Corners and shadows, Motion), the
  old sections now sub-sections with their old anchors. Nothing scrolls
  at 1280×720; the pinned "Back to portfolio" and fade stay for safety.
- **Switch:** stays 44px.
- **Contact icons:** option A (filled action buttons, no new style);
  Ellie will supply a LinkedIn icon.
- **Still open:** dark-mode hover on quiet buttons (screenshot sent),
  14 vs 20px back-to-top arrow.

### 14 Dec 2026: Ellie's decisions, round 3

- **Back to top:** new component size `action-large` (46px) with the
  20px (medium) arrow centred.
- **Dark mode:** page background green-950 → green-900 (a touch
  lighter); `red-400` nudged to #E65A5A so destructive text stays AA on
  it. Every dark-mode shadow keeps the light-mode shapes in a darker,
  more solid black (including hover and pressed).
- **Quiet hover pill:** new per-mode `quietStateLayer` (`state-layer-quiet`
  class): black 6% in light mode, white 8% in dark mode (white 16%, Ellie's
  suggestion, would drop orange eyebrow text to 3.87:1, failing AA; 8%
  gives 5.09:1). Used by quiet buttons and nav icon buttons.
- **Contact icons:** Ellie's LinkedIn logo is `components/icons/linkedin-icon.tsx`
  (original in `assets/icons/`), shown as a large action button in the
  library. Asked her for email (and phone) in the same filled style.
- **Play buttons:** confirmed hidden while their example plays, fading in
  after; clip sent.

### 14 Dec 2026: round 4 (last before the pull request)

- Back to top is `floating`: `medium` shadow at rest, `high` on hover,
  `pressed` on click, in both modes (new Button option).
- Motion example tiles: `medium` shadow. Their wrapper now clips only
  sideways: clipping up and down too had hidden slide-down completely,
  so it never played (an older bug).

### 14 Dec 2026: round 5 (About this site layout)

- Inside About this site the sidebar runs the full height of the page;
  the footer is plain (divider above, no band colour, no link: the
  sidebar has "Back to portfolio") and centred under the page, beside
  the sidebar. The portfolio footer is hidden there (`OutsideAboutSite`).
- Every link to the section lands on the style guide, scrolled to the
  very top, with Style guide and Colour and contrast selected
  (`aboutSiteHref`; `ArriveAtTop`; the header link scrolls up if you're
  already there). The overview page is gone; `/design-system` redirects
  to the style guide.

### 14 Dec 2026: M3 part 5, contact buttons and nav tidy-up

- **Email and phone icons** from Ellie (`assets/icons/email.svg`,
  `phone.svg`; `components/icons/email-icon.tsx`, `phone-icon.tsx`). Each
  is centred in a square box so it sizes like the LinkedIn icon.
- **Live site contact icons:** 50px orange outline circles (2px) that fill
  on hover. Desktop: a row beside "View CV" across the right half;
  tablet: a row just after it (on the live site the row overlaps the next
  section, a bug); phone: a row under it, spread full width.
- **Nav icon button folded in:** `NavIconButton` is gone; the nav menu
  buttons are `Button variant="quiet" size="large"` (40px round). Quiet
  buttons no longer transition colour. Screenshots before and after are
  pixel-identical.
- **Outlined trial** (Ellie, from a local playground, nothing in the
  library changed yet): `action` colour (orange in light mode, white in
  dark), 2px outline, fades to filled over `duration.base` (400ms),
  shown on the dark green band (`surface-contrast`) as in her Figma,
  where it should sit on the page. Hover lift and press shadows are on
  but barely show on dark green (black shadows on a dark surface);
  stronger lift and a 95% press shrink were added to the playground for
  her to try. Open: outline thickness has no token (all borders are 1px).

### 14 Dec 2026: Ellie's round 2 on contact buttons and cards

- **Contact buttons (still in the playground):** light mode sits on the
  logo green (green-600, `primary` in light mode) with lighter orange
  (orange-400) buttons: outline at rest, filled on hover and press with
  a green-600 icon (4.54:1 both ways). Dark mode as before (white on the
  dark green band). Both the strong lift (`high` shadow) and a 95%
  shrink on press. To build: a 2px border width, a press scale and a
  band colour that is green-600 in light mode and green-750 in dark mode
  have no tokens yet; plus an outlined Button variant.
- **Cards (playground option D):** C's frosted glass, A's shadows (`low`
  at rest, `high` on hover, `pressed` on click), and a faint outline
  only while pressed (outline colour being chosen: `surface-subtle`,
  `muted` or `border`). Glass shows only over something colourful.
- **About this site headings:** section titles (e.g. "Colour and
  contrast") use the heading-1 style; sub-section titles (e.g. "Colour")
  are orange eyebrow capitals. Done in `components/design-system/section.tsx`.

### 14 Dec 2026: contact buttons and work card built (Ellie's round 3)

- **Border width tokens:** `borderWidth.thin` (1px, the plain `border`
  class: every existing divider and edge, no visible change) and
  `strong` (2px, the contact buttons' ring). No other widths exist.
- **Press shrink:** motion pattern `press` (95%, 200ms, out) and the
  `press-shrink` class, on things with an outline: the contact buttons
  and clickable cards (Ellie's choice; other buttons don't shrink).
- **Band colour:** role `surface-band` (green-600 light, green-750
  dark), component token `contact-band`. Its buttons use new roles
  `band-action` (orange-400 / white) and `band-action-foreground`
  (green-600). Unlike `surface-contrast`, the band's contents keep their
  own mode (the buttons differ by mode). Contrast tested.
- **Outline button variant** (`components/button/button.tsx`): only for
  the contact buttons. 2px ring, fades to filled over 400ms on hover,
  focus and press, `high` shadow on hover, `pressed` and shrink on click,
  no state layer.
- **Contact buttons** (`components/contact/contact-buttons.tsx`): LinkedIn,
  phone, email links. Hovering (mouse only) shows the details in the
  existing tooltip after its 200ms delay; on touch screens, holding for
  400ms (`duration.base`) shows it, and lifting the finger then doesn't
  follow the link. Details are in the library demo for now; the real
  band needs them in site settings (needs a phone field: a change to
  `keystatic.config.ts`, ask Ellie; the email and LinkedIn there are old
  placeholders).
- **Work card** (`components/card/work-card.tsx`): whole card is one
  link; glass, `low` shadow lifting to `high`, pressed shadow, shrink and
  a faint `card-pressed-outline` (→ `surface-subtle`) edge while pressed.
- Both are under Molecules on `/design-system/components`. The trial
  playgrounds were local only and are deleted.

### 14 Dec 2026: Ellie's review of pull request #13

- **Back to top** shrinks to 95% and sinks to the `pressed` shadow when
  pressed, in both modes. Pressing now snaps down at once (it used to
  fade over 200ms, so a quick click never showed it) and eases back on
  release; this applies to everything with `press-shrink`.
- **Pages open at the very top:** `ArriveAtTop` now runs on every page
  (it was About this site only); Next.js stopped a header's height
  short. The browser's back and forward buttons still return to where
  you were.
- **Tooltips:** hover labels only at desktop width with a mouse, after
  the base duration (400ms, was 200ms; the light/dark switch label too).
  Below desktop (or on any touch screen) holding a contact button for
  400ms shows its label, and letting go after a hold doesn't follow the
  link. Links always act on release (browser behaviour). Tablet and
  phone previews added to the contact buttons demo.
- **"Type" is now "Typography"** (style guide heading and nav). The
  link address stays `#type` so old links work.
- **About this site phone menu:** pages in the sidebar's fixed order
  (style guide, then component library); each page's section list opens
  and closes with the dropdown motion pattern (new `expand-rows` class),
  in the sidebar too. After choosing another page the menu stays open
  for the switch, then closes. The bar always shows the orange line.
- **Flagged for later (Ellie):** the button states table in the
  component library feels chunky and scrolls sideways on smaller
  screens. Suggestions sent; not changed.

### 14 Dec 2026: Ellie's second review of pull request #13

- **Tooltips on the preview:** hover and hold both work in a test
  browser on the preview. Hover labels now check `any-hover` (any
  pointer that can hover) instead of the main pointer, since a
  touchscreen laptop with a mouse reports touch as its main pointer and
  got neither. Safari's own no-selection setting added for the hold.
  Ellie asked about 500ms: not a token (200/400/600), so it's still
  400ms until she decides.
- **Button states (option A):** one example of each button, light and
  dark side by side, and a state picker (Rest, Hover, Pressed, Focus,
  Disabled) in the nav tab style. Rest is live.
- **Sections** on the design system pages: 96px apart on desktop (64px
  below), with a `strong` divider.
- **Phone menu bar:** when the menu opens, the page title fades out and
  "Back to portfolio" fades in in its place (`fade-swap`, drawer
  timing); it's no longer at the bottom of the menu.

### 14 Dec 2026: Ellie's third review of pull request #13

- **Tooltips:** hover labels at any window size with a mouse or
  trackpad (`any-hover`); touch screens use a hold, now with touch
  events (an iPhone cancels pointer events when its magnifier starts).
  The label stays after you let go, until the next touch. The magnifier
  is allowed (Ellie: sliding over the label magnifies it); only the link
  preview menu is switched off.
- **About this site layout (Ellie's Figma, node 20-902):** "Back to
  portfolio" is in the header's start on every screen size, as the
  quiet small button with its chevron first (no new variant: the icon
  goes either side). "About this site" heads the sidebar, and fades in
  beside the X in the phone bar when the menu opens.

### 15 Dec 2026: M3 part 6, testimonial and contact copy

- **Testimonial** (`components/testimonial/testimonial.tsx`; Ellie chose
  option C from a local playground): the quote first (body-large, main
  text colour, curly quotes), then name and role (small; name semibold,
  role muted), on a frosted glass tile like the work card with the `low`
  shadow. Not a link, so no hover or press states. `TestimonialGrid`:
  one column on phones, two on tablets, three on desktops, tiles packed
  top to bottom. Reads the existing testimonials content collection.
  Under Molecules, light and dark, plus desktop, tablet and phone
  previews (`/design-system/frames/testimonials`).
- **Contact buttons: hold to copy** (Ellie, replacing the hold-to-show
  label): resting the mouse, or holding a finger, for `duration.slow`
  (600ms) shows the detail with Lucide's copy icon; a click or release
  after that copies it (LinkedIn copies its address) instead of following
  the link, and the label says "Copied to clipboard" for the new
  `motion.linger` (1500ms), then fades. A quicker click or tap follows
  the link. Keyboard: focus shows the detail, Enter follows the link.
  Copying works on release because browsers allow it straight after a
  click, tap or release. Still to check on Ellie's iPhone (the magnifier
  can cancel a long touch).
- **Contact details in site settings:** new `contactPhone` field in
  `keystatic.config.ts` (Ellie approved); real email, phone and LinkedIn
  in `content/settings/site/index.json`; `getContactDetails()` in
  `lib/content.ts`. The temporary `lib/contact.ts` is deleted.
- **State dropdown** (`components/design-system/state-picker.tsx`): the
  browser's own dropdown in place of the row of tabs (Ellie: cleaner), on
  the buttons, contact buttons (adds "Copied") and work card demos.
- **Back to top on phones:** 56px (`action-xlarge`) with a 24px arrow
  (`iconSize.large`), the same ratio as 46/20, and spacing 8 in from the
  edges (the larger of that and the gutter, so tablet and desktop are
  unchanged).
- **About this site footer:** "Back to portfolio" link at the top (the
  footer link style, to the last portfolio page); the permission note is
  replaced by what the site is built with (`footerContent.madeWith`,
  placeholder wording for Ellie).
- **Ellie's rule (15 Dec 2026):** if a library or ready-made asset
  covers something, use it rather than making a custom one, unless it's
  broken or clearly worse.
- **Second round (Ellie's review, 15 Dec 2026):**
  - *Copy tooltip* replaces hold to copy. The button always follows its
    link. Resting the mouse (`motion.tooltip.hover`, 600ms) or holding a
    finger (`motion.tooltip.hold`, 800ms) opens a tooltip under it with the
    detail and a smaller copy icon (`iconSize.x-small`, 12px). The tooltip
    is its own button: clicking or tapping it copies, then it says
    "Copied to clipboard" for `motion.linger`. After the mouse or finger
    leaves, it stays `motion.tooltip.stay` (3000ms) to be clicked. Keyboard:
    Tab to the button shows it, Tab again reaches it, Enter copies,
    Escape closes. Open, the tooltip is 80% solid (`opacity.tooltip-rest`); with
    the mouse or keyboard on it, it goes solid, semibold, and the copy
    icon grows from x-small to small. Only one tooltip is open at a time
    (opening one fades out the other), with mouse or touch. Contact demo
    has a "Tooltip hover" state. Ellie may make this a pattern for other buttons;
    tokens to revisit with her once she's tried it.
  - *Form dropdown* (`components/select/select.tsx`, Radix Select) from
    her Figma: visible label, small outlined box, choice in orange. In
    the component library under Atoms, and used as the state picker on
    every demo (`state-picker.tsx` deleted). The mock WORK menu in the
    style guide's motion section is gone; the `dropdown` motion pattern
    stays (the nav uses it) and is labelled as the nav menus' pattern.
  - *Light/dark captions*: every light and dark pair uses
    `components/design-system/mode-pair.tsx`, captioned with a sun or
    moon and "Light mode" / "Dark mode" under each.
  - *Text sizes and eyebrow* (her Figma): section intros body-large,
    sub-section intros the new `body-small` step (16px on every screen,
    new `light` weight 300; Ellie chose this over 14px). New `Eyebrow`
    component with an optional `highlight` style (an orange block:
    `accent-strong` with its foreground, so light text in light mode and
    dark text in dark mode; new `eyebrow-highlight` colour tokens), used on the design system's
    topic titles; both styles shown in the style guide. Ellie decides at
    the end whether the highlight goes everywhere.
  - *About this site nav*: every page lists its sections all the time
    (no opening and closing animation; `expand-rows` removed).
  - *Background idea*: Ellie is happy for a fresh take on the blurred
    orange background, ideally live vector shapes (very light on the
    computer), not a looping video.

### 15 Dec 2026: M3 part 7, review tidy-ups

- **Dropdown:** text up to body size (label, box and list), box padding
  spacing 3. The focus ring shows for the keyboard only: after a
  choice with a mouse or finger, Radix puts focus back on the box and
  browsers treat that as keyboard focus, so the ring is hidden until a
  key is pressed or focus leaves.
- **Contact buttons:** 56px (`action-xlarge`) with 24px icons below
  desktop width, the phone back-to-top size; 46px on desktop.
- **Highlighted eyebrow:** bold in dark mode (dark text on a light block
  looked thinner than light on dark).
- **Tile labels as watermarks:** light/dark labels sit inside each tile,
  bottom right, in the tile's text colour at the new `opacity.watermark`
  (70%), tested AA on the page colour and the contact band. Device
  previews have a strip inside the tile: device icon (Lucide phone,
  tablet, monitor) and width bottom left, the mode it's showing bottom
  right.

- **Second round (Ellie, 15 Dec 2026):**
  - *Dropdown:* tick on the right, x-small, centred under the chevron;
    the box is as wide as the longest option (all options stacked
    invisibly in it) and the list matches it. The highlighted option has
    a tint with a mouse and the standard focus ring with the keyboard
    (no fine outline). With a mouse it opens on hover after the nav's
    `hoverDelay` and closes when the mouse is off the box and list.
  - *Device previews* are never wider than their device (plus border).
  - *Light/dark switch tiles:* the four states in a centred 2 × 2 grid,
    so each label has room on its left. Dropdown value text left-aligned
    with the options (buttons centre text by default).
  - *Hold tooltips* (`components/tooltip/use-tooltip.ts`) shared by the contact
    buttons and the light/dark switch: one open at a time, slid sideways
    to stay 16px (spacing 4) inside the screen, spacing 1 below the
    control after a hover and spacing 4 after a hold (clear of the
    finger; Ellie found spacing 8 too far). The switch on touch: hold, let go, tap "Switch to dark
    mode" (with the moon) to switch; a plain tap still switches.
  - *Fixed a regression from part 6:* the switch's label hadn't been
    showing on keyboard focus or in its frozen demo states (a CSS rule
    went missing in the copy tooltip rewrite). Restored.

### 15 Dec 2026: M3 part 8, the tooltip rule

- **Rule:** controls whose look doesn't say what they do (icons, the
  logo) get a tooltip; buttons with words, and menus that open on hover,
  don't. Ellie agreed the limit.
- **`Tooltip`** (`components/tooltip/tooltip.tsx`, timing in
  `use-tooltip.ts`) wraps one control. Clicking the tooltip clicks the
  control, unless it has its own job (`onActivate`, the contact buttons'
  copy). `side="top"` near the bottom of the screen; `align="start"` on
  the left. Same-job tooltips are skipped by Tab and hidden from screen
  readers (the control's aria-label says it already).
- **Applied to:** logo ("Return to home"), both menu buttons ("Open
  menu" / "Close menu"), back to top ("Jump to top"), light/dark switch
  ("Switch to dark mode" + icon), contact buttons, motion replay
  buttons ("Replay").
- **Fixes the switch:** its desktop label was a plain hover label that
  vanished when the mouse moved onto it; it's now a normal tooltip.
- **Design system:** frozen component demos no longer show tooltips; the
  style guide has a new Behaviour section, "Tooltips": the rule, examples
  in light and dark, and phone and tablet previews
  (`/design-system/frames/tooltips`).

**Ellie's review, same day (same pull request):**

- **Tooltip examples** sit on the side of the page they have on the site:
  across the page on desktop, two stacked sides on tablet, one list on
  phones. Contact and replay tooltips now line up left on the site too. No
  band behind the "Copied to clipboard" example.
- **Library regrouped** from atoms/molecules/organisms to Buttons, Form
  fields and dropdowns, Cards, Navigation, Page templates.
- **Button states table:** types down, states across, in the site's
  mode, as three-quarter-size pictures that can't be hovered, with each
  real height. Live, real-size buttons underneath in both modes.
  Replaces the separate light/dark switch and contact state demos.
- **New `secondary` button:** outlined, fills on hover, focus and press.
  Same size and colours as primary; no new tokens.
- **One quiet style:** small capitals in the text colour with an orange
  chevron (the Back to portfolio look), so "View case study" on the work
  card changed to match.

**States table layout (Ellie's design, approved from a prototype after
several rounds, same pull request):** `components/design-system/state-table.tsx`.

- Types in their own tinted column on the left, which stays put while the
  states slide behind it. Plain state names on top, fine lines between
  rows. The same look at every width.
- The full table shows where every state fits. Otherwise, as many states
  as fit, never fewer than two, worked out from the longest button, not
  from set widths. Type names wrap before states get squeezed: there's
  always at least 16px between two states, and the pictures shrink on
  narrow phones to keep it.
- On phones the table runs edge to edge. While there's more to see, the
  right edge fades slightly, a chevron hints, and a progress bar sits
  along the bottom of the screen.
- One swipe (anywhere on the table, short flicks included), chevron tap
  or arrow key moves exactly one state.
- New `tint` colour and opacity: the existing `sage-500` at 10%, because
  the palette has no very light green. Contrast is tested in both modes.
- Tried and dropped: orange or white labels under the buttons, dark
  full-width bars, striped rows.
- **After Ellie tried it on a phone (16 Dec 2026):** swipes worked but
  felt finicky. Now the table carries on at the finger's speed and eases
  to a stop; past either end the states give a little and spring back;
  the state names stay at the top of the screen, under the site's bars,
  until the whole table has gone by (at every width).
- **Known, not fixed:** at 320px wide the About this site header is 38px
  too wide ("Back to portfolio" + logo + switch). For M6's device checks,
  unless Ellie wants it sooner.

### 16 Dec 2026: case study section, layouts compared (nothing built yet)

The three live case studies have 11 sections in five layouts:

1. Results, then picture: House of Travel 1 and 2.
2. Picture, then results: House of Travel 3, Southern Cross 2 to 4, Be
   Intent 2 and 3.
3. No picture: Southern Cross 1.
4. Picture left, everything else right: Be Intent 1.
5. Text across the top, picture beside results: Be Intent 4.

The order also differs between desktop and phone in some sections.

**Suggested to Ellie, NOT yet approved** (ask before building): one
section component with two layouts.

- *Stacked* (covers 1, 2, 3): title beside text on desktop, then picture,
  caption, "What was achieved". Picture and caption optional.
- *Side by side* (covers 4, 5): picture on the left, the rest on the
  right, for tall pictures such as phone screens.
- On phones both use one order: title, text, picture, caption, results.
- Picture before results, because most sections already do it and people
  see the work before what it achieved.

**Once approved:** a prototype with Ellie's real content (phone, tablet,
desktop; light and dark) for approval, then the real component, shown in
the component library. Map to existing tokens; flag anything missing.

Pictures, on Ellie's PC only (not in git):
`_build/source-assets/case-study-section/`. `cs-live.png` compares the
layouts, `cs-plan.png` is the suggestion, the rest are full pages of the
live case studies at 390, 810 and 1440px (`hot`, `sx`, `bi`), with
positions and text sizes in `data.json`.

Jono's `components/case-study/shell.tsx` and `artifact-frame.tsx` are
placeholder designs: replace them, don't build on them.

### 16 Dec 2026: component library housekeeping (M3 part 9)

Asked for by Ellie before the case study section. Reviewed and
merged the same day (pull request #17).

- **One states table everywhere:** the dropdown, work card and nav now use
  the buttons' states table; the state dropdowns are gone. At least two
  states always show. The live, real-size example sits under the table in
  the same panel. Back to top's states were already in the buttons table
  (Floating icon), so the footer no longer repeats them.
- **Light/dark switch in every example panel** (`example-panel.tsx`), where
  the "Light mode" watermark was, instead of two copies of everything. It
  flips that panel only; the header's switch sets the page and brings
  every panel along. Device previews follow their own panel
  (`frame-mode.tsx`). Style guide too. The contrast table still shows both
  modes, because comparing them is its job.
- **Page headings:** "Component library" / "Style guide" on the same line
  as "About this site"; each topic headed "BUTTONS / TYPES AND STATES"
  (green, then the orange block); the big section titles are gone. Green
  can't be read on the dark green page, so it's the logo's white in dark
  mode (`brand`). Phones: only the orange topic, as the bar names the rest.
- **One layout example, not three (Ellie's second idea, same day):** the
  contact buttons, work cards, testimonials, header, footer and tooltips each
  show one layout, opening in the one for your screen, with a "Select
  layout width" dropdown (device icon plus the breakpoint range) for the
  others (`layout-preview.tsx`). States still sit side by side, because
  comparing them is the point; layouts don't need comparing.
- **New work card layout example**: two across on desktop, one below.
- **Dropdown:** options can have icons. It no longer opens by itself when
  the page scrolls it under a still mouse.
- The `watermark` opacity token is gone (nothing used it any more). The
  style guide's layout grid drawings still show all three sizes together:
  they explain the columns by comparing them.
- **Descriptors instead of real content in the examples** (Ellie's third
  round): "Button text", "Label" / "Option 1", "Company name", "Quote
  text", a picture placeholder. `components/design-system/samples.ts`.
- **States table controls:** the old chevron vanished at the far right,
  leaving mouse users stuck. Now there's a chevron each way that greys out
  instead of vanishing, and at the far end a double one, lined up with the
  type names, that goes back to the start. Same on every screen size, with
  tooltips, and reachable by keyboard.
- **Fixed:** back to top jumped 15px while the form dropdown was open
  (Radix hides the scrollbar), and the states table's progress bar stopped
  short of the right edge at the far end.
- **Form dropdown** (Ellie, 16 Dec): text in the box and list is 14px
  (was 18px on desktop, 16px on phones); unselected options are light, the
  chosen one stays semibold. The states table also shows the list:
  selected, item hover, item focus, opens up. Those are still pictures
  drawn with the real list's styles (`demo` in `select.tsx`), so they
  can't open off screen. Fixed: the focus ring was cut off at the list's
  sides. Radix picks up or down from the room on screen when it
  opens; the chevron points down, and flips up while the list is open
  above the box (it reads Radix's answer, it doesn't predict it).
- **Pointers in the states tables** (Ellie, 16 Dec): a hand (Ellie's
  classic pixel shape) on hover and pressed (the arrow went the same day), pink for a finger,
  right on the thing, the cursors at real cursor size. `state-pointer.tsx`, shapes in
  `public/assets/pointers.svg`; `StateTable` adds them by the column's
  name. The cursors have big, sharp pixels and the same colours in both
  modes, so they can't be taken for the site's own icons. The
  fingerprint is drawn from Ellie's second example, in hot pink
  (`press-marker`, lighter in dark mode), mirrored and leaning left like a
  right thumb. It's only for a hold: cut out of a lightly frosted circle
  (`pointer-cutout.svg`), so the thing underneath shows through the lines.
  A quick tap is a smaller, see-through pink circle with an outline, so
  small icons stay visible. They're unlike anything on the site on
  purpose: never use them there.
- **Tooltips folded into Buttons** (Ellie, 16 Dec): a pattern belongs with
  its component, so the style guide's Behaviour section and its example
  page are gone. The buttons table has every state, tooltips included, and
  the rules are under it. Its layout dropdown sets the states (order
  below). The live buttons under the table are gone
  too. "Tip" is now "tooltip" everywhere, code included (older entries in
  this log were renamed with it).
- **Two button tables** (Ellie, 16 Dec): labelled buttons (words) and icon
  buttons (symbols, plus the logo and the light/dark switch), so the first
  has no tooltip columns. The tooltip rules sit under the icon table.
- **One press reaction** (Ellie, 16 Dec): every button, tooltip and card;
  the rule is in AGENTS.md. New tokens: the `pressed` state layers. Hover
  looks only apply where there's a mouse, so they don't stick after a tap.
- **Primary and secondary restyled** (Ellie, 16 Dec). Light mode: medium
  text, semibold pressed; hover a step darker, pressed two. Dark mode:
  semibold, bold pressed; hover lighter, pressed darker. Secondary is the
  logo green (white in dark mode, pressed pale green), with a 2.5px outline
  to match its words. Focus and disabled stay semibold. All from existing
  tokens (`button-words`, `button-secondary` in `app/globals.css`).
- **Icon table order** (Ellie, 16 Dec): rest, hovered, tooltip hovered,
  tooltip pressed, feedback text, button pressed, button focused,
  disabled; for fingers rest, tapped, tapped & held, tooltip tapped,
  feedback text, disabled. Feedback text has no hand or finger on it, and
  says "No feedback text" for tooltips without a message.
- **Copy tooltips** start with the copy icon, and keep it, bold, for "Copied to
  clipboard" (`iconFirst` on `Tooltip`).
- **Fact lists** (motion, breakpoints, tooltips) share `FactList`: 16px, names
  in bold, descriptions light and muted like the body text around them.
- Ellie OK'd: only the orange topic on phones, and white section names in
  dark mode. Titles are in sentence case.
- New tokens: the fingerprint pinks (`press-marker`) and the `pressed`
  state layers. `brand` is now tested at the stricter contrast for text.

## Content reminders (for the content pass, M5)

- **Case study wording differs by screen size on the live site** (found
  16 Dec 2026): Southern Cross "Procedure Checker" and House of Travel
  "Tripbuilder Checkout API" say different things on phones and desktop.
  Ask Ellie which version is right.
- **Testimonial wording:** one version used for now; remind Ellie to
  check them all in the content pass (15 Dec 2026).
- **Testimonials:** the repo has 4 (Alex, Charlotte, Manish, Ning) in
  May wording; the live site has 8. Migrate all 8 from the live site's
  desktop version. Fiona's still says "[Department Name]": ask Ellie.

- **House of Travel, "Building reusable design systems":** add a line at
  the end of the section, e.g. "Curious how I approach this? See the
  system behind this site.", linking to `/design-system` (Ellie, 8 Dec
  2026). The case study paragraphs can't hold links yet; adding link
  support means changing the content model in `keystatic.config.ts`
  (ask Ellie first). A comment marks the spot in
  `content/case-studies/house-of-travel.mdoc`; saving the case study in
  the content editor would remove it, so this list is the reliable copy.
- **Design system intros:** rewrite the placeholder intros on the
  style guide and component library pages (the overview page was folded
  into the style guide on 14 Dec 2026), and the placeholder
  text for atoms, molecules and templates, in Ellie's words.
- **Work page design system card:** write its line (and choose its
  heading; "Personal project" is a placeholder).
- **Accessibility statement:** write it (PRD: standard met, how it's
  tested, known issues), as a page in About this site, and add it to
  `aboutSiteNavigation`.
