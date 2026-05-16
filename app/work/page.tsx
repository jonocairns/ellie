import Link from "next/link";

import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work | Ellie Earle",
  description: "Placeholder work index for Ellie Earle's product design case studies.",
  image: "/og/work.png",
  path: "/work",
});

export default function WorkPage() {
  return (
    <PageShell>
      <SectionContainer aria-labelledby="work-heading" className="py-16 sm:py-20">
        <SectionIntro
          description="A focused index for product design work across systems, service journeys, and complex decision-making flows."
          eyebrow="Work"
          headingId="work-heading"
          level={1}
          title="Selected case studies"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          <Card className="bg-surface-raised">
            <CardHeader>
              <CardTitle asChild>
                <h2>House of Travel</h2>
              </CardTitle>
              <CardDescription>
                Design systems, UX adoption, and Tripbuilder checkout flow design for
                travel consultants.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm leading-6">
                Practice-building work connects team education with shipped product
                improvements and developer-friendly handoff.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-surface-raised">
            <CardHeader>
              <CardTitle asChild>
                <h2>Southern Cross</h2>
              </CardTitle>
              <CardDescription>
                Member-facing insurance journeys designed around clarity, confidence,
                and timely support.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground text-sm leading-6">
                Procedure Checker, Manage My Cover, and contextual contact pathways show
                how design can reduce uncertainty in complex service moments.
              </p>
            </CardContent>
          </Card>
        </div>
        <Button asChild className="mt-8" variant="outline">
          <Link href="/">Return home</Link>
        </Button>
      </SectionContainer>
    </PageShell>
  );
}
