import Link from "next/link";
import { notFound } from "next/navigation";

import { ArtifactFrame } from "@/components/case-study/artifact-frame";
import {
  CaseStudyProofStrip,
  CaseStudySection,
  CaseStudyShell,
  ThemeSection,
} from "@/components/case-study/shell";
import { PageShell, SectionContainer } from "@/components/layout/page-shell";
import { getCaseStudy, listCaseStudySlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type RouteParams = { slug: string };

const houseOfTravelArtifacts = [
  {
    alt: "UX decision flowchart showing when engineering and product teams should involve UX based on the type of system, data, and interface change.",
    caption:
      "A decision aid that gave squads a shared language for when UX was required, when light advice was enough, and when a contractor should be involved.",
    height: 4938,
    src: "/assets/house-of-travel/ux-decision-flowchart.png",
    title: "UX decision flowchart",
    width: 4712,
  },
  {
    alt: "House of Travel design system preview showing typography scale, neutral colours, primary teal palette, and secondary orange palette.",
    caption:
      "The systems translated UI foundations into practical Figma assets, with typography, colour tokens, auto-layout, and developer-friendly structure aligned across products.",
    height: 1140,
    src: "/assets/house-of-travel/design-system-preview.png",
    title: "Design system foundations",
    width: 1630,
  },
  {
    alt: "Tripbuilder checkout flow screens for step one getting started and step two participants, including folder options, profile search, and client results.",
    caption:
      "The checkout flow moved consultants through folder setup, participant selection, activities, and confirmation without forcing repeated manual data entry.",
    height: 456,
    src: "/assets/house-of-travel/tripbuilder-checkout-flow.png",
    title: "Tripbuilder checkout flow",
    width: 1576,
  },
];

const houseOfTravelThemes = [
  {
    eyebrow: "Theme 1",
    title: "Establishing UX practice",
    body: [
      "House of Travel did not have an embedded UX practice when Ellie joined. The first challenge was not only designing screens, but helping teams understand where design fit in their existing delivery rhythm.",
      "She created the UX decision flowchart, ran Figma and FigJam onboarding workshops, clarified the difference between UX, UI, BA, and Product responsibilities, and established a Figma structure that made design work easier to find, share, and maintain.",
    ],
    proof: [
      "A clearer intake model for teams deciding when to involve design.",
      "Shared tooling and file conventions for squads working across five value streams.",
      "A practical design presence embedded into everyday delivery rather than bolted on at the end.",
    ],
  },
  {
    eyebrow: "Theme 2",
    title: "Building reusable design systems",
    body: [
      "The strongest craft signal came through three product design systems: HOT Internal Tools, Content Orchestration, and nimble Corporate Travel. Each system needed to support different product contexts while keeping the underlying foundations consistent.",
      "The systems followed an atom-to-molecule-to-template model, used semantic colour variables, and leaned on auto-layout patterns that mirrored how developers would structure containers in code. That made the files more useful as handoff material, not just visual documentation.",
    ],
    proof: [
      "Reusable components for internal tools, configuration workflows, and corporate travel products.",
      "Typography, colour, spacing, and interaction states documented as practical Figma foundations.",
      "Template structures that helped developers inspect intent and translate layouts faster.",
    ],
  },
  {
    eyebrow: "Theme 3",
    title: "Shipping Tripbuilder Checkout API",
    body: [
      "Tripbuilder gave travel consultants a way to manage multi-stop itinerary bookings, but the checkout experience still relied on manual entry for information the business already had in its mid-office booking system.",
      "Ellie designed a four-step checkout flow: get started, participants, activities, and confirm and process. The flow could auto-populate customer details from existing profiles, support new profile creation where needed, and keep the experience scalable for a larger booking-management tool.",
    ],
    proof: [
      "Clickable wireframes moved through feedback into high-fidelity prototypes.",
      "Test users responded positively, with most completing the flow first time without getting lost.",
      "The feature shipped and is live for consultants using Tripbuilder.",
    ],
  },
];

const southernCrossArtifacts = [
  {
    alt: "Procedure Checker screens showing a knee surgery search, expandable cover conditions, and next-step guidance across desktop and mobile.",
    caption:
      "The flow translated policy detail into searchable results, expandable conditions, and stage-based next steps so members could understand what to do before booking care.",
    height: 2810,
    src: "/assets/southern-cross/procedure-checker.png",
    title: "Procedure Checker annotated flow",
    width: 2018,
  },
  {
    alt: "Manage My Cover policy comparison flow with plan details, an excess slider, benefit changes, cost totals, and mobile review screens.",
    caption:
      "The policy-change experience kept cost, excess, and benefit differences visible while moving members through a four-step self-service flow.",
    height: 1164,
    src: "/assets/southern-cross/manage-my-cover.png",
    title: "Manage My Cover policy comparison",
    width: 2176,
  },
  {
    alt: "Click to Contact flow showing frequently asked questions, Need some help options, a callback request form, and callback queue confirmation screens.",
    caption:
      "Contextual help paired contact choices with callback status, giving members a faster route to support without leaving the portal context.",
    height: 2826,
    src: "/assets/southern-cross/click-to-contact.png",
    title: "Click to Contact callback flow",
    width: 2819,
  },
];

const southernCrossThemes = [
  {
    eyebrow: "Lead theme",
    title: "Procedure Checker made policy answers searchable.",
    body: [
      "Members needed to know whether a procedure was covered before they committed to appointments, prior approvals, or specialist conversations. When that answer was hard to find, they either called Southern Cross or moved ahead with incomplete confidence.",
      "Procedure Checker gave members a clearer path: search for the healthcare service, read the conditions of cover, then move into the most relevant next step. The design had to make legal and policy constraints explicit without making the experience feel like a terms document.",
    ],
    proof: [
      "4,000+ searches in the first 24 hours after launch.",
      "Expandable results helped members inspect cover detail without losing the overall path.",
      "Soft handoffs connected each answer to the next action, including approval and provider guidance.",
    ],
  },
  {
    eyebrow: "Theme 2",
    title: "Manage My Cover reduced friction in policy changes.",
    body: [
      "Changing health insurance cover is not a simple settings update. Members need to understand who is covered, what benefits change, how excess choices affect premiums, and when a decision could have financial consequences.",
      "The Manage My Cover flow organised that complexity into four steps and kept the cost maths visible at decision points. Dense benefit information was still present, but structured so members could compare, review, and submit without needing to call for every policy adjustment.",
    ],
    proof: [
      "Designed for policy changes including adding and removing insured people.",
      "Supported decreased churn and decreased call volumes after release.",
      "Balanced content-heavy insurance screens with progressive review and clear totals.",
    ],
  },
  {
    eyebrow: "Theme 3",
    title: "Contextual help shortened the route to support.",
    body: [
      "Some insurance tasks still need human help. The product opportunity was to make that help easier to reach at the moment of friction, without forcing members to abandon the logged-in journey or repeat context elsewhere.",
      "Click to Contact surfaced support options, callback requests, and queue confirmation inside the portal experience. A second phase extended the pattern into urgent and high-friction flows so help could appear in situ, not only in a general help area.",
    ],
    proof: [
      "Improved speed-to-answer and call completion outcomes.",
      "Callback functionality connected through Addons and Tahi integration.",
      "Help choices were designed as part of the member journey, not as a detached support page.",
    ],
  },
];

const beIntentArtifacts = [
  {
    alt: "Choose My Day mobile screens showing the original mood wheel with intensity slider alongside the redesigned card-based selection variant.",
    caption:
      "The redesign moved the daily ritual from a heavier wheel into a clearer card-based selection while preserving the morning and evening reflection rhythm.",
    height: 2350,
    src: "/assets/be-intent/choose-my-day-app.png",
    title: "Choose My Day app redesign",
    width: 2058,
  },
  {
    alt: "To Do List screens showing a Priority List and a Later tab across desktop and three mobile devices.",
    caption:
      "Three priorities, a notification at a user-chosen time, and a quieter Later tab kept the daily planning interaction under two minutes.",
    height: 773,
    src: "/assets/be-intent/to-do-lists.png",
    title: "To Do Lists across devices",
    width: 800,
  },
  {
    alt: "Be Intent web navigation redesign showing the live What is your current state of mind? web UI alongside a wireframe of the restructured layout.",
    caption:
      "The web navigation redesign reorganised the top-level structure around what members came to do, shortening the route into the core daily tools.",
    height: 3057,
    src: "/assets/be-intent/web-nav-redesign.png",
    title: "Web navigation redesign",
    width: 2178,
  },
  {
    alt: "Three Be Intent mobile screens showing Notifications preferences, a My Intents feed category selector, and an end-of-day rating screen.",
    caption:
      "Smaller experiences across the app — notifications, My Intents feed preferences, and an end-of-day rating loop — tied the daily product into a feedback rhythm.",
    height: 463,
    src: "/assets/be-intent/other-features.png",
    title: "Other Be Intent features",
    width: 570,
  },
];

const beIntentThemes = [
  {
    eyebrow: "Theme 1",
    title: "Choose My Day made the daily ritual feel lighter.",
    body: [
      "Choose My Day is the cornerstone Be Intent moment — a morning and evening pause to name a current state of mind and set an intention for the day. The original mood wheel carried that meaning, but the interaction had become heavier than the ritual needed.",
      "The redesign moved the selection into a clearer card-based pattern while keeping the emotional tone intact. Choices stayed expressive, the path through the moment got shorter, and the visual weight made room for the reflection it was meant to support.",
    ],
    proof: [
      "Preserved the morning and evening reflection rhythm core to the product.",
      "Reduced visual noise so the emotional choice could stay the focus.",
      "Translated into clearer screens on both the mobile app and the web platform.",
    ],
  },
  {
    eyebrow: "Theme 2",
    title: "To Do Lists worked as a sub-two-minute habit.",
    body: [
      "The planning tool was built around the idea that people will keep showing up to a planning habit only if it is small. Three priorities, a notification at a time the user chose, and a quieter place for everything else.",
      "The Later tab caught the extra items people wanted to capture without crowding the main list. The whole interaction was designed to fit inside the few minutes people had at the start or end of a day.",
    ],
    proof: [
      "Three-priority pattern kept the day list focused and achievable.",
      "User-chosen notification time anchored the habit without feeling prescriptive.",
      "Later tab held secondary items without pulling attention from the primary three.",
    ],
  },
  {
    eyebrow: "Theme 3",
    title: "Web navigation redesign shortened the route into the tools.",
    body: [
      "The web navigation redesign came out of a structured UX course and was applied to the live Be Intent web platform. The brief was engagement: the existing structure made it harder than it needed to be for people to reach the daily tools.",
      "The redesign reorganised the top-level navigation around what people came to do — reflect, plan, check in — and used the project to apply a full UX process, from research framing through wireframes into a high-fidelity web treatment.",
    ],
    proof: [
      "Applied a structured UX process end-to-end on a live product.",
      "Reorganised navigation around member tasks rather than internal categories.",
      "Carried the redesign from research framing through to high-fidelity web visuals.",
    ],
  },
];

const otherDesignProjects = [
  {
    artifact: {
      alt: "Animated motion graphics reel for Be Intent showing character animation and in-app UI motion.",
      caption:
        "Motion graphics, character animation, and onboarding video work for Be Intent — used inside the app, in quest activities, and across UI moments.",
      height: 820,
      src: "/assets/other-design-work/motion-reel.gif",
      title: "Motion graphics reel",
      width: 486,
    },
    body: [
      "Character animation and motion graphics for Be Intent: onboarding videos, animations inside quest activities, and small UI motion details across the app. The work was a chance to define a recognisable Be Intent visual language alongside the still product surface.",
      "It pushed into new technical territory — character rigging, motion timing, export pipelines — and showed up directly in product moments rather than as marketing-only assets.",
    ],
    eyebrow: "Project 01",
    title: "Animation and motion graphics",
  },
  {
    artifact: {
      alt: "M.E. Quest brand collage showing the welcome screen, photography, colour palette, and typography for the eight-part seminar series.",
      caption:
        "M.E. Quest brand and content design for an eight-part seminar series delivered through the Be Intent platform in partnership with Skylight.",
      height: 570,
      src: "/assets/other-design-work/me-quest-collage.webp",
      title: "M.E. Quest brand and content",
      width: 570,
    },
    body: [
      "M.E. (My Energy) is an eight-part seminar series for high school students, run on the Be Intent platform in partnership with Skylight. It was designed for at-risk students aged 13–16, a sensitive audience with real wellbeing stakes.",
      "The work covered brand, content, and quest experience design — helping students learn about themselves, build confidence, and make social connections through structured activities they could move through over time.",
    ],
    eyebrow: "Project 02",
    title: "M.E. Quest design",
  },
  {
    artifact: {
      alt: "UP Education brand materials including printed banners, letterhead, logo lockups, and the Amplify your potential tagline.",
      caption:
        "Brand identity and guidelines built out from an agency starting point when ACG Education split off and rebranded as UP Education.",
      height: 470,
      src: "/assets/other-design-work/up-education-rebrand.webp",
      title: "UP Education rebrand",
      width: 556,
    },
    body: [
      "When ACG Education split from its parent company it became UP Education. A three-person internal design team took an agency starting point — a static logo and a colour mood board — and built the full brand identity and guidelines from there.",
      "The scope ran across visual language, lockups, application examples, and documentation that the wider organisation could pick up and use consistently.",
    ],
    eyebrow: "Project 03",
    title: "ACG to UP Education rebrand",
  },
  {
    artifact: {
      alt: "Campbell Institute Prospectus 2019 cover, interior spread, and back cover showing print layout for an English-language course provider.",
      caption:
        "Print layout for the Campbell Institute Prospectus 2019 — designed to carry detailed information to overseas students learning English.",
      height: 510,
      src: "/assets/other-design-work/campbell-institute-prospectus.png",
      title: "Campbell Institute Prospectus",
      width: 1073,
    },
    body: [
      "Earlier graphic design work including a prospectus for Campbell Institute, a school running English-language courses for overseas students. The audience needed clarity above density — diagrams and images had to carry as much of the meaning as the copy.",
      "Work like this is part of what drew Ellie into UX in the first place: the same instinct for finding clarity inside complexity, applied in a different medium.",
    ],
    eyebrow: "Project 04",
    title: "Print layout and infographic design",
  },
];

export async function generateStaticParams(): Promise<RouteParams[]> {
  const slugs = await listCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const entry = await getCaseStudy(slug);

  if (!entry) {
    return pageMetadata({
      title: "Case study not found | Ellie Earle",
      description: "This case study is no longer available.",
      path: `/work/${slug}` as `/${string}`,
    });
  }

  return pageMetadata({
    title: entry.seoTitle || `${entry.title} | Ellie Earle case study`,
    description: entry.seoDescription || entry.summary,
    path: `/work/${slug}` as `/${string}`,
    image: entry.ogImage ?? `/og/${slug}.png`,
    ogTitle: entry.ogTitle,
    ogDescription: entry.ogDescription,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const entry = await getCaseStudy(slug);

  if (!entry) {
    notFound();
  }

  if (slug === "house-of-travel") {
    return <HouseOfTravelCaseStudy entry={entry} />;
  }

  if (slug === "southern-cross") {
    return <SouthernCrossCaseStudy entry={entry} />;
  }

  if (slug === "be-intent") {
    return <BeIntentCaseStudy entry={entry} />;
  }

  if (slug === "other-design-work") {
    return <OtherDesignWorkPage entry={entry} />;
  }

  return <CaseStudyStub entry={entry} slug={slug} />;
}

type CaseStudyEntry = NonNullable<Awaited<ReturnType<typeof getCaseStudy>>>;

function entryMeta(entry: CaseStudyEntry) {
  return [
    ["Company", entry.company],
    ["Role", entry.role],
    ["Period", entry.period],
  ] as const;
}

function HouseOfTravelCaseStudy({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-house-of-travel-heading";

  return (
    <CaseStudyShell
      headingId={headingId}
      meta={entryMeta(entry)}
      next={{ href: "/work/southern-cross", label: "Next case study: Southern Cross" }}
      summary={entry.summary}
      title={entry.title}
    >
      <CaseStudySection
        eyebrow="Context"
        title="From project support to design foundation."
        body={
          <>
            <p>
              Ellie joined House of Travel as the sole UX designer in an established
              business without a formal design practice. The work quickly expanded from
              individual project support into building the habits, tools, and shared
              understanding that let teams use UX earlier and more consistently.
            </p>
            <p>
              The case study brings three connected threads together: introducing UX
              into delivery workflows, creating reusable design systems, and shipping
              the Tripbuilder checkout experience for consultants managing complex
              travel bookings.
            </p>
          </>
        }
      />

      <CaseStudyProofStrip
        headingId="house-of-travel-proof-heading"
        title="What this work changed"
        items={[
          {
            label: "Practice",
            copy: "Teams had clearer guidance for when and how to involve UX.",
          },
          {
            label: "Systems",
            copy: "Three design systems improved consistency and handoff quality.",
          },
          {
            label: "Product",
            copy: "Tripbuilder checkout shipped after positive consultant testing.",
          },
        ]}
      />

      <div className="mt-20 space-y-24">
        <ThemeSection {...houseOfTravelThemes[0]} />
        <ArtifactFrame {...houseOfTravelArtifacts[0]} className="mx-auto max-w-4xl" />

        <ThemeSection {...houseOfTravelThemes[1]} />
        <ArtifactFrame {...houseOfTravelArtifacts[1]} className="mx-auto max-w-5xl" />

        <ThemeSection {...houseOfTravelThemes[2]} />
        <ArtifactFrame {...houseOfTravelArtifacts[2]} className="mx-auto max-w-5xl" />
      </div>

      <CaseStudySection
        className="mt-24"
        eyebrow="Outcome"
        title="A design function with visible product impact."
        body={
          <>
            <p>
              The work gave House of Travel a clearer UX foundation: shared decision
              points, stronger Figma practices, and reusable systems that supported
              internal tools and customer-facing product work.
            </p>
            <p>
              It also produced shipped product value. Tripbuilder checkout moved from
              wireframes into high-fidelity prototypes, tested positively with
              consultants, and launched as a live flow that reduced repeated manual
              entry in a complex booking context.
            </p>
          </>
        }
      />
    </CaseStudyShell>
  );
}

function SouthernCrossCaseStudy({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-southern-cross-heading";

  return (
    <CaseStudyShell
      headingId={headingId}
      meta={entryMeta(entry)}
      next={{ href: "/work/be-intent", label: "Next case study: Be Intent" }}
      summary={entry.summary}
      title={entry.title}
    >
      <CaseStudySection
        eyebrow="Context"
        title="Digitising core insurance decisions for members."
        body={
          <>
            <p>
              Ellie worked inside the Digitising Core Insurance value stream, designing
              for the logged-in My Southern Cross portal. The audience was policyholders
              making decisions with health, money, eligibility, and timing consequences
              attached.
            </p>
            <p>
              The common thread across the work was simplification: help members
              understand cover, change policies, and reach support without hiding the
              regulatory and product complexity that sits underneath health insurance.
            </p>
          </>
        }
      />

      <CaseStudyProofStrip
        headingId="southern-cross-proof-heading"
        title="What this work changed"
        items={[
          {
            label: "Self-service",
            copy: "4,000+ Procedure Checker searches in 24 hours.",
          },
          { label: "Retention", copy: "Manage My Cover supported decreased churn." },
          {
            label: "Call demand",
            copy: "Policy-change self-service helped decrease call volumes.",
          },
          {
            label: "Support",
            copy: "Contextual help improved speed-to-answer and call completion.",
          },
        ]}
      />

      <div className="mt-20 space-y-24">
        <ThemeSection {...southernCrossThemes[0]} />
        <ArtifactFrame {...southernCrossArtifacts[0]} className="mx-auto max-w-4xl" />

        <ThemeSection {...southernCrossThemes[1]} />
        <ArtifactFrame {...southernCrossArtifacts[1]} className="mx-auto max-w-5xl" />

        <ThemeSection {...southernCrossThemes[2]} />
        <ArtifactFrame {...southernCrossArtifacts[2]} className="mx-auto max-w-5xl" />
      </div>

      <CaseStudySection
        className="mt-24"
        eyebrow="Design ops"
        title="A cleaner Figma structure supported the teams behind the work."
        body={
          <>
            <p>
              Alongside member-facing delivery, Ellie led a Figma file storage
              restructure from team-based ownership to an environment-based model. The
              change was rolled out in three phases so designers and developers could
              find the right assets with less dependency on individual team knowledge.
            </p>
            <p>
              It is a quieter part of the story, but it shows the same systems thinking:
              make complex work easier to understand, reuse, and hand over.
            </p>
          </>
        }
      />

      <CaseStudySection
        className="mt-24"
        eyebrow="Outcome"
        title="Less uncertainty around high-stakes insurance tasks."
        body={
          <>
            <p>
              Southern Cross members gained clearer self-service routes for checking
              cover, changing policies, and asking for help. Procedure Checker showed
              immediate demand, with more than 4,000 searches in the first 24 hours.
            </p>
            <p>
              The wider body of work reduced avoidable friction across the member
              portal: lower call demand where self-service could resolve the task,
              stronger call outcomes where human help was still needed, and a design
              system of files that made future product work easier to navigate.
            </p>
          </>
        }
      />
    </CaseStudyShell>
  );
}

function BeIntentCaseStudy({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-be-intent-heading";

  return (
    <CaseStudyShell
      headingId={headingId}
      meta={entryMeta(entry)}
      next={{
        href: "/work/other-design-work",
        label: "Next: Other design work",
      }}
      summary={entry.summary}
      title={entry.title}
    >
      <CaseStudySection
        eyebrow="Context"
        title="Daily wellbeing rituals across mobile and web."
        body={
          <>
            <p>
              Be Intent is a health and wellbeing product offered through both a mobile
              app and a web platform. Members use it for small daily rituals: choosing
              how to show up for the day, planning realistically, and checking in with
              how things actually went.
            </p>
            <p>
              The design work focused on making those moments feel light enough that
              members would keep returning, without losing the emotional weight that
              gave them meaning in the first place.
            </p>
          </>
        }
      />

      <div className="mt-20 space-y-24">
        <ThemeSection {...beIntentThemes[0]} />
        <ArtifactFrame {...beIntentArtifacts[0]} className="mx-auto max-w-3xl" />

        <ThemeSection {...beIntentThemes[1]} />
        <ArtifactFrame {...beIntentArtifacts[1]} className="mx-auto max-w-3xl" />

        <ThemeSection {...beIntentThemes[2]} />
        <ArtifactFrame {...beIntentArtifacts[2]} className="mx-auto max-w-3xl" />
      </div>

      <CaseStudySection
        className="mt-24"
        eyebrow="Supporting work"
        title="Smaller features tied the daily product together."
        body={
          <>
            <p>
              Alongside the cornerstone rituals, several smaller experiences shaped the
              everyday feel of Be Intent: notification preferences, the My Intents feed
              for managing content frequency and category, and an end-of-day rating loop
              that paired mood with how useful Be Intent had been that day.
            </p>
            <p>
              They were quieter than the headline features, but they added the feedback
              rhythm that made the rest of the product feel like a connected daily
              companion rather than a set of isolated tools.
            </p>
          </>
        }
      />

      <ArtifactFrame {...beIntentArtifacts[3]} className="mx-auto mt-12 max-w-3xl" />

      <CaseStudySection
        className="mt-24"
        eyebrow="Outcome"
        title="A lighter, clearer daily wellbeing product."
        body={
          <>
            <p>
              Across mobile and web, the work helped Be Intent feel like a tool people
              could keep coming back to. Choose My Day held its emotional weight while
              becoming faster to move through, To Do Lists fit inside the few minutes
              that defined the habit, and the web navigation shortened the path into the
              daily tools.
            </p>
            <p>
              The case is less about hard metrics and more about the craft choices that
              decide whether a wellbeing product feels honest, lightweight, and worth
              returning to.
            </p>
          </>
        }
      />
    </CaseStudyShell>
  );
}

function OtherDesignWorkPage({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-other-design-work-heading";

  return (
    <CaseStudyShell
      eyebrow="Earlier work"
      headingId={headingId}
      meta={entryMeta(entry)}
      previous={{
        href: "/work/be-intent",
        label: "Previous case study: Be Intent",
      }}
      summary={entry.summary}
      title={entry.title}
    >
      <CaseStudySection
        eyebrow="Before product design"
        title="The work that drew Ellie into UX."
        body={
          <>
            <p>
              The projects below sit outside Ellie's product design practice. They span
              motion graphics, educational design, brand identity, and print — the
              disciplines she came through on the way into UX.
            </p>
            <p>
              They are included here as career-origin context rather than as product
              design case studies. The instinct that runs through them all — finding
              clarity inside complexity — is the same one that pulled her into product
              work.
            </p>
          </>
        }
      />

      <div className="mt-20 space-y-24">
        {otherDesignProjects.map((project) => (
          <div key={project.title} className="space-y-12">
            <CaseStudySection
              className="mt-0 border-t-0 pt-0"
              eyebrow={project.eyebrow}
              title={project.title}
              body={project.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            />
            <ArtifactFrame {...project.artifact} className="mx-auto max-w-3xl" />
          </div>
        ))}
      </div>
    </CaseStudyShell>
  );
}

function CaseStudyStub({ entry, slug }: { entry: CaseStudyEntry; slug: string }) {
  const headingId = `case-study-${slug}-heading`;

  return (
    <PageShell>
      <SectionContainer aria-labelledby={headingId} className="py-12 sm:py-16 lg:py-20">
        <p className="mb-10">
          <Link
            className="inline-flex items-center gap-2 rounded-sm font-medium text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
            href="/work"
          >
            <span aria-hidden="true">←</span> All work
          </Link>
        </p>

        <article className="grid gap-14 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-20">
          <header>
            {entry.company ? (
              <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                {entry.company}
              </p>
            ) : null}
            <h1
              className="font-serif text-4xl leading-tight tracking-normal sm:text-5xl lg:text-6xl"
              id={headingId}
            >
              {entry.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-8">
              {entry.summary}
            </p>
          </header>

          <aside className="rounded-lg border border-border bg-surface-raised p-6 text-sm leading-6 lg:mt-2">
            <dl className="grid gap-4">
              {entry.role ? (
                <div>
                  <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                    Role
                  </dt>
                  <dd className="mt-1 text-muted-foreground">{entry.role}</dd>
                </div>
              ) : null}
              {entry.period ? (
                <div>
                  <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                    Period
                  </dt>
                  <dd className="mt-1 text-muted-foreground">{entry.period}</dd>
                </div>
              ) : null}
              {entry.company ? (
                <div>
                  <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                    Company
                  </dt>
                  <dd className="mt-1 text-muted-foreground">{entry.company}</dd>
                </div>
              ) : null}
            </dl>
          </aside>
        </article>

        <section
          aria-label="Case study status"
          className="mt-16 rounded-lg border border-dashed border-border bg-surface/60 p-8 sm:p-10"
        >
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
            Coming soon
          </p>
          <h2 className="mt-3 font-serif text-2xl leading-snug sm:text-3xl">
            The full {entry.title} case study is in production.
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-7">
            Detailed context, artifacts, and outcomes will land here as part of the next
            slice. In the meantime, the summary above captures the shape of the work.
            Reach out if you would like a walkthrough sooner.
          </p>
          <p className="mt-6">
            <Link
              className="inline-flex items-center gap-2 rounded-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:underline"
              href="/#contact"
            >
              Get in touch
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </section>
      </SectionContainer>
    </PageShell>
  );
}
