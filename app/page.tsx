import Link from "next/link";

import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ellie Earle | Product Designer",
  description:
    "A first preview of Ellie Earle's product design portfolio, with featured work and contact pathways coming next.",
  image: "/og/home.png",
});

export default function HomePage() {
  return (
    <PageShell>
      <SectionContainer aria-labelledby="home-heading" className="py-16 sm:py-24">
        <div>
          <p className="mb-5 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
            Product designer
          </p>
          <h1
            className="font-serif text-5xl leading-tight tracking-normal sm:text-6xl lg:text-7xl"
            id="home-heading"
          >
            Ideas shaped by curiosity & empathy lead to truly meaningful design
            experiences.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-8">
            Ellie shapes complex digital journeys into clear, useful product experiences
            through research, systems thinking, and hands-on UI craft.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/work">View work</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">About Ellie</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>

      <SectionContainer className="pt-0" id="selected-work">
        <SectionIntro
          className="mb-8"
          description="Two featured case study paths frame Ellie's work across practice building, systems, and member-facing product journeys."
          headingId="selected-work-heading"
          title="Selected work paths"
        />
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>House of Travel</CardTitle>
              <CardDescription>
                Establishing UX practice, shaping design systems, and simplifying travel
                consultant workflows.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Southern Cross</CardTitle>
              <CardDescription>
                Helping members understand cover, complete policy changes, and find
                support at the right moment.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </SectionContainer>
    </PageShell>
  );
}
