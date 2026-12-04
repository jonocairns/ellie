<!-- Copied into the repo on 2 Dec 2026 from Ellie's Google Drive (01 Current website project/HANDOVER.md). The Drive copy is the master version Ellie edits; if they differ, ask Ellie which is current. -->

# Handover: portfolio rebuild (read this first)

Written 27 Nov 2026 for the first Claude Code session on this repo. Read this file, then `docs/PRD.md`, before touching anything.

## 1. What's going on

- This repo is Ellie Earle's portfolio site (earle.co.nz). Ellie is a UX/product designer in Christchurch, NZ. The live site is currently built in Framer.
- Jono (Ellie's husband, a software engineer) started this Next.js version in May 2026 over a few days with a coding agent. It has good technical bones, but its design, structure and content were based on assumptions and on other designers' portfolios, not on Ellie's site. Its content is from May and is out of date.
- Decision (Ellie, 27 Nov 2026): **keep the technical setup, replace the design and content.** Treat the current pages as a show home with placeholder furniture.
- The plan, decisions and milestones are in `docs/PRD.md` (exported from Ellie's Google Doc "Portfolio rebuild - PRD", which is the master copy).

## 1a. Where the supporting files are (Ellie's Google Drive)

All of Ellie's portfolio and CV work lives in one place: `My Drive/Documents/Employment & Career/03 Portfolio and CV work/` (from WSL: `/mnt/c/Users/<her Windows username>/My Drive/Documents/Employment & Career/03 Portfolio and CV work/`). Read-only for you unless Ellie asks otherwise.

- `01 Current website project/`: this project's home. `HANDOVER.md` (this file), `PRD.md`, the master Google Doc "Portfolio rebuild - PRD" (a `.gdoc` shortcut you can't read; ask Ellie if PRD.md seems out of date), and `Portfolio content 2026/` (new graphics and drafts for the site).
- `02 Framer site/`: files behind the current Framer site, earle.co.nz (logos, profile photos, case-study images, icons). **Look here first** for assets and reference material; prefer these originals over images downloaded from framerusercontent.com.
- `03 Archived portfolio/`: earlier versions of Ellie's website and CV (2016 to 2021). Background only; don't use as a source for the new site unless Ellie asks.

Google Docs, Sheets and Slides appear in the synced folder as small shortcut files (`.gdoc`, `.gsheet`) that can't be read from disk. If you need one, ask Ellie to export it or paste it.

## 2. What wins when things disagree

1. Ellie's instructions in the chat.
2. `docs/PRD.md`.
3. The live Framer site, https://earle.co.nz, for structure and navigation, content, layouts at each breakpoint, components, interactions and animations.
4. This repo's existing code, for technical setup only.

Colours and fonts are the exception: they come from this repo (the greens, earthy creams and orange accent in `app/globals.css`, with light and dark versions; Plus Jakarta Sans and Newsreader). Scales for type, spacing, radius, shadow and motion are set fresh (PRD section 6).

**Superseded, do not follow:** `docs/portfolio-website-prd.md`, `docs/design.md`, `docs/portfolio-website-technical-plan.md`, `docs/implementation-slices/*`, `docs/launch-review.md`. They describe Jono's May plan (reference portfolios, "mid-to-senior" positioning, an About page, a rewritten homepage voice). Part of milestone M1 is adding a short "Superseded by docs/PRD.md (27 Nov 2026)" note at the top of each.

## 3. Working with Ellie

- Ellie is a product designer, not an engineer. Explain what you're doing and why in plain words, one step at a time. Don't assume she knows git, terminal or framework terms; when one is unavoidable, explain it in a short clause.
- (Added 3 Dec 2026, at Ellie's request.) Earlier sessions still pitched things too technically. Pitch explanations at a smart layperson: she learns fast and wants to understand the important concepts, so use analogies (tokens are a paint chart; a branch is a draft copy; a pull request is asking for a review before the draft replaces the original), say briefly how something works, and keep file paths, commands and code out of the explanation unless she needs them to decide something. See "How to talk to Ellie" in AGENTS.md.
- (Added 3 Dec 2026, Ellie's rule.) When you do use a jargon term, even a short phrase like "synced main", **bold it with a numbered footnote** and explain each term in plain words in a "Terms used" list at the end of the message. Add any new term to her Google Doc "Ellie's coding glossary" in `01 Current website project/Resource docs for Ellie/`.
- Show, don't tell: after a visible change, give her the preview link or a screenshot, and say what to look at.
- Ask before anything hard to undo. Keep changes small.
- Be honest about problems and trade-offs. Warm, no flattery.
- She is aiming to avoid "messy handover" problems: keep decisions written down (PRD, AGENTS.md), not just in chat.
- End every session with a three-line summary she can paste into her daily job-search chat: **Done / Next / Blockers**, naming the milestone (M1 to M8).

## 4. Stop and ask (these need Ellie, who decides whether to involve Jono)

Don't change, and don't try to "fix", any of these without asking first:

- Vercel project settings, environment variables, domains or DNS.
- Secrets, keys or tokens of any kind. Never print, paste or commit them. If a command needs one and it's missing, stop and say so.
- Keystatic's GitHub storage and sign-in setup (`keystatic.config.ts`, the GitHub app, `app/api/keystatic`).
- The Nix setup (`flake.nix`, `flake.lock`, `.envrc`) and the CI workflow (`.github/workflows/ci.yml`), apart from adding checks the PRD asks for, which go through a pull request.
- Anything that rewrites history or deletes work: force-push, deleting branches, resetting main.

## 5. Git rules

- Never commit straight to `main`. Work on a branch (e.g. `rebuild/m1-setup`, `rebuild/m2-tokens`), commit in small steps with clear messages, and open a pull request to `main`. Ellie reviews and merges it herself and writes the merge summary (decided 3 Dec 2026); Claude never merges, and pastes the pull request link in every message where there's one to review; Jono is only involved if something breaks badly and Ellie can't fix it with Claude.
- Run `pnpm run ci` (all checks) before every pull request, and fix failures rather than skipping checks.
- Each pull request gets a Vercel preview link: share it with Ellie and wait for her OK on anything visual.
- Keep the repo's AGENTS.md habit: when something surprises you, add a line under "Surprise Notes".

## 6. Milestone M1: take over the project (first session)

Do these in order and report back in plain words after step 1.

1. **Check the environment, changing nothing.** Jono set this up on Ellie's Windows PC in a long terminal session (Nix, Vercel and key issues were involved). **Jono's instruction (27 Nov): use WSL.** The project and its toolchain (Nix, Node, pnpm) live inside WSL, not on Windows; native Windows Node gave him trouble, so don't install or use Node on the Windows side. Run everything from a WSL shell in the repo, entering the toolchain with `nix develop` (or direnv via `.envrc`). Windows files are reachable from WSL under `/mnt/c/...`; Ellie's Google Drive folder is at `/mnt/c/Users/<her Windows username>/My Drive/` (the project's supporting files are in `Documents/Employment & Career/03 Portfolio and CV work/`; see section 1a). Find out and report:
   - where the repo is cloned (Windows folder, or inside WSL), `git status`, `git remote -v`, current branch, and the last commit;
   - which WSL distro it's in, and whether Nix, Node and pnpm work there after `nix develop` (on 27 Nov, `npx` was not on Ellie's Windows PATH, which is expected: the toolchain is in WSL);
   - whether `pnpm install`, `pnpm dev` and `pnpm run ci` run;
   - whether Ellie can open the Vercel project and a preview deploy.
   If something is broken, explain it and propose the smallest fix. Anything in section 4 needs Ellie's OK first.
2. **Write down how to run it on this PC** in AGENTS.md, under a "Running on Ellie's Windows PC (WSL)" heading: how to open the WSL shell, where the repo is, how to enter the toolchain, and the commands to start the site and run the checks, written so Ellie can follow them herself.
3. **Add the handover docs:** copy this file to `docs/HANDOVER.md` and the PRD to `docs/PRD.md` from `01 Current website project/` (section 1a). The Drive copies stay the master versions Ellie edits; note the date copied at the top of each.
4. **Mark the old docs superseded** (list in section 2).
5. **Update AGENTS.md** with: a pointer to `docs/PRD.md` and this file as the starting point; the rules of the house (PRD section 4), including the token rule; where each kind of decision comes from (section 2 above); the stop-and-ask list; the git rules; and the milestone list.
6. **Open the M1 pull request** and check the preview deploy works and Ellie can open it.

M1 is done when all six are done and the pull request is merged.

## 7. Milestone M2: design tokens (next)

Plan first, then build, and show Ellie the plan before writing code.

- Start from PRD section 6 (the audit of the live site) and Appendix A below.
- Tokens to define: colour primitives and role tokens for light and dark mode (from `app/globals.css`); the two font families and which one is for titles and which for body text (confirm with Ellie); a type scale of about 7 steps with line heights, per breakpoint; a spacing scale; 3 radii; 2 to 3 shadows; breakpoints (phone up to 990px, tablet 991 to 1199px, desktop 1200px and up); motion durations, easings, a stagger step and about 4 named entrance patterns, each with a reduced-motion version.
- One source file for tokens, generated into CSS custom properties and wired into Tailwind, so components only ever use tokens.
- Add an automated check that fails `pnpm run ci` if raw values (hex colours, px font sizes, arbitrary Tailwind values, hard-coded durations) appear in components.
- Show every token on a hidden `/styleguide` page: not in the nav, excluded from the sitemap, `noindex`. Include the contrast ratio of each text and background pairing in both modes, and flag any that fail WCAG AA.

## 8. Decisions already made (27 Nov 2026)

- Keep: Next.js, TypeScript, Tailwind, shadcn/Radix, the Keystatic editor with GitHub storage, Vercel with preview deploys, CI checks, metadata and generated share images, `/work/<name>` URLs with a work index page.
- Old Framer URLs (`/my-work`, `/my-work/southern-cross`, `/my-work/be-intent`, `/my-work/other-design-work`, `/blog`) redirect to their new addresses at launch.
- Dark mode: at launch, with every component and page checked in both modes (Ellie will review both).
- Accessibility is part of the showcase, not just a requirement (Ellie, 27 Nov): WCAG 2.2 AA in light and dark mode; reduced motion; contrast ratios checked for every text and background token pairing and shown on `/styleguide`; designed keyboard and focus states for every component, also shown on `/styleguide`; automated axe checks on every page in CI (Playwright with @axe-core/playwright, via a pull request); and a short public accessibility statement page linked from the footer (standard met, how it's tested, known issues).
- No About page (match Framer); remove the repo's About page when the page templates are rebuilt (M4).
- Analytics: keep Vercel Analytics and Speed Insights.
- Style guide: hidden `/styleguide` page.
- Contact is an email button that opens the visitor's email client; no contact form.
- Content: migrate everything from the live Framer site, in Ellie's own words. Where wording differs between the phone, tablet and desktop versions of the Framer page, keep it consistent and use the most recently edited version; if unsure, ask.
- Positioning: describe only what Ellie has actually done. Don't overstate scope or seniority.
- Keep Framer live until launch (M7). Download all images and the showreel video from framerusercontent.com and self-host them before Framer is cancelled (M8).
- Still open: target dates for the milestones, and how much time per day Ellie wants to give this.

## Appendix A: motion audit of the live site (27 Nov 2026)

Read from the entrance ("appear") animation settings in earle.co.nz's HTML. There are **28 different settings** across the site. The most common:

| Count | Type | Duration | Delay | Curve or spring | Starting position |
|---|---|---|---|---|---|
| 34 | spring | 0.4s | 0 | bounce 0.2 | fade in only |
| 19 | spring | - | 0.2s | stiffness 100, damping 30 | 40 degree flip (rotateX), perspective 1200 |
| 4 | tween | 0.4s | 0 | cubic-bezier(0, -0.03, 0.24, 0.99) | fade in only |
| 3 + 13 near-copies | tween | 0.4 to 0.5s | 0, 0.2 or 0.5s | about 10 slightly different ease-out curves | 70 degree flip |
| 9 | tween | 0.3 to 0.4s | 0 to 0.7s | about 6 slightly different curves | slide down from 100 to 150px above |
| 3 | tween | 0.4 to 0.45s | 0.45 to 0.85s | various | slide in from 230 to 380px to the side |
| 2 | tween | 1s | 0.15s | cubic-bezier(0.31, 0.32, 0.66, 0.75) | fade in only |
| 2 | tween | 0.6s | 0.65s | cubic-bezier(0.27, 0.43, 0.56, 1) | fade in only |

Hover transitions on the live site: colour 0.4s and 0.2s with near-linear curves, plus background-colour 120ms ease.

Suggested consolidation (confirm with Ellie in M2): four named patterns (fade in, flip up, slide down, slide in) built from three durations (fast, base, slow), one or two ease-out curves and one stagger step, so cards that appear in sequence use the stagger rather than hand-set delays.

The live site can be re-downloaded at any time (`curl https://earle.co.nz/...`): Framer puts all page text, images and animation settings in the server-rendered HTML, with separate blocks for each breakpoint.
