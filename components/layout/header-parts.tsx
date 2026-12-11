"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

import { AboutSiteLogo, Logo } from "@/components/brand/logo";
import { SiteNav } from "@/components/layout/site-nav";
import { BackButton, rememberPortfolioPage } from "@/components/nav/back-button";
import { isAboutSite } from "@/lib/navigation";

/*
 * The two ends of the header, which change in the "About this site"
 * section (Ellie, 11 Dec 2026): "Back to portfolio" instead of the main
 * navigation, and the logo with "ABOUT THIS SITE" under it. The logo
 * always links home, from anywhere on the site.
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

  if (isAboutSite(path)) return <BackButton />;
  return <SiteNav currentPath={currentPath} defaultOpen={defaultOpen} />;
}

export function HeaderLogo({ currentPath }: { currentPath?: string }) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";
  const about = isAboutSite(path);

  if (about) {
    // Only the wordmark (the top half of the lockup) links home;
    // "ABOUT THIS SITE" under it is plain text (Ellie, 11 Dec 2026).
    return (
      <div className="relative">
        <AboutSiteLogo className="h-8 desktop:h-12" />
        <Link
          aria-label="Ellie Earle, home"
          className="absolute inset-x-0 top-0 h-1/2 rounded-small"
          href="/"
        />
        <p className="sr-only">About this site</p>
      </div>
    );
  }

  return (
    <Link aria-label="Ellie Earle, home" className="rounded-small" href="/">
      <Logo className="h-4 desktop:h-6" />
    </Link>
  );
}
