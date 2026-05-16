import Link from "next/link";
import { notFound } from "next/navigation";

import { PageShell, SectionContainer } from "@/components/layout/page-shell";
import { getCaseStudy, listCaseStudySlugs } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

type RouteParams = { slug: string };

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
