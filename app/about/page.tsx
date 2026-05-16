import Link from "next/link";

import {
  PageShell,
  SectionContainer,
  SectionIntro,
} from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getAboutPage } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const about = await getAboutPage();
  return pageMetadata({
    title: about.seoTitle || `${about.title} | Ellie Earle`,
    description: about.seoDescription || about.intro,
    path: "/about",
    image: about.ogImage ?? "/og/about.png",
    ogTitle: about.ogTitle,
    ogDescription: about.ogDescription,
  });
}

export default async function AboutPage() {
  const about = await getAboutPage();

  return (
    <PageShell>
      <SectionContainer aria-labelledby="about-heading" className="py-16 sm:py-20">
        <SectionIntro
          description={about.intro}
          eyebrow={about.eyebrow || undefined}
          headingId="about-heading"
          level={1}
          title={about.title}
        />
        {about.principles.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {about.principles.map((principle) => (
              <Card key={principle.heading}>
                <CardHeader>
                  <CardTitle asChild className="text-2xl">
                    <h2>{principle.heading}</h2>
                  </CardTitle>
                  <CardDescription>{principle.body}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : null}
        {about.ctaLabel && about.ctaHref ? (
          <Button asChild className="mt-8" variant="outline">
            <Link href={about.ctaHref}>{about.ctaLabel}</Link>
          </Button>
        ) : null}
      </SectionContainer>
    </PageShell>
  );
}
