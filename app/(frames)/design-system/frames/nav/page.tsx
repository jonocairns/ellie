import { SiteHeader } from "@/components/layout/site-header";
import { pageMetadata } from "@/lib/metadata";

/**
 * A bare page with the real site header, shown inside the device previews
 * on /design-system. `?path=` pretends you're on that page; `?open=work` or
 * `?open=menu` starts with a menu open. Hidden from search engines.
 */
export const metadata = pageMetadata({
  title: "Nav preview | Ellie Earle",
  description: "Navigation preview for the design system.",
  path: "/design-system/frames/nav",
  noIndex: true,
});

export default async function NavFramePage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string; open?: string }>;
}) {
  const { path, open } = await searchParams;
  const defaultOpen = open === "work" || open === "menu" ? open : undefined;

  return (
    <div className="min-h-screen">
      <SiteHeader currentPath={path ?? "/"} defaultOpen={defaultOpen} />
      {/* Stand-in text, so you can scroll it under the glass bar. */}
      <div className="container grid max-w-content gap-4 py-8">
        <p className="type-eyebrow text-eyebrow">Eyebrow</p>
        <h1 className="type-heading-1">Page heading</h1>
        <p className="type-body-large text-muted-foreground">
          Intro text: a few sentences that set up the page. They run over more than one
          line, so you can see the text pass behind the bar when you scroll.
        </p>
        <section className="grid gap-4 pt-8">
          <h2 className="type-heading-2">Section heading</h2>
          <p className="type-body text-muted-foreground">
            Body text: the main content of the section. It runs over a few lines, so you
            can see how it sits under the heading and how wide the text gets on this
            screen.
          </p>
          <h3 className="type-heading-3 pt-4">Smaller heading</h3>
          <ul className="type-body grid list-disc gap-2 pl-6 text-muted-foreground">
            <li>List item 1</li>
            <li>List item 2</li>
            <li>List item 3</li>
          </ul>
        </section>
        {/* Strong colours, to check text on the glass stays readable. */}
        <div className="h-24 rounded-medium bg-primary" />
        <div className="h-24 rounded-medium bg-accent" />
        <div className="h-24 rounded-medium bg-foreground" />
        <p className="type-heading-1">Large text</p>
        <div className="h-96" />
      </div>
    </div>
  );
}
