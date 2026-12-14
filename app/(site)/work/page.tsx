import Link from "next/link";
import { LinkTile } from "@/components/design-system/section";
import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { getCaseStudies, getWorkPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { aboutSiteHref } from "@/lib/navigation";

type CaseStudyEntry = Awaited<ReturnType<typeof getCaseStudies>>[number];

function bySortOrder(left: CaseStudyEntry, right: CaseStudyEntry) {
  return (
    (left.sortOrder ?? 100) - (right.sortOrder ?? 100) ||
    left.title.localeCompare(right.title)
  );
}

export async function generateMetadata() {
  const work = await getWorkPage();
  return pageMetadata({
    title: work.seoTitle || `${work.title} | Ellie Earle`,
    description: work.seoDescription || work.description,
    path: "/work",
    image: work.ogImage || undefined,
    ogTitle: work.ogTitle,
    ogDescription: work.ogDescription,
  });
}

export default async function WorkPage() {
  const [work, caseStudies] = await Promise.all([getWorkPage(), getCaseStudies()]);
  const featured = caseStudies
    .filter((entry) => entry.workGroup === "featured")
    .sort(bySortOrder);
  const earlier = caseStudies
    .filter((entry) => entry.workGroup === "earlier")
    .sort(bySortOrder);

  return (
    <PageShell>
      <SectionContainer aria-labelledby="work-heading" className="py-16 sm:py-20">
        <SectionIntro
          description={work.description}
          eyebrow={work.eyebrow}
          headingId="work-heading"
          level={1}
          title={work.title}
        />

        <ol className="mt-14 flex flex-col gap-14 sm:gap-20">
          {featured.map((entry, index) => (
            <WorkIndexItem entry={entry} index={index + 1} key={entry.slug} />
          ))}
        </ol>

        {earlier.length > 0 ? (
          <section
            aria-labelledby="earlier-work-heading"
            className="mt-24 border-border/70 border-t pt-12 sm:mt-32 sm:pt-16"
          >
            <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
              {work.earlierEyebrow}
            </p>
            <h2
              className="mt-3 font-serif text-2xl leading-tight tracking-normal sm:text-3xl"
              id="earlier-work-heading"
            >
              {work.earlierTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground leading-7">
              {work.earlierDescription}
            </p>

            <ul className="mt-10 flex flex-col gap-10">
              {earlier.map((entry) => (
                <li key={entry.slug}>
                  <article className="grid gap-4 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
                    <div className="text-muted-foreground text-xs font-medium uppercase tracking-[0.16em]">
                      {entry.period ? <span>{entry.period}</span> : null}
                    </div>
                    <div className="max-w-3xl">
                      <h3 className="font-serif text-2xl leading-tight tracking-normal sm:text-3xl">
                        <Link
                          className="rounded-sm decoration-accent decoration-2 underline-offset-[6px] hover:underline focus-visible:underline"
                          href={`/work/${entry.slug}`}
                        >
                          {entry.title}
                        </Link>
                      </h3>
                      <p className="mt-4 text-muted-foreground leading-7">
                        {entry.summary}
                      </p>
                      <p className="mt-5">
                        <Link
                          className="inline-flex items-center gap-2 rounded-sm font-semibold text-accent text-sm underline-offset-4 hover:underline focus-visible:underline"
                          href={`/work/${entry.slug}`}
                        >
                          See the projects
                          <span aria-hidden="true">→</span>
                        </Link>
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {/* Design system card (Ellie, 8 Dec 2026). Linked up now; the
            wording and look are placeholders until this page is rebuilt
            (M4) and the content pass (M5). */}
        <section
          aria-labelledby="design-system-heading"
          className="mt-24 grid gap-6 border-border border-t pt-12"
        >
          <h2 className="type-heading-2" id="design-system-heading">
            Personal project
          </h2>
          <LinkTile href={aboutSiteHref} title="Design system">
            Placeholder: a short line on the design system behind this site, the style
            guide and component library, and why I built it. Lorem ipsum dolor sit amet.
          </LinkTile>
        </section>
      </SectionContainer>
    </PageShell>
  );
}

function WorkIndexItem({ entry, index }: { entry: CaseStudyEntry; index: number }) {
  const meta = [entry.role, entry.period].filter(Boolean).join(" · ");
  const indexLabel = String(index).padStart(2, "0");

  return (
    <li className="border-border/80 border-t pt-8 first:border-t-0 first:pt-0">
      <article className="grid gap-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12">
        <div className="flex flex-col gap-2 text-muted-foreground text-xs font-medium uppercase tracking-[0.16em]">
          <span
            aria-hidden="true"
            className="font-serif font-normal text-3xl text-accent normal-case tracking-normal"
          >
            {indexLabel}
          </span>
          {entry.company ? (
            <span className="text-foreground">{entry.company}</span>
          ) : null}
          {meta ? <span>{meta}</span> : null}
        </div>
        <div className="max-w-3xl">
          <h2 className="font-serif text-3xl leading-tight tracking-normal sm:text-4xl">
            <Link
              className="rounded-sm decoration-accent decoration-2 underline-offset-[6px] hover:underline focus-visible:underline"
              href={`/work/${entry.slug}`}
            >
              {entry.title}
            </Link>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-8">
            {entry.summary}
          </p>
          <p className="mt-6">
            <Link
              className="inline-flex items-center gap-2 rounded-sm font-semibold text-accent underline-offset-4 hover:underline focus-visible:underline"
              href={`/work/${entry.slug}`}
            >
              Read the case study
              <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </article>
    </li>
  );
}
