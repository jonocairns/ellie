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
  title: "About | Ellie Earle",
  description: "Placeholder about page for Ellie Earle's product design portfolio.",
  image: "/og/about.png",
  path: "/about",
});

export default function AboutPage() {
  return (
    <PageShell>
      <SectionContainer aria-labelledby="about-heading" className="py-16 sm:py-20">
        <SectionIntro
          description="Ellie is a product designer who brings curiosity, care, and structure to digital products that need to serve real people clearly."
          eyebrow="About"
          headingId="about-heading"
          level={1}
          title="About Ellie"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle asChild className="text-2xl">
                <h2>Curious</h2>
              </CardTitle>
              <CardDescription>
                Starts with questions and keeps digging until the user need is clear.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle asChild className="text-2xl">
                <h2>Systems-minded</h2>
              </CardTitle>
              <CardDescription>
                Shapes patterns, files, and components so teams can move with less
                friction.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle asChild className="text-2xl">
                <h2>Human</h2>
              </CardTitle>
              <CardDescription>
                Keeps collaboration generous, practical, and grounded in inclusive
                outcomes.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
        <Button asChild className="mt-8" variant="outline">
          <Link href="/work">Explore work</Link>
        </Button>
      </SectionContainer>
    </PageShell>
  );
}
