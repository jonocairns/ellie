import Link from "next/link";

import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

const PAGE_TITLE = "Selected work";
const PAGE_DESCRIPTION =
  "Two recent case studies on building UX practice, design systems, and member-facing flows for complex insurance journeys.";

export const metadata = pageMetadata({
  title: "Selected work | Ellie Earle",
  description:
    "Featured product design case studies from House of Travel and Southern Cross — design systems, shipped flows, and simplifying complex services.",
  image: "/og/work.png",
  path: "/work",
});

export default async function WorkPage() {
  const caseStudies = await getCaseStudies();
  const featured = caseStudies.filter((entry) => entry.featured);

  return (
    <PageShell>
      <SectionContainer aria-labelledby="work-heading" className="py-16 sm:py-20">
        <SectionIntro
          description={PAGE_DESCRIPTION}
          eyebrow="Work"
          headingId="work-heading"
          level={1}
          title={PAGE_TITLE}
        />

        <ol className="mt-14 flex flex-col gap-14 sm:gap-20">
          {featured.map((entry, index) => {
            const meta = [entry.role, entry.period].filter(Boolean).join(" · ");
            const indexLabel = String(index + 1).padStart(2, "0");

            return (
              <li
                className="border-border/80 border-t pt-8 first:border-t-0 first:pt-0"
                key={entry.slug}
              >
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
          })}
        </ol>

        <p className="mt-16 max-w-2xl border-border/70 border-t pt-8 text-muted-foreground text-sm leading-7">
          Be Intent and earlier graphic and motion work are documented but held back
          from the launch index. Get in touch if you would like to walk through them.
        </p>
      </SectionContainer>
    </PageShell>
  );
}
