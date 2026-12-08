import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SiteNav } from "@/components/layout/site-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";

/**
 * The bar at the top of every page: navigation on the left, the light/dark
 * switch and the logo (a link home) on the right, like the live site. It
 * stays at the top while you scroll, in frosted glass (`glass` tokens).
 * Props are for /design-system previews only (see SiteNav).
 */
export function SiteHeader({
  currentPath,
  defaultOpen,
}: {
  currentPath?: string;
  defaultOpen?: "work" | "menu";
}) {
  return (
    <header className="glass-container sticky top-0 z-40 border-border border-b">
      <div className="container flex h-20 items-center justify-between gap-6">
        <SiteNav currentPath={currentPath} defaultOpen={defaultOpen} />
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link
            aria-label="Ellie Earle, home"
            className="rounded-small text-logo"
            href="/"
          >
            <Logo className="h-4 desktop:h-6" />
          </Link>
        </div>
      </div>
    </header>
  );
}
