# Ellie's coding glossary

*Copy of the Google Doc "Ellie's coding glossary" in Ellie's Drive (`03 Portfolio and CV work/01 Current website project/Resource docs for Ellie/`). Update both when adding a term.*

*Started 3 Dec 2026. Plain-language meanings of the technical words that come up in the portfolio rebuild. Claude adds new terms here whenever it uses one in a session (it marks them in bold with a numbered footnote in the chat). Grouped by topic; feel free to reorder, comment or rewrite in your own words.*

## Saving and sharing work (git and GitHub)

**Git**: the tool that keeps the full history of every change to the project's files. Like version history in Google Docs, but you choose when to save a version and write a note saying what changed.

**Repository (repo)**: the project folder plus its complete history. There's a copy on your PC and the shared copy on GitHub.

**GitHub**: the website that stores the shared copy of the repo (jonocairns/ellie) and where changes are reviewed and merged. Like a shared Google Drive folder for code, with a review process built in.

**Commit**: one saved version, with a short note describing the change. Like pressing "name this version" in Google Docs. Small commits make it easy to see and undo one change.

**Main (the main branch)**: the official version of the project, the one that becomes the live website. Nobody edits it directly.

**Branch**: a separate draft copy of the project to work in without touching main. Like duplicating a Figma page to try something, then merging it back once it's approved. Ours are named per milestone, e.g. rebuild/m2-tokens.

**Sync / pull / fetch ("synced main", "pulled the latest")**: downloading the newest changes from GitHub so the copy on your PC matches the shared one. Like refreshing a shared doc to see your collaborator's edits. "Synced main" means "made sure my copy of the official version is up to date".

**Push**: uploading your saved commits from your PC to GitHub so others can see them. The opposite of pull.

**Pull request (PR)**: a request to merge a branch into main, with a page showing every change, so you can review it before merging it yourself (and writing the merge summary). A draft pull request is one that's still being worked on and isn't ready to merge yet. Like sending a design for sign-off before it goes to production.

**Merge**: folding an approved branch back into main, so its changes become official.

**Force-push, reset**: ways of overwriting history on GitHub. Dangerous because they can delete other people's work, so Claude must always ask before doing them.

## Building and checking the site

**Terminal / command line**: a text window where you type instructions to the computer instead of clicking. Claude runs these for you.

**WSL / Ubuntu**: a Linux computer running inside your Windows PC. The project lives there because the tools work best on Linux. Like a separate workshop inside your house with its own tools.

**Toolchain / nix develop**: the set of tools the project needs (Node, pnpm and so on), all at exact versions. "nix develop" opens a workspace where all of them are laid out ready, so it works the same on your PC as on Jono's.

**Node / pnpm**: Node runs JavaScript code on a computer (not in a browser). pnpm downloads the ready-made building blocks the project depends on and runs the project's named commands.

**Dependency / library / package**: a ready-made piece of code written by someone else that the project uses, like a font or icon set you install instead of drawing yourself. Each one adds weight and needs keeping up to date.

**Dev server / localhost:3000**: a private copy of the site running on your own PC, which updates as files change. Only you can see it, at the address http://localhost:3000.

**Build**: turning the project's source files into the finished, optimised website that gets published. Like exporting final assets from Figma.

**CI (continuous integration) / checks / pnpm run ci**: a checklist of automatic tests that runs on every change (style, errors, tests, the build itself). If anything fails, the change can't be merged. Like a preflight check before printing.

**Linting / formatting (Biome)**: automatic checks that code is written tidily and consistently. A spell-check and style guide for code.

**Test**: a small script that checks one thing still works, e.g. "the work page lists every case study".

**Script**: a short program that does one job automatically, e.g. the planned token check.

**Vercel / preview deploy / preview link**: Vercel is the hosting company that publishes the site. For every pull request it publishes a private trial copy at its own web address, the preview link, so you can check changes on your phone before they go live.

**Deploy**: publishing a build to the internet.

## How the site is made

**Next.js**: the framework the site is built with: a ready-made structure for pages, links and loading, so we only build what's specific to your site. Like a well-built house frame.

**Component**: a reusable piece of the page (button, card, nav), built once and used everywhere. The code version of a Figma component.

**Template**: a page layout that's filled in from a content file, e.g. one case study template renders all case studies.

**Keystatic (CMS)**: the content editor. It lets you edit text and add posts in a browser, and saves them as content files in the repo. CMS means content management system.

**Markdown / .md file**: a plain-text file format where simple marks add formatting (# for a heading, ** for bold). The project's docs, like this plan, are written in it.

**AGENTS.md**: the rule book every Claude session reads first: how to run the project, house rules and how to work with you.

**HTML / CSS / JavaScript**: the three languages of web pages. HTML is the content and structure, CSS is the look (colour, type, layout, animation), JavaScript is behaviour (things that react to clicks or scrolling).

**Tailwind**: a styling tool that gives short class names like "text-body" or "gap-6" to put on components instead of writing CSS by hand. We'll set it to offer only our tokens.

**Sitemap / noindex**: a sitemap is a list of pages handed to search engines. "noindex" is a note on a page telling search engines not to list it (used for /styleguide).

## Design system words

**Design token**: a named design value (colour, size, spacing, timing) defined once and used by name everywhere. Like a paint chart: order "Thorndon Cream", never "a creamy colour, roughly". In Atomic Design terms, tokens sit one level *below* atoms (some people call them "subatomic particles"): an atom is the smallest component, like a button or a nav tab, and tokens are the values it's made from, like its colour, corner radius and text style.

**Primitive token vs role token**: primitives are the paint tins named by what they are (green-900). Roles are named by their job (background, text-muted) and point to a different tin in light and dark mode.

**CSS custom properties (CSS variables)**: the browser's own way of storing named values, which is how tokens reach the page.

**Token check**: the script that fails the build if a raw value (instead of a token) appears in a component.

**Hex colour**: a colour written as # plus six characters, e.g. #AC4A15.

**px / rem**: units of size. px is a fixed pixel. rem is relative to the visitor's chosen text size (1rem = 16px by default), so rem-based text grows if they've set their browser to larger text.

**Breakpoint**: the screen width where the layout changes (ours: tablet from 991px, desktop from 1200px).

**Mobile first**: designing the phone layout as the base, then adding changes for bigger screens. Like dressing in layers.

**Contrast ratio / WCAG AA**: how different text is from its background, from 1 (identical) to 21 (black on white). WCAG AA, the accessibility standard we follow, needs 4.5 for normal text and 3 for large text, buttons and icons.

**Reduced motion**: a device setting for people for whom movement causes discomfort. When it's on, the site fades things in quickly instead of moving them.

**Easing / cubic-bezier**: how an animation speeds up and slows down. cubic-bezier is the four-number way of writing a curve, the same as the curve editor in Figma or After Effects.

**Spring**: an animation that moves like a spring, settling with a slight bounce, instead of following a fixed curve.

**Stagger**: a fixed small delay between items in a group, so they appear one after another.

## Added later on 3 Dec 2026 (M2 review)

**State layer**: a see-through overlay laid on top of a component to show it's being hovered or pressed, instead of a separate colour for each state. Ours is black at 6% and fades in.

**Focus ring**: the outline that shows which button or link is selected when someone moves around a page with the keyboard (Tab key) instead of a mouse. WCAG requires it to be clearly visible.

**Hover**: when the mouse pointer rests over something. Touch screens and keyboards have no hover, so it should never carry important information.

**Disabled**: a control that can't be used right now, shown faded (our disabled opacity is 16%), e.g. the play button while its animation plays.

**Component token**: a token that belongs to one component and points at a role, e.g. the button's hover shadow. Lets one component change without affecting everything else that shares the role.

**Layout grid: columns, gap, gutter**: pages are split into columns (4 on phones, 8 on tablets, 12 on desktops). The gap is the space between columns; the gutter is the space between the content and the screen edge. Like a Figma layout grid.

**Icon size token**: a named icon size (small is 14px), so every icon of that size changes together.

**Optical centring**: nudging something off its true centre so it looks centred, e.g. a play triangle sits slightly right because its visual weight is on its flat side.

## Added on 4 Dec 2026 (M3 nav)

**Hydration error**: the browser compares the page the server sent with the page it builds itself, and they don't match. Like printing a proof from an older version of a file while the designer has already saved a newer one. On your own computer it usually means the browser has an old copy; a refresh clears it.

## Added on 14 Dec 2026 (M3 buttons)

**Variant**: one named version of a component, e.g. the button's primary, action and quiet versions. Like variants of a component in Figma: same base, a few set differences, each with a name, never a one-off tweak.

**Sticky**: something that scrolls with the page until it reaches an edge, then stays put. Like a frozen header row in a spreadsheet: the rows scroll under it, it stays in view. The About this site sidebar is sticky.

**Opacity**: how solid something is, from 0% (invisible) to 100% (fully solid). Like the opacity slider on a layer in Figma. The dark-mode back-to-top button is 90% at rest, so a little of the page shows through.

## Added on 15 Dec 2026 (M3 testimonial)

**Clipboard**: the computer's invisible holding spot for whatever you last copied, ready to paste. Like the copy in Ctrl+C / Ctrl+V. A website can only put something there straight after you click or tap, so a page can't fill it without you knowing.

**Site settings**: one content file of site-wide details (your email, LinkedIn link, CV link) that every page reads from, edited in Keystatic. Like the master component in Figma: change it once and every place that uses it updates.

**Screen reader**: software that reads a page aloud (or to a braille display) for people who can't see the screen well. It reads the hidden labels on icon-only buttons, and can announce messages like "Copied to clipboard". Like a narrator describing the page.

## Added on 16 Dec 2026 (M3 case study section)

**Prototype**: a working model for trying out an idea before it goes into the real site. The same as a clickable prototype in Figma, but built in code so swipes and taps feel real. Nothing in it reaches the site until you approve it.

**Tooltip**: a small label that appears beside a button to say what it does, e.g. "Open menu". Like the name that pops up when you rest on a tool in Figma's toolbar. Ours can be clicked too.

**Pattern library**: the rules for how components are used and behave, e.g. "every icon button gets a tooltip". If components are the ingredients, patterns are the recipes. Ours sit beside the component they're about.
