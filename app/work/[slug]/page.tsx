import Link from "next/link";
import { notFound } from "next/navigation";

import { ArtifactFrame } from "@/components/case-study/artifact-frame";
import { PageShell, SectionContainer } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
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

  return <CaseStudyStub entry={entry} slug={slug} />;
}

type CaseStudyEntry = NonNullable<Awaited<ReturnType<typeof getCaseStudy>>>;

function HouseOfTravelCaseStudy({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-house-of-travel-heading";
  const meta = [
    ["Company", entry.company],
    ["Role", entry.role],
    ["Period", entry.period],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <PageShell>
      <SectionContainer aria-labelledby={headingId} className="py-12 sm:py-16 lg:py-20">
        <p className="mb-10">
          <BackToWorkLink />
        </p>

        <article>
          <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <div>
              <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Case study
              </p>
              <h1
                className="max-w-4xl font-serif text-4xl leading-tight tracking-normal sm:text-5xl lg:text-6xl"
                id={headingId}
              >
                {entry.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-8">
                {entry.summary}
              </p>
            </div>

            <aside
              aria-label="Case study details"
              className="self-start rounded-lg border border-border bg-surface-raised p-6 text-sm leading-6"
            >
              <dl className="grid gap-4">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                      {label}
                    </dt>
                    <dd className="mt-1 text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </header>

          <section className="mt-16 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Context
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
                From project support to design foundation.
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">
              <p>
                Ellie joined House of Travel as the sole UX designer in an established
                business without a formal design practice. The work quickly expanded
                from individual project support into building the habits, tools, and
                shared understanding that let teams use UX earlier and more
                consistently.
              </p>
              <p>
                The case study brings three connected threads together: introducing UX
                into delivery workflows, creating reusable design systems, and shipping
                the Tripbuilder checkout experience for consultants managing complex
                travel bookings.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="house-of-travel-proof-heading"
            className="mt-16 rounded-lg border border-border bg-surface-raised p-6 sm:p-8"
          >
            <h2
              className="font-serif text-2xl leading-tight tracking-normal sm:text-3xl"
              id="house-of-travel-proof-heading"
            >
              What this work changed
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {[
                [
                  "Practice",
                  "Teams had clearer guidance for when and how to involve UX.",
                ],
                [
                  "Systems",
                  "Three design systems improved consistency and handoff quality.",
                ],
                [
                  "Product",
                  "Tripbuilder checkout shipped after positive consultant testing.",
                ],
              ].map(([label, copy]) => (
                <div className="border-border/70 border-t pt-4" key={label}>
                  <h3 className="font-semibold text-accent text-sm uppercase tracking-[0.14em]">
                    {label}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-6">{copy}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-20 space-y-24">
            <ThemeSection {...houseOfTravelThemes[0]} />
            <ArtifactFrame
              {...houseOfTravelArtifacts[0]}
              className="mx-auto max-w-4xl"
            />

            <ThemeSection {...houseOfTravelThemes[1]} />
            <ArtifactFrame
              {...houseOfTravelArtifacts[1]}
              className="mx-auto max-w-5xl"
            />

            <ThemeSection {...houseOfTravelThemes[2]} />
            <ArtifactFrame
              {...houseOfTravelArtifacts[2]}
              className="mx-auto max-w-5xl"
            />
          </div>

          <section className="mt-24 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Outcome
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
                A design function with visible product impact.
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">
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
            </div>
          </section>

          <nav
            aria-label="Related work"
            className="mt-20 flex flex-col gap-4 border-border/80 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <Button asChild variant="outline">
              <Link href="/work">Return to work index</Link>
            </Button>
            <Button asChild>
              <Link href="/work/southern-cross">Next case study: Southern Cross</Link>
            </Button>
          </nav>
        </article>
      </SectionContainer>
    </PageShell>
  );
}

function ThemeSection({
  body,
  eyebrow,
  proof,
  title,
}: {
  body: string[];
  eyebrow: string;
  proof: string[];
  title: string;
}) {
  return (
    <section className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
      <div>
        <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
          {title}
        </h2>
      </div>
      <div className="max-w-3xl">
        <div className="space-y-5 text-muted-foreground leading-8">
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-7 grid gap-3 text-sm leading-6">
          {proof.map((item) => (
            <li className="flex gap-3" key={item}>
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 rounded-full bg-accent"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function SouthernCrossCaseStudy({ entry }: { entry: CaseStudyEntry }) {
  const headingId = "case-study-southern-cross-heading";
  const meta = [
    ["Company", entry.company],
    ["Role", entry.role],
    ["Period", entry.period],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <PageShell>
      <SectionContainer aria-labelledby={headingId} className="py-12 sm:py-16 lg:py-20">
        <p className="mb-10">
          <BackToWorkLink />
        </p>

        <article>
          <header className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
            <div>
              <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Case study
              </p>
              <h1
                className="max-w-4xl font-serif text-4xl leading-tight tracking-normal sm:text-5xl lg:text-6xl"
                id={headingId}
              >
                {entry.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-8">
                {entry.summary}
              </p>
            </div>

            <aside
              aria-label="Case study details"
              className="self-start rounded-lg border border-border bg-surface-raised p-6 text-sm leading-6"
            >
              <dl className="grid gap-4">
                {meta.map(([label, value]) => (
                  <div key={label}>
                    <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                      {label}
                    </dt>
                    <dd className="mt-1 text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </header>

          <section className="mt-16 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Context
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
                Digitising core insurance decisions for members.
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">
              <p>
                Ellie worked inside the Digitising Core Insurance value stream,
                designing for the logged-in My Southern Cross portal. The audience was
                policyholders making decisions with health, money, eligibility, and
                timing consequences attached.
              </p>
              <p>
                The common thread across the work was simplification: help members
                understand cover, change policies, and reach support without hiding the
                regulatory and product complexity that sits underneath health insurance.
              </p>
            </div>
          </section>

          <section
            aria-labelledby="southern-cross-proof-heading"
            className="mt-16 rounded-lg border border-border bg-surface-raised p-6 sm:p-8"
          >
            <h2
              className="font-serif text-2xl leading-tight tracking-normal sm:text-3xl"
              id="southern-cross-proof-heading"
            >
              What this work changed
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-4">
              {[
                ["Self-service", "4,000+ Procedure Checker searches in 24 hours."],
                ["Retention", "Manage My Cover supported decreased churn."],
                [
                  "Call demand",
                  "Policy-change self-service helped decrease call volumes.",
                ],
                [
                  "Support",
                  "Contextual help improved speed-to-answer and call completion.",
                ],
              ].map(([label, copy]) => (
                <div className="border-border/70 border-t pt-4" key={label}>
                  <h3 className="font-semibold text-accent text-sm uppercase tracking-[0.14em]">
                    {label}
                  </h3>
                  <p className="mt-3 text-muted-foreground text-sm leading-6">{copy}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-20 space-y-24">
            <ThemeSection {...southernCrossThemes[0]} />
            <ArtifactFrame
              {...southernCrossArtifacts[0]}
              className="mx-auto max-w-4xl"
            />

            <ThemeSection {...southernCrossThemes[1]} />
            <ArtifactFrame
              {...southernCrossArtifacts[1]}
              className="mx-auto max-w-5xl"
            />

            <ThemeSection {...southernCrossThemes[2]} />
            <ArtifactFrame
              {...southernCrossArtifacts[2]}
              className="mx-auto max-w-5xl"
            />
          </div>

          <section className="mt-24 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Design ops
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
                A cleaner Figma structure supported the teams behind the work.
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">
              <p>
                Alongside member-facing delivery, Ellie led a Figma file storage
                restructure from team-based ownership to an environment-based model. The
                change was rolled out in three phases so designers and developers could
                find the right assets with less dependency on individual team knowledge.
              </p>
              <p>
                It is a quieter part of the story, but it shows the same systems
                thinking: make complex work easier to understand, reuse, and hand over.
              </p>
            </div>
          </section>

          <section className="mt-24 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16">
            <div>
              <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                Outcome
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
                Less uncertainty around high-stakes insurance tasks.
              </h2>
            </div>
            <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">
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
            </div>
          </section>

          <nav
            aria-label="Related work"
            className="mt-20 flex flex-col gap-4 border-border/80 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
          >
            <Button asChild variant="outline">
              <Link href="/work">Return to work index</Link>
            </Button>
            <Button asChild>
              <Link href="/work/house-of-travel">
                Previous case study: House of Travel
              </Link>
            </Button>
          </nav>
        </article>
      </SectionContainer>
    </PageShell>
  );
}

function CaseStudyStub({ entry, slug }: { entry: CaseStudyEntry; slug: string }) {
  const headingId = `case-study-${slug}-heading`;

  return (
    <PageShell>
      <SectionContainer aria-labelledby={headingId} className="py-12 sm:py-16 lg:py-20">
        <p className="mb-10">
          <BackToWorkLink />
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

function BackToWorkLink() {
  return (
    <Link
      className="inline-flex items-center gap-2 rounded-sm font-medium text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
      href="/work"
    >
      <span aria-hidden="true">←</span> All work
    </Link>
  );
}
