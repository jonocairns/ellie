import { SiteHeader } from "@/components/layout/site-header";
import { pageMetadata } from "@/lib/metadata";

/**
 * A bare page with the real site header, shown inside the device previews
 * on /styleguide. `?path=` pretends you're on that page; `?open=work` or
 * `?open=menu` starts with a menu open. Hidden from search engines.
 */
export const metadata = pageMetadata({
  title: "Nav preview | Ellie Earle",
  description: "Navigation preview for the style guide.",
  path: "/styleguide/frames/nav",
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
      {/* Sample page from the live site, so scrolling shows the glass. */}
      <div className="container grid max-w-content gap-4 py-8">
        <p className="type-small font-semibold uppercase tracking-wide text-accent-strong">
          Case study 02
        </p>
        <h1 className="type-heading-1">Southern Cross Health Insurance</h1>
        {[0, 1, 2].map((key) => (
          <p className="type-body text-muted-foreground" key={key}>
            I worked across four teams in the customer enablement space, My Southern
            Cross. Here I designed and maintained complex end-to-end user journeys which
            allowed policyholders to easily view, understand and manage their cover and
            claims.
          </p>
        ))}
        <div className="h-24 rounded-medium bg-primary" />
        <div className="h-24 rounded-medium bg-accent" />
      </div>
    </div>
  );
}
