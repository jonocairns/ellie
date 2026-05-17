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
import { getCaseStudies, getCaseStudy, listCaseStudySlugs } from "@/lib/content";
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
    image: entry.ogImage || undefined,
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
  const [entry, caseStudies] = await Promise.all([
    getCaseStudy(slug),
    getCaseStudies(),
  ]);

  if (!entry) {
    notFound();
  }

  if (entry.contentBlocks.length > 0) {
    return <CmsCaseStudyPage caseStudies={caseStudies} entry={entry} slug={slug} />;
  }

  return <CaseStudyStub entry={entry} slug={slug} />;
}

type CaseStudyEntry = NonNullable<Awaited<ReturnType<typeof getCaseStudy>>>;
type CaseStudyContentBlock = CaseStudyEntry["contentBlocks"][number];

function entryMeta(entry: CaseStudyEntry) {
  return [
    ["Company", entry.company],
    ["Role", entry.role],
    ["Period", entry.period],
  ] as const;
}

function CmsCaseStudyPage({
  caseStudies,
  entry,
  slug,
}: {
  caseStudies: CaseStudyEntry[];
  entry: CaseStudyEntry;
  slug: string;
}) {
  const headingId = `case-study-${slug}-heading`;
  const nav = caseStudyNav(caseStudies, slug);

  return (
    <CaseStudyShell
      eyebrow={nav?.eyebrow}
      headingId={headingId}
      meta={entryMeta(entry)}
      next={nav?.next}
      previous={nav?.previous}
      summary={entry.summary}
      title={entry.title}
    >
      <div className="mt-16 space-y-24">
        {entry.contentBlocks.map((block) => (
          <CaseStudyContentBlock
            block={block}
            key={`${block.discriminant}-${block.value.title}`}
            slug={slug}
          />
        ))}
      </div>
    </CaseStudyShell>
  );
}

function caseStudyNav(caseStudies: CaseStudyEntry[], slug: string) {
  const ordered = [...caseStudies].sort(
    (left, right) =>
      (left.sortOrder ?? 100) - (right.sortOrder ?? 100) ||
      left.title.localeCompare(right.title),
  );
  const index = ordered.findIndex((entry) => entry.slug === slug);
  const previous = index > 0 ? ordered[index - 1] : null;
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null;

  return {
    eyebrow: ordered[index]?.workGroup === "earlier" ? "Earlier work" : "Case study",
    previous: previous
      ? {
          href: `/work/${previous.slug}`,
          label: `Previous: ${previous.title}`,
        }
      : undefined,
    next: next
      ? {
          href: `/work/${next.slug}`,
          label: `Next: ${next.title}`,
        }
      : undefined,
  };
}

function CaseStudyContentBlock({
  block,
  slug,
}: {
  block: CaseStudyContentBlock;
  slug: string;
}) {
  if (block.discriminant === "section") {
    const value = block.value;
    return (
      <CaseStudySection
        eyebrow={value.eyebrow}
        title={value.title}
        body={value.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      />
    );
  }

  if (block.discriminant === "theme") {
    const value = block.value;
    return (
      <ThemeSection
        body={value.body}
        eyebrow={value.eyebrow}
        proof={value.proof}
        title={value.title}
      />
    );
  }

  if (block.discriminant === "proofStrip") {
    const value = block.value;
    return (
      <CaseStudyProofStrip
        headingId={`${slug}-${slugify(value.title)}-heading`}
        items={value.items}
        title={value.title}
      />
    );
  }

  if (block.discriminant === "artifact") {
    const value = block.value;
    const { height, image, width } = value;
    if (!image || !width || !height) return null;

    return (
      <ArtifactFrame
        alt={value.imageAlt ?? ""}
        caption={value.caption ?? ""}
        className={artifactSizeClassName(value.size)}
        height={height}
        src={image}
        title={value.title}
        width={width}
      />
    );
  }

  return null;
}

function artifactSizeClassName(size: "medium" | "large" | "full") {
  if (size === "full") return "mx-auto max-w-6xl";
  if (size === "large") return "mx-auto max-w-5xl";
  return "mx-auto max-w-3xl";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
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
              {entryMeta(entry).map(([label, value]) =>
                value ? (
                  <div key={label}>
                    <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                      {label}
                    </dt>
                    <dd className="mt-1 text-muted-foreground">{value}</dd>
                  </div>
                ) : null,
              )}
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
