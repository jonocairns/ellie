"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { SiteNav } from "@/components/layout/site-nav";
import { BackButton, rememberPortfolioPage } from "@/components/nav/back-button";
import { isAboutSite } from "@/lib/navigation";

/*
 * The start of the header. In the "About this site" section the main
 * navigation is replaced by "Back to portfolio" (Ellie, 14 Dec 2026);
 * the section's own nav, headed by its name, sits under the header.
 * `currentPath` and `defaultOpen` are for /design-system previews only.
 */

export function HeaderStart({
  currentPath,
  defaultOpen,
}: {
  currentPath?: string;
  defaultOpen?: "work" | "menu";
}) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";

  // Outside About this site, remember the page for "Back to portfolio".
  useEffect(() => {
    if (!currentPath && pathname && !isAboutSite(pathname)) {
      rememberPortfolioPage(pathname);
    }
  }, [currentPath, pathname]);

  // About this site: "Back to portfolio" replaces the main navigation
  // (Ellie, 14 Dec 2026); the section's name heads its own nav.
  if (isAboutSite(path)) return <BackButton className="-ml-3" />;
  return <SiteNav currentPath={currentPath} defaultOpen={defaultOpen} />;
}
