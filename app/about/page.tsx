import Link from "next/link";

import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About | Ellie Earle",
  description: "Placeholder about page for Ellie Earle's product design portfolio.",
  image: "/og/about.png",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="container py-16 sm:py-20">
      <section aria-labelledby="about-heading" className="max-w-3xl">
        <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          About
        </p>
        <h1
          className="font-serif text-4xl tracking-normal sm:text-5xl"
          id="about-heading"
        >
          About Ellie
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          This placeholder reserves space for Ellie's bio, approach, CV link, and
          plain-text contact routes. Later slices will replace this with migrated
          content from the current portfolio.
        </p>
        <Button asChild className="mt-8" variant="outline">
          <Link href="/work">Explore work</Link>
        </Button>
      </section>
    </div>
  );
}
