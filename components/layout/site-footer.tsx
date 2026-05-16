import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-border border-t">
      <div className="container grid gap-6 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-medium">Ellie Earle</p>
          <p className="mt-2 max-w-xl text-muted-foreground text-sm">
            Product design portfolio placeholder. Contact routes and CV hosting will be
            finalized in later slices.
          </p>
        </div>
        <address className="not-italic">
          <ul className="flex flex-wrap gap-4 text-sm">
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="mailto:hello@example.com"
              >
                hello@example.com
              </Link>
            </li>
            <li>
              <Link
                className="underline-offset-4 hover:underline"
                href="https://www.linkedin.com/"
              >
                LinkedIn placeholder
              </Link>
            </li>
          </ul>
        </address>
      </div>
    </footer>
  );
}
