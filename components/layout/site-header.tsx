import Link from "next/link";

import { ThemeToggle } from "@/components/theme/theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-border border-b bg-background/95">
      <div className="container flex min-h-20 items-center justify-between gap-5">
        <Link
          className="font-semibold text-lg tracking-normal underline-offset-4 hover:underline"
          href="/"
        >
          Ellie Earle
        </Link>
        <div className="flex items-center gap-3">
          <nav aria-label="Main navigation">
            <ul className="flex items-center gap-1 text-sm">
              <li>
                <Link
                  className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
                  href="/work"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  className="rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-secondary-foreground"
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
