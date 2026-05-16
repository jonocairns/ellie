import Link from "next/link";

import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ellie Earle | Product Designer",
  description:
    "A first preview of Ellie Earle's product design portfolio, with featured work and contact pathways coming next.",
  image: "/og/home.png",
});

export default function HomePage() {
  return (
    <div className="container py-16 sm:py-24">
      <section aria-labelledby="home-heading" className="max-w-4xl">
        <p className="mb-5 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          Portfolio preview
        </p>
        <h1
          className="font-serif text-5xl leading-tight tracking-normal sm:text-6xl"
          id="home-heading"
        >
          Ideas shaped by curiosity & empathy lead to truly meaningful design
          experiences.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          This foundation shell sets up Ellie's portfolio structure, theme, routes,
          metadata, and build tooling before the real case study content is migrated.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/work">View work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/about">About Ellie</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
