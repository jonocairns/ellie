import Link from "next/link";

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
        <div className="flex items-center gap-3">
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 text-sm">
              <li>
                <Link
                  className="rounded-full px-3 py-2 font-medium text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                  href="/work"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  className="rounded-full px-3 py-2 font-medium text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
                  href="/about"
                >
                  About
                </Link>
              </li>
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
