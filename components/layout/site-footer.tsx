import Link from "next/link";

import { getSiteSettings } from "@/lib/content";
import { safeLinkedInHref, safeMailtoHref } from "@/lib/safe-url";

const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

export async function SiteFooter() {
  const settings = await getSiteSettings();
  const contactEmail = settings.contactEmail?.trim();
  const contactEmailHref = safeMailtoHref(settings.contactEmail);
  const linkedInHref = safeLinkedInHref(settings.linkedInUrl);

  return (
    <footer className="border-border/80 border-t bg-surface-subtle/40">
      <div className="container grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-serif text-2xl leading-none">{settings.siteName}</p>
          <p className="mt-3 max-w-xl text-muted-foreground text-sm leading-6">
            Product design portfolio for thoughtful, human-centred digital experiences
            across product strategy, UX systems, and interface craft.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    className="rounded-sm font-medium text-muted-foreground underline-offset-4 hover:text-accent hover:underline"
                    href={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="not-italic">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {contactEmail && contactEmailHref ? (
                <li>
                  <Link
                    className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
                    href={contactEmailHref}
                  >
                    Email: {contactEmail}
                  </Link>
                </li>
              ) : null}
              {linkedInHref ? (
                <li>
                  <Link
                    className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
                    href={linkedInHref}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    LinkedIn profile
                  </Link>
                </li>
              ) : null}
            </ul>
          </address>
        </div>
      </div>
    </footer>
  );
}
