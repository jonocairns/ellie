import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type PageShellProps = {
  children: ReactNode;
  className?: string;
};

export function PageShell({ children, className }: PageShellProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-surface-subtle/55"
      />
      {children}
    </div>
  );
}

type SectionContainerProps = ComponentProps<"section"> & {
  children: ReactNode;
};

export function SectionContainer({
  children,
  className,
  ...props
}: SectionContainerProps) {
  return (
    <section className={cn("container py-12 sm:py-16", className)} {...props}>
      {children}
    </section>
  );
}

type SectionIntroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  headingId?: string;
  level?: 1 | 2;
  className?: string;
};

export function SectionIntro({
  eyebrow,
  title,
  description,
  headingId,
  level = 2,
  className,
}: SectionIntroProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? (
        <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className="font-serif text-4xl leading-tight tracking-normal sm:text-5xl"
        id={headingId}
      >
        {title}
      </Heading>
      {description ? (
        <p className="mt-5 text-lg text-muted-foreground leading-8">{description}</p>
      ) : null}
    </div>
  );
}
