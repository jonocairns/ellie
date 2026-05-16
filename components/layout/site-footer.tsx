import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-border/80 border-t bg-surface-subtle/40">
      <div className="container grid gap-6 py-10 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-serif text-2xl leading-none">Ellie Earle</p>
          <p className="mt-3 max-w-xl text-muted-foreground text-sm leading-6">
            Product design portfolio shell for thoughtful, human-centred digital
            experiences across product strategy, UX systems, and interface craft.
          </p>
        </div>
        <address className="not-italic">
          <ul className="flex flex-wrap gap-4 text-sm">
            <li>
              <Link
                className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
                href="mailto:hello@example.com"
              >
                hello@example.com
              </Link>
            </li>
            <li>
              <Link
                className="rounded-sm font-medium underline-offset-4 hover:text-accent hover:underline"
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
