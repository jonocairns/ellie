# AGENTS.md

The role of this file is to describe common mistakes and confusion points that agents might encounter on this project. If you ever encounter something in the project that surprises you, please alert the developer working with you and indicate that this is the case in the AGENTS.md file to help prevent future agents from having the same issue.

## Start here

This project is a rebuild of Ellie Earle's portfolio (earle.co.nz, currently in
Framer). Before touching anything, read:

1. `docs/HANDOVER.md`: what's going on, how to work with Ellie, milestones M1
   and M2 in detail.
2. `docs/PRD.md`: the plan, the decisions and the milestones.

**Current status (16 Dec 2026, end of day): M2 done; M3 parts 1 to 9
merged (part 9, pull request #17: component library housekeeping, button
restyle, one press reaction). Next, on `rebuild/m3-page-hierarchy`: hear
Ellie's ideas about the page hierarchy and the dropdown under WORK, then
the case study section (layouts compared, two suggested, waiting for
her OK). Still to come in M3: image group, video.**
Also read `docs/M3-components-plan.md` (where M3 stands, how Ellie
reviews, what carries over from M2, and the progress log).

Both are copies. The master versions live in Ellie's Google Drive (see
`docs/HANDOVER.md` section 1a); if they seem out of date, ask Ellie.

The current pages and content are Jono's May 2026 build: keep the technical
setup, replace the design and content. These docs are **superseded, do not
follow them**: `docs/portfolio-website-prd.md`, `docs/design.md`,
`docs/portfolio-website-technical-plan.md`, `docs/launch-review.md`,
`docs/implementation-slices/*`.

## How to talk to Ellie (read before writing anything to her)

Ellie is a UX/product designer, not an engineer. She's keen to learn and picks
things up quickly, but she doesn't know most coding jargon yet. On 3 Dec 2026
she said earlier sessions spoke to her as if she knew more about code and the
build process than she does. So:

- Write in plain words. Even short phrases count as jargon: "synced main"
  was one she flagged.
- **Mark every jargon term (added 3 Dec 2026, Ellie's rule).** She's happy to
  learn the real terms gradually, but needs to know what they mean first.
  Every time you use a technical term or expression in a message to her,
  bold it and add a numbered footnote marker, e.g. **branch**[^1], and
  explain each numbered term in one or two plain sentences under a
  "Terms used" list at the end of the message. Do this in every message,
  even for terms explained in earlier messages.
- **Keep her glossary up to date.** Her glossary is the Google Doc
  "Ellie's coding glossary" in Drive, in `03 Portfolio and CV work/01 Current
  website project/Resource docs for Ellie/`. When you footnote a term that
  isn't in it yet, add it (plain definition plus an everyday analogy) using
  the Google Docs tools, and tell her you did. A copy lives in
  `docs/glossary.md` (added 3 Dec 2026); add the term there too so the
  two match.
- Use analogies from design and everyday life to explain concepts (for
  example: tokens are a paint chart; a branch is a copy of the document to
  draft in; a pull request is asking for a review before the copy replaces
  the original; CI is a checklist that runs itself).
- Say what you're doing, why it matters, and briefly how, not just the
  result. She wants to understand the concepts, not every line.
- Don't drop file paths, command output or code into the explanation unless
  it helps her decide something; put them in a short technical note in the pull request instead.
- **Use what exists (Ellie's rule, 15 Dec 2026).** If a library or
  ready-made asset already covers something (an icon in Lucide, the
  browser's own dropdown), use it rather than making a custom one,
  unless it's broken or clearly worse.
- **Show, don't tell (Ellie's general rule, 3 Dec 2026).** In anything you
  design or build for her, prefer showing over telling wherever it can be
  done elegantly: an icon instead of a word on a button (a play icon, not
  "Replay"), a drawing instead of a paragraph, a live example instead of
  a description. Keep an accessible name (aria-label) on icon-only controls.
- **No clutter in designs: say it once (Ellie's rule, 3 Dec 2026).** Ellie
  strongly dislikes unnecessary content in her designs; she's working on
  making her design and thinking more straightforward. Never repeat what's
  already visible (e.g. a title above a tile that already names itself),
  put controls inside the thing they act on, and cut descriptions that
  restate the obvious. This rule is for the site's designs only: in
  conversation, it's fine (and helpful) to repeat things or explain them
  more than one way.
- **The tooltip rule (Ellie, 15 Dec 2026).** Every control whose look
  doesn't say what it does (icon-only buttons, the logo) gets a tooltip that
  does, e.g. "Open menu": wrap it in `Tooltip` (`components/tooltip/`).
  Hover, finger hold or Tab shows it; clicking the tooltip does the same as
  the control. Buttons with words, and menus that open on hover, don't
  get one. Every state is in the icon buttons table, with the rules under it. Say "tooltip", never "tip" (16 Dec 2026). Tooltips line up with the button's left edge on the
  left of the page (`align="start"`), its right edge on the right.
- **Patterns sit with their component (Ellie, 16 Dec 2026).** Rules for
  how something behaves go beside the component they're about, not in a
  separate behaviour or pattern section. No live copies under a states
  table that already shows every state.
- **Every press reacts the same way (Ellie, 16 Dec 2026).** Any button,
  tooltip or clickable card, with a mouse or a finger: it shrinks to 95%,
  darkens a little and its shadow gets closer and sharper. Words go a
  real font weight up (never a text outline: it blurs), with the letter
  spacing tightened so nothing jumps; a bare icon's lines go bolder on hover, and its circle shows only
  while pressed. Use `press-shrink`, `state-layer` and `press:` classes,
  never `active:` (phones need `data-pressed`, see `touch-press.tsx`).
- **Component library groups (Ellie, 15 Dec 2026).** By what things are:
  Buttons, Form fields and dropdowns, Cards, Navigation, Page templates.
  Not atoms/molecules/organisms. Buttons have two states
  tables (Ellie, 16 Dec 2026): labelled buttons (words) and icon buttons
  (with tooltips). A new button type or state goes in one of them
  (`button-demo.tsx`, laid out by `state-table.tsx`), not a panel of its own.
- **Every example works the same way (Ellie, 16 Dec 2026).** Anything
  with states shows them side by side in the states table
  (`state-table.tsx`), never behind a dropdown, and never fewer than two
  at once. Every example sits in an `ExamplePanel`, which has its own
  light/dark switch; don't lay light and dark out side by side (the
  contrast table is the one exception: comparing is its job). The table puts
  a hand cursor on "Hover" and "Pressed" columns (no arrow);
  a tap is a small see-through pink circle, a hold a bigger one with a
  fingerprint. They're overlays, never like the site's
  icons. With a layout dropdown, show only that device's states (no hover
  on tablet or phone). Anything
  whose layout or states change with the screen has one example, not three:
  `LayoutPreview` (a page) or `LayoutPanel` (anything else) opens in the layout of the visitor's own screen, with a
  "Select layout width" dropdown for the others.
- **Examples use descriptors, not real content (Ellie, 16 Dec 2026).**
  Text in component library examples says what it is: "Button text",
  "Label", "Option 1", "Company name", "Quote text". Shared stand-ins are
  in `components/design-system/samples.ts`. Exception: things whose
  content is the component (the site's own header, footer and contact
  buttons, and tooltips).
- **Never a dead end (Ellie, 16 Dec 2026).** Anything that moves sideways
  has visible controls both ways; one with nowhere to go greys out but
  stays.
- **Design system headings (Ellie, 16 Dec 2026).** The page's name
  (`PageTitle`) lines up with "About this site"; every topic is headed
  "SECTION / TOPIC" (`SubSection`). On phones the bar under the header
  names the page and section, so only the topic shows.
- **Always paste the pull request link.** Whenever there's a pull request
  for Ellie to review, put its link directly in your message, every time,
  even if you pasted the same link earlier in the conversation.
- **Units: always px** (decided 3 Dec 2026). Talk about sizes in pixels,
  the unit Figma and the web both use; never pt (a print unit: 14pt is about
  18.7px). If Ellie says pt, she means px. The code stores rem (px ÷ 16)
  for accessibility, but docs and conversations use px.
- She's a designer: show values side by side (live site vs proposed), give
  previews and screenshots, and say what to look at.

## Running on Ellie's Windows PC (WSL)

Everything lives inside Ubuntu (WSL) on Ellie's PC, not on Windows. Don't
install or use Node on the Windows side.

**Opening the project (main route: Claude desktop app)**

Ellie works in the Claude desktop app, not the terminal (decided 2 Dec 2026).

1. Open the **Claude** app and go to the **Code** tab.
2. Start a new session in the **ellie** project folder: `/home/ellie/ellie`
   (inside Ubuntu; the app handles that). Make sure it's the project folder,
   not the home folder.
3. Type the opening prompt. Templates are in Ellie's "Working Session Guide"
   Google Doc (Drive: `03 Portfolio and CV work/01 Current website project/Resource docs for Ellie/`).

Backup route, if the app plays up: open the **Ubuntu** app from the Windows
Start menu, type `cd ~/ellie`, then `claude`.

Agents: when Ellie wants to see the site locally, start it yourself
(`nix develop -c pnpm dev`) and give her http://localhost:3000. Don't ask her
to type terminal commands.

**Running the site by hand** (optional, in an Ubuntu window, in `~/ellie`)

- `nix develop` enters the project's toolchain (Node, pnpm, test browsers).
  The prompt changes slightly; type `exit` to leave it. First run downloads
  things and takes a few minutes; after that it's quick.
- `pnpm install` fetches the project's building blocks. Run it after pulling
  new changes.
- `pnpm dev` starts the site. Open http://localhost:3000 in your Windows
  browser. Press `Ctrl+C` in the Ubuntu window to stop it.
- `pnpm run ci` runs all the checks (style, types, tests, unused code, build).
  Run before every pull request.
- One-off command without entering the shell: `nix develop -c pnpm dev`.

**Where things are**

- Project: `~/ellie` in Ubuntu (from Windows File Explorer:
  `\\wsl$\Ubuntu\home\ellie\ellie`).
- Supporting files (Google Drive): `/mnt/c/Users/eliza/My Drive/Documents/Employment & Career/03 Portfolio and CV work/`
- GitHub: `jonocairns/ellie` (Jono's repo; Ellie is a collaborator). Ubuntu is
  signed in to GitHub as `ellieearle` via the GitHub CLI (`gh auth status`).
- Vercel: https://vercel.com/jonosma/ellie (Jono's account). Decided 2 Dec
  2026: Ellie doesn't have access to the Vercel project and doesn't need it.
  She can open preview links without signing in, and build status shows as
  the "Vercel" check on each pull request (`gh pr checks <number>`). If a
  Vercel build fails and the cause isn't clear from the code, tell Ellie;
  only Jono can see the Vercel logs, so she may need to ask him.

**What's installed** (set up 2 Dec 2026): Ubuntu 26.04, git, GitHub CLI,
Claude Code (`~/.local/bin/claude`), and Nix (multi-user install) with flakes
switched on in `~/.config/nix/nix.conf`. Node and pnpm come only from
`nix develop`.

## Rules of the house (PRD section 4)

1. **Robust before fancy.** A clean, tested, conventional codebase first;
   flourishes are layered on top and never load-bearing.
2. **One source of truth for every design decision.** Every colour, type step,
   spacing step, radius, shadow, breakpoint, motion duration, easing and
   stagger is a named token defined once. Components use tokens only. If a
   value isn't a token, it doesn't ship; a check fails the build if a raw value
   (hex colour, px font size, arbitrary Tailwind value, hard-coded duration)
   sneaks into a component.
3. **Same thing, same behaviour.** Variants are named and documented, never
   one-off tweaks.
4. **Content separate from layout.** Case studies, blog posts, testimonials and
   work cards are structured content files; templates render them.
5. **Easy to change your mind.** Categories, sections and navigation come from
   config and content.
6. **Accessible and motion-respectful by default.** WCAG 2.2 AA in light and
   dark mode, keyboard support, alt text required by the content schema, a
   reduced-motion version of every animation.
7. **Honest content.** Describe only what Ellie has actually done; never
   overstate scope or seniority.

## Where decisions come from

When things disagree, this order wins:

1. Ellie's instructions in the chat.
2. `docs/PRD.md`.
3. The live Framer site (https://earle.co.nz): structure and navigation,
   content, layouts at each breakpoint, components, interactions, animations.
4. This repo's existing code: technical setup only.

Exceptions: colours and fonts come from this repo (`app/globals.css` palette,
light and dark; Plus Jakarta Sans and Newsreader). Scales for type, spacing,
radius, shadow and motion are set fresh (PRD section 6).

### Ellie's design files are visual references (added 11 Dec 2026)

Ellie's mock-ups, SVGs and screenshots show the *intent*: layout,
hierarchy, behaviour. They are not pixel-perfect specs to copy exactly.
Build them from the design system that already exists: existing tokens
(colours, type styles, spacing, sizes, motion) and existing components.
Map her values to the nearest token (e.g. a hex in her file to our
palette, 13px text to the nearest type step).

**Avoid library creep.** If a design has no matching token or component,
or doesn't fit the system (a colour off the palette, a size between
steps, a one-off variant), **flag it to Ellie before creating a token or
component**: say what's missing, show the nearest existing option, and
let her decide whether to reuse it, adjust the design or add to the
library.

## Stop and ask Ellie first

Ellie decides whether to involve Jono. Don't change, or try to "fix", any
of these without asking:

- Vercel project settings, environment variables, domains or DNS.
- Secrets, keys or tokens of any kind. Never print, paste or commit them. If a
  command needs one and it's missing, stop and say so.
- Keystatic's GitHub storage and sign-in setup (`keystatic.config.ts`, the
  GitHub app, `app/api/keystatic`).
- The Nix setup (`flake.nix`, `flake.lock`, `.envrc`) and the CI workflow
  (`.github/workflows/ci.yml`), apart from checks the PRD asks for, added
  through a pull request.
- Anything that rewrites history or deletes work: force-push, deleting
  branches, resetting `main`.
- Adding a new token or component because one of Ellie's designs seems to
  need it (see "Ellie's design files are visual references" above).

## Git rules

- Never commit straight to `main`. Work on a branch named per milestone (e.g.
  `rebuild/m2-tokens`), commit in small steps with clear messages, and open a
  pull request to `main`. **Ellie reviews and merges** (decided 3 Dec
  2026): she checks the preview, and when she's happy she merges it
  herself and writes the merge summary. **Claude never merges**, even if
  Ellie says "merge" or "yes, merge": give her the link and let her do it.
  Paste the pull request link in every message where there's one to
  review, and say clearly whether all checks have passed. Jono is only involved if something breaks badly and Ellie
  can't fix it with Claude.
- Run `pnpm run ci` before every pull request; fix failures rather than
  skipping checks.
- Share each pull request's Vercel preview link with Ellie and wait for her OK
  on anything visual.
- When something surprises you, add a line under "Surprise Notes" below.

## Milestones (PRD section 9)

| # | Milestone | Done when |
| --- | --- | --- |
| M0 | PRD signed off | Ellie has reviewed the PRD and settled every [DECIDE]. |
| M1 | Project set up | Claude Code set up on Ellie's PC; rules of the house in AGENTS.md; old planning docs marked superseded; a preview deploy works. |
| M2 | Design tokens | All tokens defined and shown on `/design-system/style-guide` (was `/styleguide`); token check running. |
| M3 | Component library | Nav with dropdown, footer and back-to-top, buttons, cards, testimonial, case study section, image group, video; each in the style guide in all states and breakpoints. |
| M4 | Page templates and content models | Home, work index, case study, other work, blog index and blog post templates render from sample content. |
| M5 | Content migrated | All content moved, cleaned up, with alt text; images and video self-hosted. |
| M6 | Quality pass | Accessibility, performance, SEO and cross-device checks pass; Ellie has reviewed every page on phone, tablet and desktop, light and dark. |
| M7 | Launch | earle.co.nz points at the new site; old URLs redirect. |
| M8 | Framer retired | Framer cancelled after a week of the new site running cleanly. |

No page work starts before the tokens (M2) exist. End every session with a
three-line **Done / Next / Blockers** summary for Ellie, naming the milestone.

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
- Knip runs as part of `pnpm run ci` (and so in CI). Playwright (`pnpm test:ui`)
  is local only for now; the PRD asks for axe accessibility checks via
  Playwright in CI later.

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
- (2 Dec 2026, WSL setup) Nix flakes are switched on per user in
  `~/.config/nix/nix.conf`, not in `/etc/nix/nix.conf`. If `nix develop` says
  "experimental feature 'flakes' is disabled", that file is missing.
- (2 Dec 2026, WSL setup) A shell that was already open when Nix was installed
  can't find `nix`; open a new Ubuntu window. An agent shell that inherited
  `__ETC_PROFILE_NIX_SOURCED=1` can add `/nix/var/nix/profiles/default/bin` to
  `PATH` instead.
- (2 Dec 2026, WSL setup) `pnpm install` warns "Ignored build scripts:
  sharp". pnpm 10 blocks dependency build scripts by default. Builds and
  `pnpm run ci` pass without it, so it was left alone; revisit only if image
  optimisation fails.
- (2 Dec 2026) Since Next.js 16.4, `next dev` appends a "nextjs-agent-rules"
  block to the end of this file. Keep it committed; deleting it just makes
  `next dev` add it again.
- (2 Dec 2026) Biome is pinned to `~2.4.x` in `package.json`. Biome 2.6 adds
  Markdown formatting and new lint rules (for example `noSvgWithoutTitle`)
  that fail `pnpm run ci` on existing docs and `app/icon.svg`. Upgrading Biome
  is its own task: run `biome migrate`, decide on the new rules, and fix or
  exclude the flagged files.
- (2 Dec 2026) Known remaining `pnpm audit` warnings after the dependency
  refresh: `vite` (via Vitest 4, test-only; needs Vitest 5),
  `minimatch` (via Keystatic; needs a Keystatic release) and
  `postcss-selector-parser` (via `@tailwindcss/typography`, build-time only).
  Recheck in M6.

- (3 Dec 2026, M2) Design tokens live in `tokens/tokens.ts` (the only place
  to change a design value). Run `pnpm tokens` afterwards to regenerate
  `app/tokens.css`; a unit test fails if you forget. Tailwind's theme is
  *replaced* with token names, so built-in classes like `text-sm`,
  `bg-red-500` or `sm:` silently do nothing. Text uses `type-<step>`
  classes; breakpoints are `tablet:` and `desktop:`.
- (3 Dec 2026, M2) Tailwind only generates classes it sees written in full.
  A class built in code (e.g. `type-${step}`) is invisible to it; the type
  styles are safelisted in `tailwind.config.ts` for this reason.
- (3 Dec 2026, M2) The token scripts run `.ts` files directly with Node 22's
  built-in TypeScript support, so imports between them use `.ts` extensions
  (`allowImportingTsExtensions` in tsconfig). `app/tokens.css` is excluded
  from Biome so formatting doesn't make it differ from the generator.
- (3 Dec 2026, M2) `pnpm tokens:check` skips Jono's placeholder pages listed
  in `scripts/check-tokens.ts`. Remove each file from that list as it's
  rebuilt; the list must be empty by the end of M4.
- (4 Dec 2026, M3) `next dev` rewrites everything between the
  `BEGIN:nextjs-agent-rules` and `END:nextjs-agent-rules` markers at the
  end of this file. The M2 notes above had ended up inside that block and
  were silently deleted; never write anything inside it.
- (4 Dec 2026, M3) Component previews on `/design-system/components` load real pages in
  scaled-down frames (`components/design-system/layout-preview.tsx`) so they
  switch layout exactly as on a phone, tablet or desktop. The nav's frame
  page is `app/(frames)/design-system/frames/nav`, outside the `(site)` group
  so it has no site header of its own; `?path=` and `?open=` set its state.
- (4 Dec 2026, M3) In production, `proxy.ts` sends a security header that
  forbids showing pages in frames. Only `/design-system/frames/*` is allowed
  (same site only). Locally the header isn't sent, so a frame that works on
  localhost can still be blank on Vercel.
- (4 Dec 2026, M3) A Tailwind plugin rule with both `backdropFilter` and
  `WebkitBackdropFilter` lost the standard property in the production
  build, so Chrome showed no blur. `.glass` lives in `app/globals.css`.
- (4 Dec 2026, M3) A blurred (backdrop-filter) element only blurs what's
  inside its nearest blurred ancestor. The nav bar therefore uses
  `glass-container` (blur on a layer behind its content) so the drawers
  inside it, which use `glass`, still blur the page.
- (4 Dec 2026) Ellie prefers to approve global or behavioural changes
  from a screenshot or a short recorded clip before they're applied
  (saves rework). Record locally with Playwright's `recordVideo`, convert
  with `nix shell nixpkgs#ffmpeg`, and send the file.
- (4 Dec 2026) Ellie's reference files and assets (logos, images) arrive
  as chat attachments. Keep the originals in `assets/` (e.g.
  `assets/brand/`) so later sessions can use them.
- (4 Dec 2026, M3) Closed menus use `inert` as well as the `dropdown`
  motion pattern: invisible links would otherwise still take keyboard
  focus.
- (8 Dec 2026, M3) `pnpm dev` doesn't notice new token *names* (a new
  icon size, colour or spacing step): Tailwind reads `tokens/tokens.ts`
  once at start-up, so the new class silently does nothing. Restart the
  dev server after adding a token.
- (8 Dec 2026, M3) Lucide's chevrons only fill the middle half of their
  box, so they look tiny in big buttons. The back-to-top button uses its
  own `components/icons/chevron-up-icon.tsx`, which fills its width.
- (8 Dec 2026) The style guide is now the **design system** at
  `/design-system`: an overview, the style guide (`/style-guide`, tokens)
  and the component library (`/components`). Code in
  `app/(site)/design-system`, `components/design-system`, previews in
  `app/(frames)/design-system`. Linked from the footer and the work page,
  but still `noindex` and out of the sitemap until launch (M7).
  `/styleguide` redirects to it (`next.config.ts`). Older notes and docs
  may still say "style guide".
- (8 Dec 2026) Again: new notes must go *above* the
  `BEGIN:nextjs-agent-rules` marker. Notes added after the "This is NOT
  the Next.js you know" heading are inside that block and get silently
  deleted by `next dev` (it happened to the three notes above).

- (11 Dec 2026, M3) The About this site nav's panel uses the `dark`
  class so its contents take dark-mode colours in both modes. A contrast
  pair for text on it needs `textMode: "dark"` in `contrastPairs`, or the
  test checks the wrong colours.
- (11 Dec 2026) Ellie's rule: when tidying or updating, remove tokens,
  components and files that nothing references any more. She hates
  clutter.
- (14 Dec 2026) It happened a third time: the two notes above were
  written just below the `BEGIN:nextjs-agent-rules` marker and `next dev`
  deleted them. Before adding a note, check it ends up *before* the
  BEGIN marker line (an HTML comment). Never quote that marker in full
  anywhere in this file: `next dev` finds the first copy, so a quoted
  marker in a note made it delete the real one (14 Dec 2026).

- (15 Dec 2026, M3) The form dropdown's list (Radix Select) opens at
  the end of the page, outside any light/dark demo panel, so it takes
  the page's mode. In a fixed-mode demo pass the panel as `container`
  (see `select-demo.tsx`).

- (16 Dec 2026, M3) Radix Select hides the page's scrollbar while its
  list is open, so things pinned to the window's edge jumped 15px. One
  rule in `app/globals.css` (`body[data-scroll-locked]`) keeps the
  scrollbar; Radix itself is untouched. Playwright hides scrollbars by
  default, so bugs like this only show with
  `ignoreDefaultArgs: ["--hide-scrollbars"]`.

- (14 Dec 2026, M3) `cn()` (tailwind-merge) drops the earlier of two
  classes it thinks clash, and it doesn't know our token names: it read
  `border-strong` (a width) as a colour and silently dropped it beside
  `border-contact-button`. `lib/utils.ts` now tells it the border widths;
  it knows the opacities too since 16 Dec 2026;
  add any new token-named class group there if a class mysteriously
  vanishes.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
