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
import {
  getCaseStudies,
  getFeaturedTestimonials,
  getHomePage,
  getSiteSettings,
} from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { safeInternalHref, safeLinkedInHref, safeMailtoHref } from "@/lib/safe-url";

const HOMEPAGE_FEATURED_ORDER = ["house-of-travel", "southern-cross"] as const;

function HeroBackdropBlobs() {
  return (
    <div
      aria-hidden="true"
      className="-z-10 pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="-top-32 -left-32 absolute h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-3xl" />
      <div className="invisible md:visible -top-32 -right-32 absolute h-[34rem] w-[34rem] rounded-full bg-accent/15 blur-3xl" />
    </div>
  );
}

export async function generateMetadata() {
  const home = await getHomePage();
  return pageMetadata({
    title: home.seoTitle || "Ellie Earle | Product Designer crafting thoughtful UX",
    description: home.seoDescription || home.intro,
    path: "/",
    image: home.ogImage || undefined,
    ogTitle: home.ogTitle,
    ogDescription: home.ogDescription,
  });
}

export default async function HomePage() {
  const [home, settings, caseStudies, testimonials] = await Promise.all([
    getHomePage(),
    getSiteSettings(),
    getCaseStudies(),
    getFeaturedTestimonials(),
  ]);

  type CaseStudyEntry = (typeof caseStudies)[number];
  const featuredCaseStudies = HOMEPAGE_FEATURED_ORDER.map((slug) =>
    caseStudies.find((entry) => entry.slug === slug),
  ).filter((entry): entry is CaseStudyEntry => entry !== undefined);
  const primaryCtaHref = safeInternalHref(home.primaryCtaHref);
  const cvHref = safeInternalHref(settings.cvPath);
  const secondaryCtaLabel = home.secondaryCtaLabel?.trim() || "Download CV PDF";
  const contactEmail = settings.contactEmail?.trim();
  const contactEmailHref = safeMailtoHref(settings.contactEmail);
  const linkedInHref = safeLinkedInHref(settings.linkedInUrl);

  return (
    <PageShell>
      <div className="relative isolate">
        <HeroBackdropBlobs />
        <SectionContainer aria-labelledby="home-heading" className="py-16 sm:py-24">
          <div className="relative">
            {home.eyebrow ? (
              <p className="mb-5 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
                {home.eyebrow}
              </p>
            ) : null}
            <h1
              className="font-serif text-5xl leading-tight tracking-normal sm:text-6xl lg:text-7xl"
              id="home-heading"
            >
              {home.headline}
            </h1>
            {home.intro ? (
              <p className="mt-6 text-lg text-muted-foreground leading-8">
                {home.intro}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              {home.primaryCtaLabel && primaryCtaHref ? (
                <Button asChild size="lg">
                  <Link href={primaryCtaHref}>{home.primaryCtaLabel}</Link>
                </Button>
              ) : null}
              {cvHref ? (
                <Button asChild size="lg" variant="outline">
                  <a download href={cvHref}>
                    {secondaryCtaLabel.includes("PDF")
                      ? secondaryCtaLabel
                      : `${secondaryCtaLabel} PDF`}
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </SectionContainer>
      </div>

      <SectionContainer
        aria-labelledby="featured-work-heading"
        className="pt-0"
        id="featured-work"
      >
        <SectionIntro
          className="mb-10"
          description="Two recent case studies that shape how I think about product design — establishing practice and simplifying complex member journeys."
          eyebrow="Selected work"
          headingId="featured-work-heading"
          title="Where I have been spending my craft."
        />
        <ul className="grid gap-5 md:grid-cols-2">
          {featuredCaseStudies.map((entry) => (
            <li key={entry.slug}>
              <Card className="group relative h-full bg-surface-raised motion-safe:transition-colors hover:border-primary/40">
                {entry.companyLogo ? (
                  <span
                    aria-hidden="true"
                    className="absolute top-5 right-5 block h-12 w-12 overflow-hidden rounded-full border border-border shadow-sm"
                  >
                    {/* biome-ignore lint/performance/noImgElement: tiny badge, supports .ico/.png/.svg uniformly without next/image optimizer constraints */}
                    <img
                      alt=""
                      className="h-full w-full object-cover"
                      src={entry.companyLogo}
                    />
                  </span>
                ) : null}
                <Link
                  className="flex h-full flex-col rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  href={`/work/${entry.slug}`}
                >
                  <CardHeader className={entry.companyLogo ? "pr-20" : undefined}>
                    {entry.company ? (
                      <p className="text-accent text-xs font-semibold uppercase tracking-[0.14em]">
                        {entry.company}
                      </p>
                    ) : null}
                    <CardTitle asChild>
                      <h3>{entry.title}</h3>
                    </CardTitle>
                    <CardDescription>{entry.summary}</CardDescription>
                  </CardHeader>
                  <CardContent className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-0 text-muted-foreground text-xs">
                    <span className="font-medium uppercase tracking-[0.14em]">
                      {[entry.role, entry.period].filter(Boolean).join(" · ")}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-medium text-foreground motion-safe:transition-transform group-hover:translate-x-0.5"
                    >
                      Read more →
                    </span>
                  </CardContent>
                </Link>
              </Card>
            </li>
          ))}
        </ul>
      </SectionContainer>

      <SectionContainer
        aria-labelledby="testimonials-heading"
        className="bg-surface-subtle/40"
      >
        <SectionIntro
          className="mb-10"
          description="Snippets from people I have collaborated with across design, engineering, and product."
          eyebrow="Feedback"
          headingId="testimonials-heading"
          title="What it has been like to work together."
        />
        <ul className="grid gap-5 md:grid-cols-2">
          {testimonials.map((entry) => (
            <li key={entry.slug}>
              <figure className="flex h-full flex-col gap-4 rounded-lg border border-border bg-card p-6 shadow-sm">
                <blockquote className="font-serif text-lg leading-7 text-card-foreground">
                  <p>&ldquo;{entry.quote}&rdquo;</p>
                </blockquote>
                <figcaption className="mt-auto text-muted-foreground text-sm">
                  <span className="font-semibold text-foreground">{entry.name}</span>
                  {entry.role ? <span> · {entry.role}</span> : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </SectionContainer>

      <SectionContainer aria-labelledby="contact-heading" id="contact">
        <SectionIntro
          className="mb-6"
          description="The quickest ways to reach me. I read every message and reply within a few working days."
          eyebrow="Contact"
          headingId="contact-heading"
          title="Talk to me about new work."
        />
        <address className="not-italic">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-base">
            {contactEmail && contactEmailHref ? (
              <li>
                <Link
                  className="rounded-sm font-medium underline underline-offset-4 hover:text-accent"
                  href={contactEmailHref}
                >
                  Email: {contactEmail}
                </Link>
              </li>
            ) : null}
            {linkedInHref ? (
              <li>
                <Link
                  className="rounded-sm font-medium underline underline-offset-4 hover:text-accent"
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
      </SectionContainer>
    </PageShell>
  );
}
