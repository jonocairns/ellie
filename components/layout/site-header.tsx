import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SiteNav } from "@/components/layout/site-nav";
import { ModeSwitch } from "@/components/theme/mode-switch";

/**
 * The bar at the top of every page: navigation on the left, the logo (a
 * link home) and then the light/dark switch on the right (Ellie, 11 Dec
 * 2026: the switch sits at the very top right). It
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
        <div className="flex items-center gap-6">
          <Link
            aria-label="Ellie Earle, home"
            className="rounded-small text-logo"
            href="/"
          >
            <Logo className="h-4 desktop:h-6" />
          </Link>
          <ModeSwitch />
        </div>
      </div>
    </header>
  );
}
