import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { HeaderStart } from "@/components/layout/header-parts";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { Tooltip } from "@/components/tooltip/tooltip";

/**
 * The bar at the top of every page: navigation on the left, the logo (a
 * link home) and then the light/dark switch on the right (Ellie, 11 Dec
 * 2026: the switch sits at the very top right). The logo always links
 * home. In the "About this site" section the navigation becomes the
 * section's name (see header-parts.tsx). It stays at the top while
 * you scroll, in frosted glass (`glass` tokens).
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
        <HeaderStart currentPath={currentPath} defaultOpen={defaultOpen} />
        <div className="flex items-center gap-6">
          {/* The logo's words don't say what it does: it gets a tooltip. */}
          <Tooltip label="Return to home">
            <Link
              aria-label="Ellie Earle, home"
              className="press-shrink rounded-small"
              href="/"
            >
              <Logo className="h-4 desktop:h-6" />
            </Link>
          </Tooltip>
          <ModeSwitch />
        </div>
      </div>
    </header>
  );
}
