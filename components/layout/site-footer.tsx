import Link from "next/link";

import { getSiteSettings } from "@/lib/content";

export async function SiteFooter() {
  const settings = await getSiteSettings();

  return (
    <footer className="border-border/80 border-t bg-surface-subtle/40">
      <div className="container grid gap-6 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-serif text-2xl leading-none">{settings.siteName}</p>
          <p className="mt-3 max-w-xl text-muted-foreground text-sm leading-6">
            Product design portfolio for thoughtful, human-centred digital experiences
            across product strategy, UX systems, and interface craft.
          </p>
        </div>
        <address className="not-italic">
          <ul className="flex flex-wrap gap-4 text-sm">
            {settings.contactEmail ? (
              <li>
                <Link
                  className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
                  href={`mailto:${settings.contactEmail}`}
                >
                  {settings.contactEmail}
                </Link>
              </li>
            ) : null}
            {settings.linkedInUrl ? (
              <li>
                <Link
                  className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
                  href={settings.linkedInUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  LinkedIn
                </Link>
              </li>
            ) : null}
          </ul>
        </address>
      </div>
    </footer>
  );
}
