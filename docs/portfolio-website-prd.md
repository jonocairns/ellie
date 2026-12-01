> **Superseded by [docs/PRD.md](PRD.md) (27 Nov 2026).** This describes Jono's May 2026 plan. Do not follow it; see `docs/PRD.md` and `docs/HANDOVER.md`.

# Portfolio Website PRD

Status: In Progress
Project: Portfolio website for Ellie
Last updated: 2026-05-16 (slice 10 added Be Intent + Other Design Work to launch)

---

## 1. Overview

This document covers the migration of earle.co.nz off Framer to a Next.js site with an open source CMS, with a potential layout refresh drawing inspiration from the three reference sites listed in Section 14.

**Content is effectively finalized.** All copy, case study content, testimonials, and visual assets exist on the current site and are the source of truth for the build. The content does not need to be rewritten — it needs to be migrated and structured into a better platform with proper pages, SEO, and an editable CMS layer.

**Scope:**
- Platform migration: Framer → Next.js + open source CMS
- IA restructure: current tab/panel structure → proper individual pages
- Layout: optionally refreshed toward reference site aesthetic
- Content: migrated as-is from earle.co.nz

A full audit of the current live site was conducted on 2026-05-16 (static extraction + live browser inspection, including a post-bugfix re-audit of all case study pages). Audit findings are captured in Section 7 and used throughout this document as the content source of truth.

## 2. Product Vision

Create a portfolio site that presents Ellie as a thoughtful, high-caliber product designer with strong end-to-end craft, clear case study storytelling, and a point of view that feels differentiated rather than generic.

The site should position her as a mid-to-senior designer with strong UX foundations who can also operate effectively under the broader "product designer" expectations now common in the market.

## 3. Objectives

- Migrate off Framer to a Next.js site with a CMS that Ellie can use to edit copy without touching code.
- Replace the current tab/expandable-panel structure with proper, linkable, indexable pages per employer.
- Make the site fully public (no password protection) for discoverability and shareability.
- Optionally refresh the visual layout to feel closer to the reference sites than the current Framer template.
- Ensure the CV PDF is hosted on the domain (not Google Drive).
- Use the site itself as a product-craft signal through polished responsive UI, thoughtful interaction details, and high-quality light/dark theme execution.
- Treat shared links as a first-class experience with strong page metadata and intentional social previews.

## 4. Success Criteria

The site should:

- Communicate who Ellie is, what kind of design work she does, and who she works best with within the first screen or two.
- Let a visitor reach a relevant case study within 1-2 clicks.
- Make contact or inquiry pathways obvious.
- Feel premium, intentional, and specific to Ellie rather than template-driven.
- Be maintainable enough that content updates do not become a bottleneck.
- Demonstrate frontend/product design craft without feeling like a generic app demo.
- Produce useful rich previews when homepage, work, case study, and about links are shared.

## 5. Target Audiences

### Primary audiences

- Recruiters
- Hiring managers
- Design leaders

### Secondary audiences

- Other designers
- Previous collaborators
- Community / speaking / writing audiences

## 6. Core User Questions

Visitors should be able to answer these quickly:

- Who is Ellie?
- What kind of UI/UX and product design problems does she solve?
- What is the quality and depth of her work?
- What outcomes has she driven?
- What does it feel like to work with her?
- How can I contact her?
- Has she worked on meaningful, high-caliber products and systems?
- Can she simplify complexity into clear user journeys and information architecture?

---

## 7. Current State Audit

*Conducted 2026-05-16 against the live site at earle.co.nz. Phase 1–2: static extraction and live browser inspection. Phase 3: re-audit after Ellie fixed a WORK dropdown navigation bug that had been preventing access to case study detail pages.*

### Platform and hosting

Built in Framer. Hosted on Framer CDN (Sydney / ap-southeast-2 region). Five published pages: `/`, `/my-work`, `/my-work/southern-cross`, `/my-work/be-intent`, `/my-work/other-design-work`.

### Site architecture (post-bugfix)

The site is structured as follows:

- **`/` (Homepage)** — hero, all four employer overview cards, all nine testimonials, footer.
- **`/my-work`** — detailed case studies for House of Travel only (three projects with expandable "View details" panels).
- **`/my-work/southern-cross`** — four Southern Cross Health Insurance (SCHI) case studies (full content, expandable panels).
- **`/my-work/be-intent`** — four Be Intent case studies (full content, expandable panels).
- **`/my-work/other-design-work`** — four Other Design Work items (expandable panels).

A WORK dropdown navigation bug previously caused clicking Southern Cross / Be Intent / Other Design Work to navigate back to homepage sections instead of the detail pages. Ellie fixed this on 2026-05-16.

### Navigation

Two nav items: HOME (scrolls to hero on `/`) and WORK (dropdown). The WORK dropdown links to each employer's detail page: `/my-work` for House of Travel and the four `/my-work/*` pages for the others.

### Homepage — hero section

**Headline:**
> "Ideas shaped by curiosity & empathy lead to truly meaningful design experiences."

**Body copy (italic):**
> "Over my five years of experience, I've learned two things. First, that I know nothing, and I'll be forever asking questions. Second, users tend to know what they want— it's my job to dig deeper, and find why they want it."

**CTA:** "Download CV" button (orange outline) → Google Drive PDF

**Contact icons (right-side floating):**
- LinkedIn profile link
- Phone link
- Email link

*Note: contact information IS present on the site, but only as small floating icons on the right side of the homepage. It is easy to miss and not surfaced through the primary content hierarchy.*

### Homepage — Work Experience section

Four employer cards with title, paragraph description, preview image, and "View projects" button.

**House of Travel Holdings**
> "At House of Travel, I had the opportunity to help shape how UX design was understood and applied across the business. While I was initially brought in for project-based work across five value streams, the role quickly evolved into something broader—embedding design into everyday workflows and helping teams adopt a more human-centred mindset."

Preview image: Three design system cards — HOT Internal Tools, Content Orchestration (Config portal), nimble Corporate Travel — all labelled "Design System". HOT card tagged "In progress"; nimble card tagged "powered by orbit".

**Southern Cross Health Insurance**
> "I was an enabler for the value stream called 'Digitising Core Insurance', which aimed to give members (policyholders) the tools to understand and use their insurance more effectively. The four Digitising squads worked primarily in the user portal My Southern Cross which is a logged-in platform to view & make simple changes to your policy."

Preview image: My Southern Cross portal UI — "Need some help?" page with three options (Speak to Our Team, Find Answers, Give Feedback) and a callback queue confirmation screen ("Thanks, [Firstname]. You're in the queue!"). Desktop and mobile views.

**Be Intent (Āta Hihiko)**
> "Be Intent is a health & wellbeing tool, which is accessible via a mobile app or online platform. It offers a variety of tools to help users live a happier, healthier life."

Preview image: Mobile app screens — "Choose My Day" feature with a mood/state selection wheel, wellbeing tracking pie charts, content cards.

**Other design experience**
> "Before I became a UX designer, I was a multidisciplinary graphic designer with a variety of interests. This is some work that drew me into UX as a career."

Preview image: Graphic design piece ("Half Full" illustration).

### Homepage — Feedback section

Nine testimonials. Full text captured:

| Name | Role | Key quote |
|---|---|---|
| Charlotte | UX Designer | "…you bring a joyful and pleasant energy… You clearly know your stuff and are able to suggest alternative solutions… You truly have an ability to make people feel at ease and comfortable to share raw ideas." |
| Robert | E-Commerce Manager | "Ellie demonstrated great skills in the Adobe suite and fantastic enthusiasm… able to work to deadlines and cope well under pressure… loves being part of a design team where she can bounce ideas off her peers." |
| Alex | Senior Software Engineer | "When we collaborated on the Claims tracker feature… we worked together seamlessly. You are always open for feedback, pay attention to details, and able to quickly adapt the design based on stakeholder's feedback!" |
| Cass | CX Designer | "You step in and help wherever you can… we work great as a team, bouncing ideas and perspectives off each other. While you are the design expert you are happy to take suggestions from others." |
| Ning | UX Designer | "…your eagerness to learn and dive into unfamiliar territories… You proactively familiarised yourself with native app project and app design system… Your enthusiasm and positive attitude make you a joy to work with." |
| Vineet | Mobile Software Engineer | "…thorough professional, very enthusiastic, passionate… Our initial conversations led to the inception of creating re-usable components for Android. This mobile design system… is currently being used for developing the Manage my Cover feature." |
| Manish | Senior Business Analyst | "Ellie is highly proactive in ensuring the UX designs accurately reflect the members' perspectives… pays meticulous attention to the details… ensures that the designs are suitable for accessibility purposes… guarantees that the final product is user-friendly and inclusive." |
| Fiona | Learning & Capability Specialist | "…so impressed with your energy and enthusiasm while helping [Department Name] create a new platform… receptive to feedback, gave clear timeframes… a fantastic example of what great cross departmental collaboration is all about." |
| Laura | Lead UX Designer | (Visible in browser, full text not captured — noted for follow-up.) |

### `/my-work` — House of Travel case studies

Three projects with expandable "View details" panels. All visual artifacts are embedded as static images in the Framer page.

#### Project 1: Bringing Design Thinking to House of Travel

**Summary:** Sole UX Designer. Raised awareness of UX design and embedded it in development workflows across the business.

**Visual artifact:** A UX decision flowchart ("Does this work involve data moving between systems or components?") — a decision tree Ellie created to help teams know when to involve UX. The tree covers backend-to-backend, backend-to-frontend, frontend-to-backend, and frontend reorganisation scenarios, with outcomes ranging from "UX not required" to "Involve UX now" to "Involve UX & contractor."

**Expanded project details:**
- Champion UX adoption by embedding design into existing development workflows without disrupting team processes.
- Raise awareness of human-centred design and demonstrate the value of considering user needs early in the lifecycle.
- Define how and when to engage a designer, clarifying the UX skillset, its overlap with other roles (BA, Product), and the distinction between UX and UI.
- Run workshops to onboard teams to Figma and FigJam.
- Establish a clear Figma file structure ensuring designs are accessible, scalable, and maintainable across teams.

#### Project 2: Design System Development & Maintenance

**Summary:** Constructed three design systems for HOT's internal products.

**The three design systems:**
1. **HOT Internal Tools Design System** — for internal-facing tools (tagged "In progress" as of current site)
2. **Content Orchestration / Config Portal Design System** — for content/configuration tooling
3. **nimble Corporate Travel Design System** — for the Nimble corporate travel product (powered by Orbit)

**Visual artifact:** A detailed design system preview showing the typography scale (H1–H6 in Plus Jakarta Sans, with weights, sizes, and letter spacing specs) and colour palette (Neutrals/Base: Orbit White, Orbit Black, Greys; Primary: Dark Teal through Pale Teal with hex codes; Secondary: Burnt Orange, Orange, Pale Orange).

**Expanded project details:**
- All three systems followed atom → molecule → template inheritance.
- All assets built with autolayout, consistent padding, and naming conventions.
- Colour palettes constructed using primary and semantic token variables in Figma.
- Typography layout guide with style names, specs, and usage examples.
- Page sizing layouts: Desktop L, Laptop S, Tablet, Mobile — with appropriate grids and spacing guides.
- Interactive assets (buttons, checkboxes, form fields, dropdowns, nav menus) balanced simplicity with prototype usability.
- Templates created with autolayout mirroring how a developer would structure a div container — clean, responsive, and consistent — so developers could quickly extract meaningful information from inspecting assets.

#### Project 3: Tripbuilder Checkout API

**Summary:** Designed the checkout flow for travel consultants managing multi-stop itinerary bookings in HOT's Nezasa/TripBuilder tool.

**Visual artifacts:** Two UI screenshots — Step 1 "Let's get started" (Add to Folder / Create New Folder options) and Step 2 Participants (Search Profiles / Use Folder / Create New Profile, with client search results table showing a test profile).

**4-step flow:** Get Started → Participants → Activities → Confirm & Process

**Expanded project details:**
- Problem: Consultants manually filled required customer information fields. The system already had access to this data via the mid-office booking management system.
- Solution: Auto-populate customer fields from an existing profile; ability to create a new profile manually if needed; save as quote option for simpler cases.
- Activities step: assign participants to activities, add provider-required information.
- Confirmation step: consultant and customer acknowledge booking terms; system syncs with mid-office and sends an itinerary to the customer.
- Process: clickable wireframe prototype → iterative feedback → high-fidelity design → stakeholder/user prototype.
- Outcome: Overwhelmingly positive test user feedback; majority completed the flow first time without getting lost. Feature shipped and is now live.
- Context: Designed as the first step toward a larger consolidated booking management tool — needed to be simple and scalable.

### `/my-work/southern-cross` — Southern Cross Health Insurance case studies

Four projects with expandable panels. Full content confirmed post-bugfix.

#### SCHI Project 1: Procedure Checker

**Summary:** A searchable tool for members to check whether a procedure is covered under their policy — before booking an appointment.

**Measurable outcome:** 4,000+ searches within the first 24 hours after launch.

**Problem:** Members were unsure what their policy covered and were either calling SCHI (adding call volume) or making uninformed appointments. The Procedure Checker aimed to reduce both.

**Design details:**
- Multi-level information architecture: search → conditions of cover → next steps, with soft handoffs at each stage.
- Worked within significant legal and technical constraints ("design within confines").
- Outcome data suggests high demand that wasn't being served by existing pathways.

#### SCHI Project 2: File Storage Restructure

**Summary:** Redesigned how the design team's Figma files were structured — moving from a team-based to an environment-based organisation model.

**Problem:** Existing Figma file structure led to poor visibility, limited reusability, slow handoffs, and a lack of shared understanding across the design team.

**Design details:**
- Implemented an environment-based Figma structure (not team-based) — files organised by product environment rather than by who owns them.
- Executed in three phases.
- Goals: improve visibility of design assets, increase reusability of components, enable faster handoffs, build shared understanding across designers and developers.
- Relevant to showcase: demonstrates systems thinking and design ops capability, not just UI output.

#### SCHI Project 3: Manage My Cover

**Summary:** Designed a member-facing flow for managing health insurance policy coverage — specifically adding and removing insured people.

**Measurable outcomes:** Decreased churn rates; decreased call volumes.

**Design details:**
- 4-step flow to manage policy changes.
- Content-heavy screens due to the nature of insurance policy data.
- Complex cost maths — changes affect premium calculations, which had to be surfaced clearly without overwhelming users.
- Ellie navigated the tension between regulatory/insurance complexity and a clean, understandable UX.

#### SCHI Project 4: Click to Contact / Click to Action

**Summary:** A contextual "Need help?" feature surfacing contact and callback options at the right moments in the member journey.

**Measurable outcomes:** Improved speed-to-answer; improved call completion rate.

**Design details:**
- Callback functionality delivered via Addons/Tahi integration.
- Placed in an expandable help section accessible throughout the portal.
- Phase 2 extended placement to in-situ locations within urgent or high-friction processes — so help appears contextually, not just in a sidebar.
- This is the feature shown in the homepage preview image (the "Need some help?" UI and callback confirmation screen).

### `/my-work/be-intent` — Be Intent case studies

Four projects with expandable panels. Full content confirmed post-bugfix.

#### Be Intent Project 1: To Do Lists

**Summary:** Designed a daily task management feature for the Be Intent app.

**Design details:**
- Three top priorities per day — keeps the task list focused and achievable.
- Notification delivered at a time chosen by the user.
- Designed for under 2 minutes of interaction — low friction, habit-friendly.
- Includes a "later" tab for capturing additional items without cluttering the primary view.

#### Be Intent Project 2: Choose My Day Redesign

**Summary:** Redesigned Choose My Day — the cornerstone mood and intention-tracking tool in the Be Intent app.

**Design details:**
- Used at morning and evening reflection — high engagement required from users.
- Core to the Be Intent value proposition; needed to feel meaningful and worth returning to.
- Redesign focused on the selection experience and the emotional tone of the interaction.

#### Be Intent Project 3: Web Navigation Redesign

**Summary:** UX course project — redesigned the Be Intent web platform's navigation to increase user engagement.

**Design details:**
- Applied structured UX process as part of a formal course.
- Focus on navigation architecture as the lever for improving engagement.
- Good example of applying professional UX methodology to a real product in a learning context.

#### Be Intent Project 4: Other Be Intent Projects

**Summary:** Additional smaller Be Intent features.

**Design details:**
- Notification screen design.
- My Intents page — managing feed frequency and content type preferences.
- End-of-day rating system — tracking mood alongside Be Intent effectiveness, creating a feedback loop for the product.

### `/my-work/other-design-work` — Other Design Work

Four items with expandable panels.

#### Other Design Project 1: Animation & Motion Graphics

**Summary:** Motion graphics and character animations created for Be Intent.

**Design details:**
- Applications: onboarding videos, activity animations for quests, and in-app UI elements.
- Experimented with multiple visual styles to define a distinctive "Be Intent" aesthetic.
- Demonstrated ability to learn and apply new technical skills (character rigging, motion design).

#### Other Design Project 2: M.E. Quest Design

**Summary:** Designed M.E. (My Energy) — an eight-part seminar series ("Quest") for high school students, run on the Be Intent platform.

**Design details:**
- Collaboration between Skylight and Be Intent.
- Target audience: at-risk students aged 13–16.
- Goals: help students learn about themselves, boost confidence, make social connections, and "be their best selves."
- An example of designing for a sensitive, high-stakes audience with wellbeing implications.

#### Other Design Project 3: ACG Education to UP Education Rebrand

**Summary:** Led brand development for the UP Education rebrand when ACG Education split from its parent company.

**Design details:**
- Design team of three.
- Worked with a creative agency who provided the basic static logo and a colour theme mood board.
- From those inputs, the internal team created the full brand and brand guidelines.
- Scope: brand identity, visual language, and guidelines built on the agency's starting point.

#### Other Design Project 4: Print Layout & Infographic Design

**Summary:** Pre-UX graphic design work — prospectuses, magazines, and infographics.

**Design details:**
- Shown: a prospectus for Campbell Institute, a school offering English courses for overseas students.
- Design challenge: conveying a lot of information clearly for an audience requiring simple, intuitive diagrams and images.
- Ellie notes this is what drew her toward UX — finding clarity in complexity.

### What works on the current site

- The headline is strong and distinctive — preserve verbatim.
- Contact details are present (LinkedIn, phone, email) — but buried in floating icons, not surfaced as a clear CTA.
- Nine testimonials with full text is substantial social proof.
- HOT case studies have solid bones: visual artifacts, process description, outcomes.
- The UX decision flowchart is a compelling artefact that demonstrates strategic thinking beyond pure UI.
- The design system preview (typography + colour palette) demonstrates craft and rigour.
- The Tripbuilder UI screenshots are clear and professional.
- SCHI has four full projects with measurable outcomes — this is strong material, not just an overview.
- Be Intent has four projects covering app design, web UX, and motion — more range than expected.
- The Be Intent and Southern Cross preview images convey real product work at a glance.

### Current limitations and migration opportunities

- **Contact is buried.** Phone, email, and LinkedIn are floating icons — easy to miss and not accessible on `/my-work` or any detail page. No contact page or section exists.
- **The WORK dropdown was misleading** (now fixed by Ellie). Previously, three of the four dropdown items navigated to homepage sections instead of detail pages. Fixed 2026-05-16.
- **No About page.** No structured bio, skills list, or career background outside the homepage blurb.
- **CV hosted on Google Drive.** Should be hosted on the domain.
- **No individual case study URLs** per project within an employer. The employer pages exist, but there are no linkable pages per individual project.
- **The homepage mixes too many roles.** Hero + work overview + testimonials all on one page dilutes each section's impact.
- **Employer-tab structure limits SEO.** Content split across tabs and JS-loaded sections is not crawlable.
- **Encoding bug.** "Nezasa's" renders correctly in the browser (the static HTML had a UTF-8 issue) — confirm it is correct in the source before migrating.
- **Laura's testimonial not fully captured.** Noted for follow-up.

---

## 8. Current IA / Sitemap

```
earle.co.nz/                                (homepage)
├── Hero: headline + CV download + contact icons
├── Work Experience
│   ├── House of Travel Holdings             (card → /my-work)
│   ├── Southern Cross Health Insurance      (card → /my-work/southern-cross)
│   ├── Be Intent                            (card → /my-work/be-intent)
│   └── Other design experience             (card → /my-work/other-design-work)
└── Feedback (9 testimonials)

earle.co.nz/my-work                         (House of Travel)
├── Bringing Design Thinking to HOT          (expandable panel)
├── Design System Development               (expandable panel)
└── Tripbuilder Checkout API                (expandable panel)

earle.co.nz/my-work/southern-cross          (SCHI — 4 projects)
├── Procedure Checker                        (expandable panel)
├── File Storage Restructure                 (expandable panel)
├── Manage My Cover                          (expandable panel)
└── Click to Contact / Click to Action      (expandable panel)

earle.co.nz/my-work/be-intent               (Be Intent — 4 projects)
├── To Do Lists                              (expandable panel)
├── Choose My Day Redesign                   (expandable panel)
├── Web Navigation Redesign                  (expandable panel)
└── Other Be Intent Projects                (expandable panel)

earle.co.nz/my-work/other-design-work       (Other — 4 items)
├── Animation & Motion Graphics             (expandable panel)
├── M.E. Quest Design                        (expandable panel)
├── ACG to UP Education Rebrand             (expandable panel)
└── Print Layout & Infographic Design       (expandable panel)
```

No About, Contact, or Resume pages exist. No individual project-level pages exist (all projects live within employer pages as expandable panels).

---

## 9. Content Inventory

### Confirmed existing content

| Item | Location | Quality | Action |
|---|---|---|---|
| Headline copy | Homepage hero | Strong — preserve verbatim | Migrate |
| Homepage blurb (italic body) | Homepage hero | Good — tighten slightly | Migrate + refine |
| HOT employer card paragraph | Homepage | Good | Migrate + strengthen |
| SCHI employer card paragraph | Homepage | Good intro context | Use as case study opener |
| Be Intent employer card paragraph | Homepage | Adequate | Use as context |
| Other Design Experience paragraph | Homepage | Pre-UX work | Lower priority / cut |
| 9 testimonials (full text) | Homepage | Strong — use selectively | Curate 3–4 for homepage; rest to case studies |
| UX decision flowchart image | /my-work HOT | Compelling strategic artefact | Migrate |
| Design system preview (type + colour) | /my-work HOT | Strong craft signal | Migrate |
| Tripbuilder UI screenshots | /my-work HOT | Clear and professional | Migrate |
| "Bringing Design Thinking" expanded detail | /my-work HOT | Good — 5 clear goals | Rewrite as narrative |
| Design System expanded detail | /my-work HOT | Strong — technical depth | Rewrite as case study |
| Tripbuilder expanded detail | /my-work HOT | Best HOT project — has process + outcome | Migrate + strengthen |
| Procedure Checker | /my-work/southern-cross | Strong — 4,000+ searches in 24hrs | Lead SCHI case study |
| File Storage Restructure | /my-work/southern-cross | Good design ops angle | Include in SCHI narrative |
| Manage My Cover | /my-work/southern-cross | Strong — churn + call volume outcomes | Include in SCHI narrative |
| Click to Contact / Click to Action | /my-work/southern-cross | Good — speed-to-answer outcome | Include in SCHI narrative |
| To Do Lists | /my-work/be-intent | Solid feature design | Lower launch priority |
| Choose My Day Redesign | /my-work/be-intent | Core feature — good storytelling potential | Lower launch priority |
| Web Navigation Redesign | /my-work/be-intent | UX course project | Lower launch priority |
| Other Be Intent Projects | /my-work/be-intent | Supporting material | Lower launch priority |
| Animation & Motion Graphics | /my-work/other-design-work | Interesting range signal | Keep for personality section |
| M.E. Quest Design | /my-work/other-design-work | Interesting social impact angle | Keep if space |
| ACG to UP Rebrand | /my-work/other-design-work | Brand design experience | Keep if space |
| Print Layout & Infographic design | /my-work/other-design-work | Pre-UX background | Cut or de-emphasise |
| Southern Cross UI screenshot | Homepage | Shows real product work | Migrate into SCHI case study |
| Be Intent UI screenshots | Homepage | Shows real product work | Migrate into Be Intent case study |
| CV PDF | Google Drive | Exists | Re-host on domain |
| Contact info (LinkedIn, phone, email) | Homepage (icons) | Exists but buried | Surface prominently |

### Assets to extract from current site

All visual assets embedded in the current Framer site should be extracted and reused in the new build. These include all UI screenshots, design artefacts, employer preview images, and any motion/video content. No new assets need to be produced.

Laura's testimonial full text was not captured in the audit — retrieve before build.

---

## 10. Recommended Launch IA

```
earle.co.nz/
├── /work
│   ├── /work/house-of-travel          (featured — design systems + Tripbuilder)
│   ├── /work/southern-cross           (featured — Digitising Core Insurance)
│   ├── /work/be-intent                (featured — daily wellbeing rituals)
│   └── /work/other-design-work        (earlier work — career-origin context)
├── /about
└── Contact section on homepage (or /contact)
```

**Homepage stays narrow:** the homepage continues to surface only two
featured cards (House of Travel and Southern Cross) per §11. Be Intent
exists as a full case study but is reached via `/work`, not from the
homepage.

**Not launching (defer to v2):**
- Separate Resume page (PDF download from homepage / About is sufficient)

### Rationale

- HOT and SCHI are the launch flagships and the homepage surfaces them as
  the two featured cards.
- Be Intent ships as a full case study because the content held up better
  than the original assessment suggested and the redesigned ritual /
  habit / navigation themes are credible product design work.
- Other Design Work ships as a supporting page (`/work/other-design-work`)
  framed as career-origin context rather than as product design work.
- SCHI now has four projects with measurable outcomes (churn, call volume,
  4,000+ day-one searches) — this is launch-ready material.
- Individual URLs per case study make them linkable and indexable.
- About page answers the recruiter question "who is this person" without
  the homepage having to carry that weight.
- Contact moved from buried floating icons to a clearly surfaced section.

---

## 11. Homepage Recommendation

The homepage should be a sharp positioning and credibility layer. Proposed structure:

1. **Nav** — Logo / name | Work | About | Contact (or CV link)
2. **Hero** — Headline (preserve current) + 1–2 sentence positioning sub-copy + "View work" CTA + "Download CV" secondary CTA
3. **Featured work** — 2 cards (House of Travel, Southern Cross) with title, one-line summary, and link to case study
4. **Selected testimonials** — 3–4 curated quotes (not all nine)
5. **Light contact strip** — Email + LinkedIn, clearly surfaced

### What to cut from the current homepage

- The four employer "overview" card sections (replace with 2 featured case study cards)
- All nine testimonials displayed at once (curate to 3–4; rest to case study pages)
- The floating contact icons (replace with a visible contact section)

---

## 12. Case Study Migration Notes

### House of Travel — recommended structure

The three HOT projects are better understood as a single House of Travel case study with three themes, rather than three separate case studies. The "Bringing Design Thinking" project provides the context; Design Systems and Tripbuilder are the two strongest proof points.

**Recommended House of Travel case study structure:**

- **Context:** Sole UX Designer in an established business with no prior design practice. Role evolved from project-based work across five value streams to embedding design in workflows company-wide.
- **Theme 1 — Establishing design practice:** Created the UX decision flowchart; ran Figma/FigJam workshops; clarified UX vs BA vs Product vs UI; established Figma file structure.
- **Theme 2 — Design systems (strongest signal):** Built three design systems (HOT Internal Tools, Content Orchestration, nimble Corporate Travel) using atom → molecule → template model, semantic tokens, autolayout matching developer div structure.
- **Theme 3 — Shipped product work (Tripbuilder):** 4-step checkout flow; auto-populated profiles from mid-office; wireframe → high-fidelity → prototype; shipped and live.
- **Outcome:** Feature shipped; test users overwhelmingly positive; design practice established from scratch.

**Copy fixes needed:**
- Remove "Nezasa's" encoding concern (renders correctly in browser — check source)
- Rewrite from first-person informal to confident, outcome-forward voice

### Southern Cross Health Insurance — recommended structure

SCHI has four full projects with measurable outcomes — this is strong, launch-ready material. The case study should be framed around the "Digitising Core Insurance" value stream and the challenge of making a complex insurance product feel simple and usable for members.

**Recommended SCHI case study structure:**

- **Context:** Embedded in the "Digitising Core Insurance" value stream. Designing for the logged-in My Southern Cross member portal. Users are policyholders navigating insurance decisions that have real financial and health consequences.
- **Project 1 — Procedure Checker (lead project):** 4,000+ searches in 24 hours — this is the headline outcome. Multi-level IA with soft handoffs. Designed under significant legal/technical constraints. Strong example of making regulatory content user-accessible.
- **Project 2 — Manage My Cover:** Decreasing churn and call volumes through a clean 4-step flow for policy changes. Demonstrates ability to handle cost-math complexity and content-heavy screens without overwhelming users.
- **Project 3 — Click to Contact / Click to Action:** Contextual help that improved speed-to-answer and call completion. Phase 2 extended into urgent in-situ flows — shows iterative thinking.
- **Project 4 — File Storage Restructure (supporting):** Design ops improvement — environment-based Figma structure with 3-phase rollout. Best used as a sidebar or "how I work" note rather than a lead project.
- **Overall theme:** Simplifying complex insurance decisions for real people. Measurable outcomes on multiple fronts (self-service, call deflection, engagement).

### Testimonials

The nine testimonials represent a mix of people Ellie has worked with across her career. No employer attribution is needed — present them as a collective signal of how she works, not as employer-specific endorsements. Curate 3–4 for the homepage based on what they say about her ways of working, not where she worked. Laura's full testimonial text has not been captured — follow up to retrieve it.

### Be Intent — defer to v2

Be Intent has four documented projects covering app design, web UX, and motion graphics. The content is real and richer than the homepage overview suggested. However, it is lower priority than HOT and SCHI for the target roles and hiring context. Defer to a v2 release.

When it is built, the strongest storylines are:
- Choose My Day redesign (cornerstone feature, high emotional stakes — good UX narrative)
- To Do Lists (simple product spec with clear design constraints — sub-2-minute habit loop)
- Web navigation redesign (structured UX process applied to a real product)

### Other Design Work — archive or personality section

The four Other Design Work items (motion graphics, M.E. Quest, UP Education rebrand, print/infographic) are pre-UX graphic design and creative work. They are not relevant to product designer hiring but may add character. Options:
- Cut entirely from the new site
- Reference briefly in the About page as context for the design career origin story
- If keeping, frame as "before I was a UX designer" — not as core portfolio work

---

## 13. Contact / Resume Handling

### Contact (corrected from initial audit)

Contact details DO exist on the current site — LinkedIn, phone, and email links — but only as small floating icons on the right side of the homepage. They are not present on any other page, not labelled, and are easy to overlook. A recruiter who only visits the work page has no obvious way to make contact.

**Launch requirement:** Surface contact prominently. Minimum: a clear contact section at the bottom of the homepage with email address and LinkedIn link visible as text (not just icons). The public phone number can be omitted for launch. A simple `/contact` page is optional but not required.

### Resume / CV

Currently hosted on Google Drive. At launch:
- Host the PDF directly on the domain (e.g. `earle.co.nz/ellie-earle-cv.pdf`)
- "Download CV" button in the homepage hero (preserve this pattern — it is well-placed)
- Also link from the About page

---

## 14. Visual / Brand Direction

### What the current site signals

The current site uses a dark navy hero section transitioning to a light grey content area. The overall feel is clean and considered. Typography is confident. The colour accent is orange (used on the "Download CV" button). The "Ellie Earle" logotype in the nav uses a script-style font.

**Typography in use:**
- Headings: Plus Jakarta Sans (SemiBold / Bold)
- Body: Inter
- Accent / mono: Fragment Mono, Josefin Sans
- Nav logotype: Script / calligraphic style

**Colour palette (from design system artefact — HOT brand, not site brand):**
- Neutrals: Orbit White, Orbit Black, Grey-700 → Grey-100, Orbit Grey-50
- Primary: Dark Teal (#003832), Teal (#003832), Teal Blue (#007FA5, marked NEW), Aquamarine (#7DC0D2), Pale Teal (#D2ECED), #E8F7F9
- Secondary: Burnt Orange (#D3645E), Orange (#AC4E1E), Pale Orange (#F4D7CA)

*Note: the above is the HOT design system palette, not Ellie's personal brand palette. The site's own colour choices appear to be navy, off-white, and orange.*

### Design principles for the new site (confirmed)

- Editorial rather than template-like
- Strong typography with clear hierarchy
- Light and dark modes in v1, both treated as intentional brand expressions rather than simple colour inversion
- Confident, restrained motion (if any)
- Premium but not overly polished or corporate
- Personality without sacrificing professionalism
- Minimal enough that the work speaks for itself
- Avoid busy composition and flashy animation
- Rich enough in interaction and component craft to demonstrate product/front-end sensibility

### Open brand questions

- What should the personal brand palette be? The current orange accent is distinctive — worth keeping?
- Should the script logotype ("Ellie Earle" in nav) be preserved or replaced with a cleaner wordmark?
- How should the light and dark themes relate to each other visually?
- How far should personality show up in copy and motion?

### Reference sites (primary inspiration source)

The new site should draw its visual direction primarily from Juliann Mapletoft's site, with the other references used as secondary inspiration. The current site is a starting point for content and assets, not for aesthetic direction.

- Primary reference: https://www.juliannmapletoft.com/
- Secondary reference: https://naomicreates.co.za/
- Secondary reference: https://karoliskosas.com/

---

## 15. Platform & CMS

**Stack: Next.js + Keystatic + Vercel.**

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js App Router | React-first, strong Vercel fit, supports richer interaction craft while keeping content pages server-rendered/static where possible |
| Dev environment | Nix flake | Provides the base local toolchain consistently across machines |
| Package manager | pnpm | Fast, deterministic installs and clean CI support |
| Styling | Tailwind CSS + shadcn/ui | Tailwind for layout/system styling; shadcn as editable component source, not a generic template |
| Testing | Vitest + React Testing Library + Playwright | Functional/component tests plus browser-level smoke tests |
| Dependency hygiene | Knip | Detects unused dependencies, files, and exports as the project evolves |
| CMS | Keystatic local mode first | Start with local editing during the build; GitHub/Cloud-backed editing can be added later |
| Hosting | Vercel (free hobby tier) | Auto-deploys from GitHub on every push |
| Repo & CI/CD | GitHub + GitHub Actions + Vercel GitHub integration | CI checks run before merge; Vercel handles preview and production deployments |
| Domain | earle.co.nz → Vercel | DNS update required at launch |

**Editing model for build phase:** Use Keystatic local mode first so content structure can be developed quickly. GitHub/Cloud-backed browser editing can be configured later when the content model is stable.

**What is and isn't editable via CMS:** Copy, case study content, testimonials, CV file link — yes. Layout, visual design, page structure — no (code change required).

**Technical positioning:** The site should be built as a content-led portfolio, not a SaaS app. Use React and shadcn where they improve the visible experience, but keep SEO-critical content server-rendered and avoid unnecessary client-side state.

---

## 16. Technical / Infrastructure

- Hosting: Vercel.
- Analytics: Vercel Analytics included at launch.
- CI: GitHub Actions running install, Biome checks, TypeScript typecheck, Vitest, and production build. Running all commands through `nix develop` in CI is preferred eventually, but can be a later hardening step if it slows setup.
- Formatting/linting: Biome.
- Functional testing: Vitest + React Testing Library.
- Browser/UI testing: Playwright smoke tests available as a local script for core routes and interactions.
- Dependency hygiene: Knip available as a local script.
- Theme: light and dark mode in v1 using a token-based theme system; default to system preference with a visible toggle.
- Sharing: route-level metadata, canonical URLs, Open Graph/Twitter card metadata, and intentionally designed static social preview images.
- Repository shape: Next.js app at repo root; planning docs remain in `docs/`; extracted source assets move to `_build/source-assets/`.
- Contact: email address and LinkedIn as visible text at minimum; simple form optional.
- No scheduling, email capture, or e-commerce integrations needed at launch.
- All launch content public — no password protection.
- Custom domain: earle.co.nz already configured and working.

---

## 17. Risks / Gaps Before Build

| Risk / Gap | Priority | Notes |
|---|---|---|
| SCHI case study needs narrative prose | High | Four projects with bullet-point content exist; need cohesive written narrative before build |
| Visual artefacts for SCHI not fully captured | High | Only the "Need help?" preview image confirmed; screenshots for Procedure Checker, Manage My Cover, etc. needed |
| Contact is buried, not absent | Medium | Exists as floating icons — new site should surface email and LinkedIn visibly; phone can be omitted for launch |
| Laura's testimonial not fully captured | Low | Full text not extracted — needs follow-up |
| CV ready to re-host | Low | PDF is ready; just needs to be moved from Google Drive to the domain at build time |
| No About page content | Medium | Bio and background need to be written |
| Positioning sub-copy not yet drafted | Medium | Headline is strong; the 1–2 sentence sub-copy below it needs to be written |
| Platform implementation complexity | Medium | Next.js + React/shadcn gives more visible craft headroom than Astro, but requires discipline to avoid overbuilding a content site |
| Brand direction not locked | Medium | Colour, type, visual language still open |
| Dark mode QA | Medium | Light and dark themes are v1 scope and need contrast, image, and interaction QA |
| Sharing preview QA | Medium | Public routes need titles, descriptions, canonical URLs, and social preview images that work when links are shared |
| ~~Be Intent content (launch defer)~~ | Closed | Resolved in slice 10 — Be Intent shipped as a full launch case study and Other Design Work as a supporting page |

---

## 18. Working Decisions

The following decisions are confirmed and should be treated as locked unless explicitly revised:

- Primary goal: full-time role
- Primary target roles: mid-to-senior UI/UX designer, product designer
- Highest-priority audiences: recruiters and hiring managers
- Tone: employer-facing with a dash of personality
- Launch content: four case studies — House of Travel and Southern Cross
  as the homepage-featured pair; Be Intent as a third full case study
  reached via `/work`; Other Design Work as a supporting `/work` page
  framed as earlier multidisciplinary work
- Privacy model: public site, no password protection
- Maintenance model: Ellie can update copy and add projects without code
- Key work themes: design systems, scalable UX foundations, consistency, product/development velocity
- Strength profile: balanced hybrid of UI craft and UX/product thinking; particular strength in rethinking user journeys and simplifying IA
- Preferred company profile: product-led teams across startup, scale-up, enterprise, health, fintech, SaaS
- Explicit avoidance: roles that are primarily marketing-led or misaligned with product-led design work
- Homepage structure: sharp intro — hero + 2 featured case study cards + curated testimonials + contact
- Resume treatment: PDF hosted on domain, "Download CV" in hero
- Platform: Next.js App Router + Keystatic CMS + Vercel hosting
- Technical stack: Nix flake, pnpm, TypeScript, Tailwind CSS, shadcn/ui, Vercel Analytics, Biome, Vitest, React Testing Library, local Playwright smoke tests, local Knip script, GitHub Actions CI
- Repository shape: Next.js app becomes the repo root; planning docs remain in `docs/`; extracted source assets move to `_build/source-assets/`
- Theme: light and dark mode included in v1; default mode is system with a visible toggle
- Sharing: public routes get first-class metadata and intentionally designed static social previews
- Technical intent: the portfolio site itself should demonstrate product/frontend craft, while remaining content-led and maintainable
- Editing model: start with Keystatic local mode; GitHub/Cloud-backed browser editing can be configured later
- Visual direction: use juliannmapletoft.com as the primary reference, with naomicreates.co.za and karoliskosas.com as secondary references
- Testimonials: present as a mix of collaborators across Ellie's career; no employer attribution needed
- CV: ready to publish — re-host on domain at build time
- Assets: all visual assets (images, UI screenshots, artefacts) to be extracted from the current site and reused
- Analytics: Vercel Analytics included at launch
- Contact: email + LinkedIn surfaced as visible text, not just icons
- Content drafting: initial homepage positioning, About copy, and case study narrative can be drafted from the PRD first, then reviewed/refined

---

## 19. Open Decisions

The following need to be resolved before or during the design phase.

### Visual direction

1. Should the orange accent colour be preserved in the new site?
2. What role should dark/navy sections play within the broader light/dark theme system?
3. Should the "Ellie Earle" script logotype be preserved or replaced with a cleaner wordmark?
4. Which visual tropes should be avoided?

### Sharing

5. Final content and visual direction for static Open Graph preview images.

### Content

6. Laura's testimonial — retrieve full text before build.

---

## 20. Recommended Next Steps

1. **Archive source assets** — Keep planning docs in `docs/` and move extracted Framer source assets into `_build/source-assets/` before scaffolding the production app at repo root.
2. **Lock visual direction** — Use juliannmapletoft.com as the primary reference, with the other references as secondary inputs, and decide on palette, type, logotype, and layout approach before design begins.
3. **Scaffold the Next.js app** — Build at repo root with Nix, pnpm, TypeScript, Tailwind CSS, shadcn/ui, Keystatic, next-themes, Vercel Analytics, Biome, Vitest, React Testing Library, Playwright, Knip, and GitHub Actions CI.
4. **Build IA skeleton** — Create the target page structure (/, /work, /work/house-of-travel, /work/southern-cross, /about, /keystatic, contact section).
5. **Define CMS schema** — Model homepage, about page, case studies, testimonials, settings/contact details, SEO metadata, and CV link in Keystatic.
6. **Migrate content page by page** — Populate each page with the extracted copy and curated assets from the current site.
7. **Define sharing previews** — Add route metadata, canonical URLs, Open Graph/Twitter card metadata, and preview images for launch routes.
8. **Move CV to domain** — Replace the Google Drive link with a file hosted on earle.co.nz.
9. **QA launch basics** — Check CI, production build, SEO metadata, sharing previews, accessibility, responsive behavior, dark mode, contact links, and analytics.
