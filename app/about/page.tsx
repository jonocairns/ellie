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
  const featuredCaseStudies = about.relatedCaseStudies
    .map((slug) => caseStudies.find((entry) => entry.slug === slug))
    .filter((entry): entry is CaseStudyEntry => entry !== undefined);
  const cvHref = safeInternalHref(settings.cvPath);
  const aboutCtaHref = safeInternalHref(about.ctaHref);
  const contactEmail = settings.contactEmail?.trim();
  const contactEmailHref = safeMailtoHref(settings.contactEmail);
  const linkedInHref = safeLinkedInHref(settings.linkedInUrl);

  return (
    <PageShell>
      <SectionContainer aria-labelledby="about-heading" className="py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)] lg:items-center">
          <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
            {about.portraitImage ? (
              <div className="relative size-24 overflow-hidden rounded-full border border-border bg-surface-raised shadow-sm sm:size-28">
                {/* biome-ignore lint/performance/noImgElement: local transparent avatar asset is small and does not need optimization */}
                <img
                  alt={about.portraitImageAlt || ""}
                  className="h-full w-full object-cover object-center"
                  src={about.portraitImage}
                />
              </div>
            ) : null}
            <SectionIntro
              description={about.intro}
              eyebrow={about.eyebrow || undefined}
              headingId="about-heading"
              level={1}
              title={about.title}
            />
          </div>
          <div className="rounded-lg border border-border bg-surface-raised p-5 shadow-sm">
            <h2 className="font-serif text-2xl leading-tight">
              {about.goodFitHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-muted-foreground text-sm leading-6">
              {about.goodFitItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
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
            {about.bioEyebrow}
          </p>
          <h2
            className="mt-4 font-serif text-3xl leading-tight tracking-normal sm:text-4xl"
            id="bio-heading"
          >
            {about.bioTitle}
          </h2>
        </div>
        <div className="space-y-5 text-muted-foreground text-lg leading-8">
          {about.bioBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer
        aria-labelledby="working-style-heading"
        className="bg-surface-subtle/40"
      >
        <SectionIntro
          className="mb-10"
          description={about.workingStyleDescription}
          eyebrow={about.workingStyleEyebrow}
          headingId="working-style-heading"
          title={about.workingStyleTitle}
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
          description={about.proofDescription}
          eyebrow={about.proofEyebrow}
          headingId="proof-heading"
          title={about.proofTitle}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {about.proofCards.map((item) => (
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
              {about.contactEyebrow}
            </p>
            <h2
              className="mt-4 font-serif text-3xl leading-tight tracking-normal sm:text-4xl"
              id="about-contact-heading"
            >
              {about.contactTitle}
            </h2>
          </div>
          <div className="space-y-6">
            <p className="text-primary-foreground/80 text-lg leading-8">
              {about.contactDescription}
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
            description={about.relatedWorkDescription}
            eyebrow={about.relatedWorkEyebrow}
            headingId="related-work-heading"
            title={about.relatedWorkTitle}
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
