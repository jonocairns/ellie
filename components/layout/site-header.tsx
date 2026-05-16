import Link from "next/link";

import { SiteNav } from "@/components/layout/site-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-border/80 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex min-h-20 items-center justify-between gap-5">
        <Link
          className="rounded-sm font-serif text-2xl leading-none tracking-normal underline-offset-4 hover:text-accent"
          href="/"
        >
          Ellie Earle
        </Link>
        <div className="flex items-center gap-2">
          <SiteNav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
