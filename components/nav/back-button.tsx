"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { footerContent } from "@/lib/footer";
import { cn } from "@/lib/utils";

/** Where "Back to portfolio" returns to; set by `rememberPortfolioPage`. */
const storageKey = "last-portfolio-page";

/** Notes the page you're on, so the About this site section can return there. */
export function rememberPortfolioPage(path: string) {
  try {
    sessionStorage.setItem(storageKey, path);
  } catch {
    // Storage blocked (e.g. private browsing): the link falls back to home.
  }
}

/**
 * The last portfolio page you were on before About this site, or home
 * if there isn't one (e.g. the section was opened from a shared link).
 */
function usePortfolioReturn() {
  const [href, setHref] = useState("/");

  useEffect(() => {
    try {
      setHref(sessionStorage.getItem(storageKey) ?? "/");
    } catch {
      // Keep home.
    }
  }, []);

  return href;
}

/**
 * "Back to portfolio" at the bottom of the About this site nav (Ellie,
 * 11 Dec 2026): small capitals with an orange chevron, smaller than the
 * pages above it because it leaves the section rather than moving within
 * it. Words in the text colour (orange words would fail contrast at this
 * size on the dark-mode panel). Returns to the last portfolio page you
 * were on, or home. On phones it sits in the bar while the menu is open.
 */
export function BackButton({ className }: { className?: string }) {
  const href = usePortfolioReturn();

  return (
    <Link
      className={cn(
        "flex items-center gap-2 rounded-small py-2 text-foreground underline-offset-4 hover:underline",
        className,
      )}
      href={href}
    >
      <ChevronUpIcon className="size-icon-small -rotate-90 text-accent" />
      <span className="type-x-small font-semibold uppercase">
        {footerContent.backToPortfolio}
      </span>
    </Link>
  );
}
