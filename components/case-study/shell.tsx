import Link from "next/link";
import type { ReactNode } from "react";

import { PageShell, SectionContainer } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MetaItem = readonly [label: string, value: string];

type RelatedLink = {
  href: string;
  label: string;
};

type CaseStudyShellProps = {
  children: ReactNode;
  eyebrow?: string;
  headingId: string;
  meta?: ReadonlyArray<MetaItem | readonly [string, string | null | undefined]>;
  next?: RelatedLink;
  previous?: RelatedLink;
  summary: string;
  title: string;
};

export function CaseStudyShell({
  children,
  eyebrow = "Case study",
  headingId,
  meta,
  next,
  previous,
  summary,
  title,
}: CaseStudyShellProps) {
  const metaEntries = (meta ?? []).filter(
    (item): item is MetaItem => typeof item[1] === "string" && item[1].length > 0,
  );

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
                {eyebrow}
              </p>
              <h1
                className="max-w-4xl font-serif text-4xl leading-tight tracking-normal sm:text-5xl lg:text-6xl"
                id={headingId}
              >
                {title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-8">
                {summary}
              </p>
            </div>

            {metaEntries.length > 0 ? (
              <aside
                aria-label="Case study details"
                className="self-start rounded-lg border border-border bg-surface-raised p-6 text-sm leading-6"
              >
                <dl className="grid gap-4">
                  {metaEntries.map(([label, value]) => (
                    <div key={label}>
                      <dt className="font-semibold text-foreground text-xs uppercase tracking-[0.14em]">
                        {label}
                      </dt>
                      <dd className="mt-1 text-muted-foreground">{value}</dd>
                    </div>
                  ))}
                </dl>
              </aside>
            ) : null}
          </header>

          {children}

          {previous || next ? (
            <nav
              aria-label="Related work"
              className="mt-20 flex flex-col gap-4 border-border/80 border-t pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <Button asChild variant="outline">
                <Link href="/work">Return to work index</Link>
              </Button>
              {next ? (
                <Button asChild>
                  <Link href={next.href}>{next.label}</Link>
                </Button>
              ) : previous ? (
                <Button asChild>
                  <Link href={previous.href}>{previous.label}</Link>
                </Button>
              ) : null}
            </nav>
          ) : null}
        </article>
      </SectionContainer>
    </PageShell>
  );
}

type CaseStudySectionProps = {
  body: ReactNode;
  eyebrow: string;
  title: string;
  className?: string;
};

export function CaseStudySection({
  body,
  className,
  eyebrow,
  title,
}: CaseStudySectionProps) {
  return (
    <section
      className={cn(
        "mt-16 grid gap-8 border-border/80 border-t pt-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-16",
        className,
      )}
    >
      <div>
        <p className="text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-normal">
          {title}
        </h2>
      </div>
      <div className="max-w-3xl space-y-5 text-muted-foreground leading-8">{body}</div>
    </section>
  );
}

type CaseStudyProofItem = {
  copy: string;
  label: string;
};

type CaseStudyProofStripProps = {
  headingId: string;
  items: ReadonlyArray<CaseStudyProofItem>;
  title: string;
};

export function CaseStudyProofStrip({
  headingId,
  items,
  title,
}: CaseStudyProofStripProps) {
  const columns =
    items.length >= 4
      ? "md:grid-cols-4"
      : items.length === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2";

  return (
    <section
      aria-labelledby={headingId}
      className="mt-16 rounded-lg border border-border bg-surface-raised p-6 sm:p-8"
    >
      <h2
        className="font-serif text-2xl leading-tight tracking-normal sm:text-3xl"
        id={headingId}
      >
        {title}
      </h2>
      <div className={cn("mt-8 grid gap-6", columns)}>
        {items.map((item) => (
          <div className="border-border/70 border-t pt-4" key={item.label}>
            <h3 className="font-semibold text-accent text-sm uppercase tracking-[0.14em]">
              {item.label}
            </h3>
            <p className="mt-3 text-muted-foreground text-sm leading-6">{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

type ThemeSectionProps = {
  body: ReadonlyArray<string>;
  eyebrow: string;
  proof?: ReadonlyArray<string>;
  title: string;
};

export function ThemeSection({ body, eyebrow, proof, title }: ThemeSectionProps) {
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
        {proof && proof.length > 0 ? (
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
        ) : null}
      </div>
    </section>
  );
}

export function BackToWorkLink() {
  return (
    <Link
      className="inline-flex items-center gap-2 rounded-sm font-medium text-muted-foreground text-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:text-foreground focus-visible:underline"
      href="/work"
    >
      <span aria-hidden="true">←</span> All work
    </Link>
  );
}
