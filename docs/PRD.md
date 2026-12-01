<!-- Copied into the repo on 2 Dec 2026 from Ellie's Google Drive (01 Current website project/PRD.md). The Drive copy and the Google Doc "Portfolio rebuild - PRD" are the master versions Ellie edits; if they differ, ask Ellie which is current. -->

<!-- Exported from the Google Doc 'Portfolio rebuild - PRD' (Ellie's Drive) on 27 Nov 2026. The Google Doc is the master copy: if they differ, ask Ellie which is current. -->

# Portfolio rebuild: PRD
*Owner: Ellie Earle · Draft v0.2 (27 Nov: starting point and Ellie's answers added) · Started: Fri 27 Nov 2026 · Goal G3 (scope and PRD), feeding G1 (portfolio project) and G4 (hit the milestones)*
Status: all decisions made 27 Nov except milestone dates; ready for handover. Anything still marked **[DECIDE]** needs Ellie's call before handover to Claude Code.

## 1\. Summary
Rebuild earle.co.nz in code (with Claude Code), replacing the Framer build and subscription, starting from the Next.js project Jono set up (see section 8). Keep the current information architecture, breakpoints and the micro-interactions that work, and rebuild them on a design system and component library so every value (colour, type, spacing, motion) is defined once and used everywhere. The new site must be robust, tidy and easy to extend: adding a blog post, a section, a new case study or a new way of categorising work should never risk breaking the rest.

## 2\. The problem
* Framer is fragile to edit: any change risks breaking something, so updates feel risky and get put off.
* Design decisions aren't applied consistently. The audit below found 28 different entrance-animation settings, 14 font sizes and line heights in three different units, all hand-tuned in place.
* Structure has quirks that are hard to fix in Framer: the WORK link goes straight to the House of Travel case study (there is no work index), the BLOG nav link depends on a Framer-only nested link, blog posts have no pages of their own, and every page shares one title and description.
* Ongoing Framer subscription cost for a site Ellie could own outright.

## 3\. What the site is for
**Main job:** show potential employers how Ellie thinks, her approach to work and her values, and be clear about where she adds value, so any offer is based on things she can genuinely deliver. Design craft matters but is secondary to that.
**Secondary jobs:** be a working example of her design-system, accessibility and front-end thinking (the codebase itself is portfolio material, alongside ELLIEOS), and give her a home for writing (blog) and side projects (Taskr, later).
**Audience:** hiring managers and design leads (skim the home page, then read one case study in depth), recruiters (quick scan: role, experience, CV, contact), and fellow designers and engineers (how she works, how the site is built).

### Success measures
* Every current page and piece of content is carried over, or deliberately retired (inventory signed off).
* All design values come from tokens: zero hard-coded colours, font sizes, spacing or animation timings in components (checked automatically).
* Adding a blog post or case study \= adding one content file, no layout code touched.
* Accessibility: WCAG 2.2 AA, every image has meaningful alt text, the site works with prefers-reduced-motion.
* Fast: Lighthouse 95+ for performance, accessibility, best practices and SEO on home and case study pages.
* Framer subscription cancelled after launch, with earle.co.nz pointing at the new site.

## 4\. Principles (rules of the house)
1. **Robust before fancy.** A clean, tested, conventional codebase first; flourishes are layered on top and never load-bearing.
2. **One source of truth for every design decision.** Each value (colour, type step, spacing step, radius, shadow, breakpoint, motion duration, easing, stagger) is a named token defined once. Components use tokens only. If a value isn't a token, it doesn't ship. A check fails the build if a raw value sneaks in.
3. **Same thing, same behaviour.** A component that appears in several places looks and moves the same everywhere; variants are named and documented, never one-off tweaks.
4. **Content separate from layout.** Case studies, blog posts, testimonials and work cards live as structured content files; templates render them.
5. **Easy to change your mind.** Categories, sections and navigation come from config and content, so restructuring doesn't mean rewriting pages.
6. **Accessible and motion-respectful by default.** Semantic HTML, keyboard support, alt text required by the content schema, and every animation has a reduced-motion version.
7. **Honest content.** The site describes what Ellie has actually done; it never overstates scope or seniority (same rule as the CV).

## 5\. Current site inventory (earle.co.nz, 27 Nov 2026\)
### Pages and navigation
| URL | What it is | Reached from |
| :---- | :---- | :---- |
| / | Home: "Who I am" hero, four principles, CV and contact links, "My superpower", "The proof" (4 work cards), "Feedback" (8 testimonials) | Logo, HOME |
| /my-work | Case study 01: House of Travel Holdings (no work index page) | WORK, submenu, home card 01 |
| /my-work/southern-cross | Case study 02: Southern Cross Health Insurance | Submenu, home card 02 |
| /my-work/be-intent | Case study 03: Be Intent (Āta Hihiko) | Submenu, home card 03 |
| /my-work/other-design-work | Previous design work: motion showreel (MP4), M.E Quest, ACG to UP Education, print and infographics | Submenu, home card |
| /blog | "Mostly Design-Related Shower Thoughts": 2 posts on one page | BLOG |

Nav on every page: logo, HOME, BLOG, WORK with a dropdown submenu (House of Travel, Southern Cross, Be Intent, Other Design Work). Footer: permission/IP disclaimer, copyright, back-to-top arrow.

### Repeating content types (to become content models)
* **Case study:** label ("CASE STUDY 0X"), company, intro, then 3 to 4 sub-projects, each with title, body, "What was achieved" bullets, 1 to 3 images, caption, outcomes.
* **Work card:** number, company, role, years, image, one-line summary, link.
* **Testimonial:** name, role, quote, optional avatar.
* **Blog post:** number, title, date, body, optional callouts.

### Keep (Ellie, 27 Nov)
* The information architecture and how people move through pages and content.
* Micro-interactions: the desktop nav dropdown submenu, home-page cards appearing on scroll, the back-to-top button sliding into view, and the other small transitional animations.
* Three breakpoints and a designed layout for each: desktop (1200px and up), tablet (991 to 1199px), phone (up to 990px).
* Custom domain earle.co.nz.
* Contact by email button (opens the visitor's email client) rather than a form.

### Fix during the rebuild (found in the audit)
* Give every case study its own URL (e.g. /work/house-of-travel) and add a real work index page.
* BLOG link should go straight to the blog; each post gets its own page and URL.
* Unique page titles and descriptions, an H1 on every page, and share images (Open Graph) so links preview nicely.
* Alt text: many images reuse a leftover "southerncross-approvals" alt text or have none; the icon-only contact links need labels.
* Content clean-up: placeholder "[Department Name]" in Fiona's testimonial, duplicated or older-draft paragraphs in the blog and testimonials (one version per screen size has drifted), "neurodivergant" typo, double spaces, an anchor ID with a space in it.
* Card consistency: "Previous design work" has no number and says "View case study".
* Images and the showreel are hosted by Framer: download and self-host them before cancelling.

## 6\. Design system audit (values in use on the live site)
Pulled from the live site's code on 27 Nov 2026\. This is the evidence for the consistency rule and the starting point for the tokens.

| Area | What's in use now | Proposed direction |
| :---- | :---- | :---- |
| Breakpoints | Phone up to 990px, tablet 991 to 1199px, desktop 1200px+. One stray 1400px rule. | Keep the three; drop the stray one. |
| Fonts | Plus Jakarta Sans (regular, medium, semibold, bold, extrabold); Inter (several weights and italics) also used in places. | Decided 27 Nov: keep the pattern (one font for titles, one for body text) but use the fonts from Jono's repo (Plus Jakarta Sans and Newsreader). |
| Font sizes | 14 sizes: 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 38, 40, 42px. | A type scale of about 7 named steps, each with a set line height, per breakpoint. |
| Line heights | Mixed units: px (18 to 32), % (150, 160\) and em (1 to 1.7). | One unit, defined in the type scale. |
| Colours | Navy (#151C2E, #1F2849, #19233D), greys (#5A5A69, #5E5E5E, #7A7A7A, #8C8C96), off-white (#EFF0F6, #DADDE6), orange accents (#CE6337, #B35129, #F09564, #FF8400), dark browns (#5E2914, #421807), peach (#F6E4DA), with several opacity variants. | Decided 27 Nov: use the palette from Jono's repo (greens, earthy creams, orange accent) as named primitives and role tokens, checked for contrast. It already has light and dark versions. |
| Corner radius | 8, 10, 16, 20, 30px. | 3 named radii. |
| Spacing | Gaps of 5, 6, 7, 8, 10, 11, 12, 14, 16, 24, 30, 32, 36, 40, 42, 75px and more. | A spacing scale (e.g. 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96). |
| Shadows | 4 to 5 different multi-layer shadows. | 2 to 3 named elevations. |
| Hover transitions | 0.4s and 0.2s with near-linear curves, plus 120ms ease. | One hover duration and easing token. |
| Entrance animations | **28 different settings.** 3 spring presets and about 25 hand-tuned tweens: durations from 0.3 to 1s, delays from 0 to 0.85s, about 20 slightly different easing curves, and starting positions of a 40 or 70 degree flip, slides from 100 to 150px above, or 230 to 380px from the side. | About 4 named motion patterns (fade in, flip up, slide down, slide in) built from 3 durations, 1 or 2 easings and a stagger step. Each with a reduced-motion version. |

## 7\. Requirements
### Must have (launch)
* All current content carried over (or deliberately retired), with the fixes in section 5\.
* Design tokens and a component library first, browsable on a hidden /styleguide page (left out of the nav and search engines) built from the real components (decided 27 Nov).
* Same IA, nav dropdown, scroll-in cards, back-to-top and other micro-interactions, rebuilt from the motion tokens.
* Three breakpoints with a designed layout for each, in light and dark mode (dark mode at launch, decided 27 Nov).
* Content models with required fields (including alt text) for case studies, work cards, testimonials and blog posts; work categories defined in one config place.
* Work index page, one page per case study and per blog post.
* SEO basics: per-page titles and descriptions, H1s, Open Graph images, sitemap, robots.txt, favicons, lang="en-NZ".
* Accessibility as part of the showcase (Ellie, 27 Nov): WCAG 2.2 AA in light and dark mode; reduced-motion support; contrast checked for every text and background token pairing and shown on the style guide; keyboard and focus states designed for every component; automated accessibility checks (axe) on every page in CI; and a short public accessibility statement page, linked from the footer, saying what standard the site meets, how it's tested and any known issues.
* Self-hosted images and showreel video, optimised.
* Analytics to replace Framer's: the repo already has Vercel Analytics and Speed Insights; kept (decided 27 Nov).
* Hosted on Vercel (the existing project) with automatic deploys, on earle.co.nz.
* Automated checks on every change: build, linting, token check (no raw values), accessibility and broken-link checks.

### Nice to have (after launch)
* Filter or group work by category.
* (Dark mode moved to launch, decided 27 Nov.)
* A Taskr case study or project page.
* Blog extras: tags, RSS feed, reading time.
* Small "touches of cleverness" (to brainstorm once the system is stable).

### Not in scope
* A visual redesign: this rebuild keeps the current look, tidied into a system. Redesign ideas go on a list for later.
* A contact form or user accounts.
* Building a new content management system (the repo's Keystatic editor is kept).

## 8\. Starting point and technical approach (decided 27 Nov)
Jono started a Next.js build of this site in May 2026 ([github.com/jonocairns/ellie](https://github.com/jonocairns/ellie)). Decision (Ellie, 27 Nov): keep its technical setup and replace its design and content. Treat it as a show home with placeholder furniture: wherever it conflicts with this PRD or the Framer site, this PRD and the Framer site win.

### Keep (the technical bones)
* Next.js app with TypeScript, Tailwind and shadcn/Radix components (accessible menus and dialogs).
* Keystatic content editor with GitHub storage, so content (including new blog posts) can be edited in the browser and is saved as content files in the repo.
* Hosting on Vercel with preview deploys, and automatic checks on every change (Biome lint and format, TypeScript, Vitest, production build; Playwright and Knip run locally).
* Per-page metadata, generated share (Open Graph) images, sitemap, robots and security headers.
* Case studies at /work/<name> with a work index page.
* Its colour palette (greens, earthy creams, orange accent, with light and dark versions) and fonts (Plus Jakarta Sans and Newsreader), as the starting point for the colour and type tokens.

### Replace or rework
* Design and layout: rebuild from the Framer site (IA, page layouts at each breakpoint, components, interactions and animations), not from the reference portfolios in the repo's docs/design.md.
* Content: re-migrate everything from the current Framer site. The repo's content is from May 2026 (no blog, 4 of the 8 testimonials, a rewritten homepage intro). Ellie's own wording wins.
* Positioning: drop the repo's "mid-to-senior" pitch; the site describes what Ellie has actually done (principle 7).
* Pages the Framer site doesn't have: remove the repo's About page (decided 27 Nov: match Framer; an About page can be added later as one content file).
* Design system: add the missing token sets (type scale, spacing, radius, shadow, breakpoints, motion) and the token check. The repo currently defines colours and a single radius only.
* The repo's own planning docs (docs/portfolio-website-prd.md, docs/design.md, docs/implementation-slices) are superseded by this PRD: mark them so agents don't follow them.

### Where each kind of decision comes from
* From the Framer site: structure and navigation, content, layouts at each breakpoint, components, interactions and animations.
* From Jono's repo: colour palette and fonts, used in the same pattern as Framer (one font for titles, one for body text; which is which is settled in M2).
* Set fresh, to the consistency rule: the scales for type, spacing, radius, shadow and motion.

### Ownership and access
* The repo stays on Jono's GitHub account and the site on his Vercel account for now, with Ellie as a collaborator (decided 27 Nov); revisit later if she wants to own it.
* Before M1: check Ellie can see Vercel preview deploys, and agree that earle.co.nz (which Ellie owns) is pointed at the Vercel project at launch.
* Windows: the repo's toolchain uses Nix, which doesn't run natively on Windows. Jono's instruction (27 Nov): use WSL. The project and toolchain live in WSL on Ellie's PC; Claude Code works there (not with Node on Windows) and documents how to run it in AGENTS.md.

## 9\. Milestones
Each milestone has a clear "done when", so it can be ticked off at the daily or weekly check-in. Dates to be set with Ellie [DECIDE].

| # | Milestone | Done when |
| :---- | :---- | :---- |
| M0 | PRD signed off | Ellie has reviewed this doc and settled every [DECIDE]. |
| M1 | Project set up | Claude Code project set up on jonocairns/ellie on Ellie's PC; rules of the house added to AGENTS.md; the repo's old planning docs marked superseded; a preview deploy works. |
| M2 | Design tokens | All tokens defined (type, colour, spacing, radius, shadow, breakpoints, motion) and shown on a style guide page; token check running. |
| M3 | Component library | Nav with dropdown, footer and back-to-top, buttons, cards, testimonial, case study section, image group, video; each shown in the style guide in all its states and breakpoints. |
| M4 | Page templates and content models | Home, work index, case study, other work, blog index and blog post templates render from sample content. |
| M5 | Content migrated | All content moved, cleaned up and given alt text; images and video self-hosted. |
| M6 | Quality pass | Accessibility, performance, SEO and cross-device checks pass; Ellie has reviewed every page on phone, tablet and desktop, in light and dark mode. |
| M7 | Launch | earle.co.nz points at the new site; old URLs redirect to new ones. |
| M8 | Framer retired | Framer subscription cancelled after a week of the new site running cleanly. |

## 10\. Open questions for Ellie
* Answered 27 Nov: keep a title font and a body font, using the fonts from Jono's repo.
* Answered 27 Nov: dark mode at launch; no About page (match Framer).
* Answered 27 Nov: style guide on a hidden /styleguide page.
* Answered 27 Nov: keep Jono's setup (Next.js, Keystatic, Vercel); the repo stays on his accounts with Ellie as a collaborator for now.
* Answered 27 Nov: keep Vercel Analytics.
* Answered 27 Nov: yes, case studies at /work/<name>, with redirects from the old /my-work addresses.
* Answered 27 Nov: Claude's discretion; keep it consistent, and if in doubt use the most recently edited version.
* Target dates for the milestones, and how much time per day you want to give this alongside the job search.

## 11\. Handover to Claude Code
When M0 is done: open a Claude Code project on jonocairns/ellie, export this PRD to Markdown into the repo (docs/PRD.md), mark the repo's older docs as superseded, and add the principles in section 4, the token rule, the decision sources in section 8 and the milestone list to AGENTS.md (the repo's existing file of rules for coding agents). Work happens on a branch with pull requests, so Jono can review anything risky before it goes live. The first task is M1 then M2; no page work starts before the tokens exist.