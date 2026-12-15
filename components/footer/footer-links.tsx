"use client";

import Link from "next/link";

import { usePortfolioReturn } from "@/components/nav/back-button";
import { footerContent } from "@/lib/footer";

const linkClass =
  "type-small inline-block rounded-small py-1 font-medium underline-offset-4 hover:text-foreground hover:underline";

/** The portfolio footer's links: "About this site". */
export function FooterLinks() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
      {footerContent.links.map((link) => (
        <li key={link.label}>
          <Link className={linkClass} href={link.href}>
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Inside About this site (Ellie, 15 Dec 2026): "Back to portfolio" in the
 * same style as the portfolio footer's "About this site" link, returning
 * to the last portfolio page visited (or home), like the header's link.
 */
export function FooterBackLink() {
  const href = usePortfolioReturn();
  return (
    <Link className={linkClass} href={href}>
      {footerContent.backToPortfolio}
    </Link>
  );
}
