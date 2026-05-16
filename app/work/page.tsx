import Link from "next/link";

import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Work | Ellie Earle",
  description: "Placeholder work index for Ellie Earle's product design case studies.",
  image: "/og/work.png",
  path: "/work",
});

export default function WorkPage() {
  return (
    <div className="container py-16 sm:py-20">
      <section aria-labelledby="work-heading" className="max-w-3xl">
        <p className="mb-4 text-accent text-sm font-semibold uppercase tracking-[0.14em]">
          Work
        </p>
        <h1
          className="font-serif text-4xl tracking-normal sm:text-5xl"
          id="work-heading"
        >
          Case study placeholders
        </h1>
        <p className="mt-5 text-lg text-muted-foreground">
          This page will become the work index for featured House of Travel and Southern
          Cross case studies. The route is live now so navigation, sharing metadata, and
          deployment can be verified early.
        </p>
        <Button asChild className="mt-8" variant="outline">
          <Link href="/">Return home</Link>
        </Button>
      </section>
    </div>
  );
}
