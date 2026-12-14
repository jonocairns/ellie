import Link from "next/link";

import { footerContent } from "@/lib/footer";

/** The footer's links (the portfolio footer only; see SiteFooter). */
export function FooterLinks() {
  return (
    <ul className="flex flex-wrap justify-center gap-x-6 gap-y-1">
      {footerContent.links.map((link) => (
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
