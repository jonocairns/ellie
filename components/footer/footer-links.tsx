"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { usePortfolioReturn } from "@/components/nav/back-button";
import { footerContent } from "@/lib/footer";
import { aboutSiteHref, isAboutSite } from "@/lib/navigation";

/**
 * The footer's links. Inside About this site, its link becomes "Back to
 * portfolio", matching the header: back to the last page you were on
 * before the section, or home (Ellie, 11 Dec 2026).
 */
export function FooterLinks() {
  const path = usePathname() ?? "/";
  const portfolio = usePortfolioReturn();
  const about = isAboutSite(path);
  const links = footerContent.links.map((link) =>
    about && link.href === aboutSiteHref
      ? { label: footerContent.backToPortfolio, href: portfolio }
      : link,
  );

  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
      {links.map((link) => (
        <li key={link.label}>
          <Link
            className="type-small inline-block rounded-small py-1 font-medium underline-offset-4 hover:text-foreground hover:underline"
            href={link.href}
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
