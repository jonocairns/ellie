"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Button } from "@/components/button/button";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { footerContent } from "@/lib/footer";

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
export function usePortfolioReturn() {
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
 * "Back to portfolio" (Ellie, 14 Dec 2026): the quiet small button with
 * its chevron on the left, at the start of the header throughout About
 * this site. Returns to the last portfolio page you were on, or home.
 */
export function BackButton({ className }: { className?: string }) {
  const href = usePortfolioReturn();

  return (
    <Button asChild className={className} size="small" variant="quiet">
      <Link href={href}>
        <ChevronUpIcon className="-rotate-90" />
        {footerContent.backToPortfolio}
      </Link>
    </Button>
  );
}
