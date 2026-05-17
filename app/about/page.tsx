import Link from "next/link";

import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getAboutPage, getCaseStudies, getSiteSettings } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { safeInternalHref, safeLinkedInHref, safeMailtoHref } from "@/lib/safe-url";

const ABOUT_RELATED_ORDER = ["house-of-travel", "southern-cross"] as const;

export async function generateMetadata() {
  const about = await getAboutPage();
  return pageMetadata({
    title: about.seoTitle || `${about.title} | Ellie Earle`,
    description: about.seoDescription || about.intro,
    path: "/about",
    image: about.ogImage || undefined,
    ogTitle: about.ogTitle,
    ogDescription: about.ogDescription,
  });
}

export default async function AboutPage() {
  const [about, settings, caseStudies] = await Promise.all([
    getAboutPage(),
    getSiteSettings(),
    getCaseStudies(),
  ]);
  type CaseStudyEntry = (typeof caseStudies)[number];
  const featuredCaseStudies = ABOUT_RELATED_ORDER.map((slug) =>
    caseStudies.find((entry) => entry.slug === slug),
  ).filter((entry): entry is CaseStudyEntry => entry !== undefined);
  const cvHref = safeInternalHref(settings.cvPath);
  const aboutCtaHref = safeInternalHref(about.ctaHref);
  const contactEmail = settings.contactEmail?.trim();
  const contactEmailHref = safeMailtoHref(settings.contactEmail);
  const linkedInHref = safeLinkedInHref(settings.linkedInUrl);

  return (
    <PageShell>
      <SectionContainer aria-labelledby="about-heading" className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-end">
          <SectionIntro
            description={about.intro}
            eyebrow={about.eyebrow || undefined}
            headingId="about-heading"
            level={1}
            title={about.title}
          />
          <div className="rounded-lg border border-border bg-surface-raised p-5 shadow-sm">
            <h2 className="font-serif text-2xl leading-tight">Good fit for</h2>
            <ul className="mt-4 space-y-3 text-muted-foreground text-sm leading-6">
              <li>Product-led teams across SaaS, health, fintech, and enterprise.</li>
              <li>Work that needs UX foundations, design systems, and clear IA.</li>
              <li>
                Teams that value collaborative delivery with product and engineering.
              </li>
            </ul>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer
        aria-labelledby="bio-heading"
        className="grid gap-8 pt-0 lg:grid-cols-[0.8fr_1.2fr]"
      >
        <div>
          <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
            Bio
          </p>
          <h2
            className="mt-4 font-serif text-3xl leading-tight tracking-normal sm:text-4xl"
            id="bio-heading"
          >
            Designing the structure behind clearer product experiences.
          </h2>
        </div>
        <div className="space-y-5 text-muted-foreground text-lg leading-8">
          <p>
            Ellie works where product complexity needs to become understandable: service
            journeys, internal systems, member portals, and design practices that need
            to scale beyond one designer.
          </p>
          <p>
            Her recent work spans establishing UX practice at House of Travel, building
            reusable design systems, and simplifying insurance journeys for Southern
            Cross members. The common thread is practical clarity: sharper user
            journeys, reusable patterns, and decisions teams can keep building on.
          </p>
          <p>
            Before product design, Ellie worked across brand, motion, and visual
            communication. That background still shows up in her interface craft, but
            her focus now is product-led work with measurable customer and team impact.
          </p>
        </div>
      </SectionContainer>

      <SectionContainer
        aria-labelledby="working-style-heading"
        className="bg-surface-subtle/40"
      >
        <SectionIntro
          className="mb-10"
          description="A few principles that shape how Ellie approaches research, systems, and delivery."
          eyebrow="Working style"
          headingId="working-style-heading"
          title="Curious, structured, and easy to build with."
        />
        {about.principles.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {about.principles.map((principle) => (
              <Card key={principle.heading}>
                <CardHeader>
                  <CardTitle asChild className="text-2xl">
                    <h3>{principle.heading}</h3>
                  </CardTitle>
                  <CardDescription>{principle.body}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : null}
      </SectionContainer>

      <SectionContainer
        aria-labelledby="proof-heading"
        className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]"
      >
        <SectionIntro
          description="The case studies go deeper, but this is the pattern behind the work: useful systems, confident product decisions, and care for the people using the service."
          eyebrow="Proof and context"
          headingId="proof-heading"
          title="Experience that supports complex teams and journeys."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            {
              heading: "Design systems and UX foundations",
              body: "Pattern libraries, design files, and handoff structures that help teams move faster without losing consistency.",
            },
            {
              heading: "Complex service journeys",
              body: "Insurance and travel flows where users need clear next steps, plain language, and confidence in the decision they are making.",
            },
            {
              heading: "Regulated member experiences",
              body: "Interfaces shaped around legal, operational, and technical constraints without making the user carry that complexity.",
            },
            {
              heading: "Collaborative delivery",
              body: "Working closely with product, engineering, and stakeholders to surface tradeoffs early and keep momentum practical.",
            },
          ].map((item) => (
            <Card className="bg-surface-raised" key={item.heading}>
              <CardHeader>
                <CardTitle asChild className="text-xl">
                  <h3>{item.heading}</h3>
                </CardTitle>
                <CardDescription>{item.body}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer
        aria-labelledby="about-contact-heading"
        className="bg-primary text-primary-foreground"
      >
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-foreground/75">
              Contact
            </p>
            <h2
              className="mt-4 font-serif text-3xl leading-tight tracking-normal sm:text-4xl"
              id="about-contact-heading"
            >
              Talk to Ellie about product design roles or project work.
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-primary-foreground/80 text-lg leading-8">
              For roles, collaborations, or a deeper look at the work, email is the most
              direct path. LinkedIn is open for recruiter and hiring-manager context
              too.
            </p>
            <address className="not-italic">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-base">
                {contactEmail && contactEmailHref ? (
                  <li>
                    <Link
                      className="rounded-sm font-semibold underline underline-offset-4 hover:text-secondary"
                      href={contactEmailHref}
                    >
                      Email: {contactEmail}
                    </Link>
                  </li>
                ) : null}
                {linkedInHref ? (
                  <li>
                    <Link
                      className="rounded-sm font-semibold underline underline-offset-4 hover:text-secondary"
                      href={linkedInHref}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      LinkedIn profile
                    </Link>
                  </li>
                ) : null}
              </ul>
            </address>
            <div className="flex flex-wrap gap-3">
              {cvHref ? (
                <Button asChild variant="accent">
                  <a download href={cvHref}>
                    Download CV PDF
                  </a>
                </Button>
              ) : null}
              {about.ctaLabel && aboutCtaHref ? (
                <Button asChild variant="outline">
                  <Link href={aboutCtaHref}>{about.ctaLabel}</Link>
                </Button>
              ) : null}
            </div>
          </div>
        </div>
      </SectionContainer>

      {featuredCaseStudies.length > 0 ? (
        <SectionContainer aria-labelledby="related-work-heading">
          <SectionIntro
            className="mb-8"
            description="These launch case studies show the product complexity and delivery contexts behind the About page."
            eyebrow="Related work"
            headingId="related-work-heading"
            title="Read the work next."
          />
          <ul className="grid gap-5 md:grid-cols-2">
            {featuredCaseStudies.map((entry) => (
              <li key={entry.slug}>
                <Card className="h-full bg-surface-raised">
                  <CardHeader>
                    <CardTitle asChild>
                      <h3>{entry.title}</h3>
                    </CardTitle>
                    <CardDescription>{entry.summary}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link
                      className="rounded-sm font-medium underline underline-offset-4 hover:text-accent"
                      href={`/work/${entry.slug}`}
                    >
                      Read {entry.title}
                    </Link>
                  </CardContent>
                </Card>
              </li>
            ))}
          </ul>
        </SectionContainer>
      ) : null}
    </PageShell>
  );
}
