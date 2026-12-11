"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";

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
 * "Back to portfolio" in the About this site section's header (Ellie,
 * 11 Dec 2026): a chevron and small capitals in the wordmark's colour
 * (dark green in light mode, white in dark), level with "ABOUT THIS SITE"
 * in the logo opposite. Returns to the last portfolio page you were on,
 * or home.
 */
export function BackButton() {
  const [href, setHref] = useState("/");

  useEffect(() => {
    try {
      setHref(sessionStorage.getItem(storageKey) ?? "/");
    } catch {
      // Keep home.
    }
  }, []);

  return (
    <Link
      className="flex h-8 items-end gap-2 rounded-small text-logo underline-offset-4 hover:underline desktop:h-12"
      href={href}
    >
      <ChevronUpIcon className="size-icon-small -rotate-90" />
      <span className="type-tagline">Back to portfolio</span>
    </Link>
  );
}
