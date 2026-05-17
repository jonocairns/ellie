import Link from "next/link";

import { PageShell, SectionContainer } from "@/components/layout/page-shell";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Page not found | Ellie Earle",
  description:
    "This portfolio page could not be found. Return to Ellie Earle's selected product design work or about page.",
  path: "/missing-page",
  image: "/og/home.png",
  ogTitle: "Page not found | Ellie Earle",
  ogDescription: "Return to Ellie Earle's selected product design work or about page.",
});

export default function NotFound() {
  return (
    <PageShell>
      <SectionContainer aria-labelledby="not-found-heading" className="py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="mb-5 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
            404
          </p>
          <h1
            className="font-serif text-5xl leading-tight tracking-normal sm:text-6xl"
            id="not-found-heading"
          >
            This page has moved out of the flow.
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-8">
            The route you followed is not part of the launch portfolio. Start with the
            selected work, or read more about Ellie and how to get in touch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/work">View selected work</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">About Ellie</Link>
            </Button>
          </div>
        </div>
      </SectionContainer>
    </PageShell>
  );
}
