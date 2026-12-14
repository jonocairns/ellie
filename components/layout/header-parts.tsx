"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { SiteNav } from "@/components/layout/site-nav";
import { rememberPortfolioPage } from "@/components/nav/back-button";
import { scrollToTop } from "@/components/nav/scroll-to-section";
import { aboutSiteHref, aboutSiteLabel, isAboutSite } from "@/lib/navigation";

/*
 * The start of the header. In the "About this site" section the main
 * navigation is replaced by the section's name, a link to the style guide
 * (Ellie, 11 Dec 2026); the section's own nav sits under the header.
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

  if (isAboutSite(path)) {
    return (
      <Link
        className="type-heading-3 rounded-small"
        href={aboutSiteHref}
        // Already on the style guide: go back up to its top.
        onClick={() => {
          if (path === aboutSiteHref) scrollToTop();
        }}
      >
        {aboutSiteLabel}
      </Link>
    );
  }
  return <SiteNav currentPath={currentPath} defaultOpen={defaultOpen} />;
}
