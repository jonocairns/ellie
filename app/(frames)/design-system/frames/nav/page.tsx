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
      {/* Sample from the live Southern Cross page, so you can see the type
          in place and scroll it under the glass bar. */}
      <div className="container grid max-w-content gap-4 py-8">
        <p className="type-eyebrow text-eyebrow">Case study 02</p>
        <h1 className="type-heading-1">Southern Cross Health Insurance</h1>
        <p className="type-body-large text-muted-foreground">
          I worked across four teams in the customer enablement space, My Southern
          Cross. Here I designed and maintained complex end-to-end user journeys which
          allowed policyholders to easily view, understand and manage their cover and
          claims.
        </p>
        <section className="grid gap-4 pt-8">
          <h2 className="type-heading-2">Improving cross-team collaboration</h2>
          <p className="type-body text-muted-foreground">
            Alongside member-facing delivery, I led a Figma file storage restructure
            from team-based ownership to an environment-based model. The change was
            planned to roll out in three phases so designers and developers could find
            the right assets with less dependency on individual team knowledge.
          </p>
          <h3 className="type-heading-3 pt-4">What was achieved</h3>
          <ul className="type-body grid list-disc gap-2 pl-6 text-muted-foreground">
            <li>
              Increased visibility and findability of designs across teams &
              stakeholders.
            </li>
            <li>Reduction in duplicated efforts through reusability.</li>
            <li>Faster and more efficient handoffs & onboarding.</li>
          </ul>
        </section>
        <section className="grid gap-4 pt-8">
          <h2 className="type-heading-2">Procedure Checker</h2>
          <p className="type-body text-muted-foreground">
            This feature offered users better understanding of their cover with a
            function that searched their policy for a specific surgical procedure to see
            if there was cover available for it in their surgical procedures benefit.
          </p>
        </section>
        {/* Strong colours, to check text on the glass stays readable. */}
        <div className="h-24 rounded-medium bg-primary" />
        <div className="h-24 rounded-medium bg-accent" />
        <div className="h-24 rounded-medium bg-foreground" />
        <p className="type-heading-1">Procedure Checker</p>
        <div className="h-96" />
      </div>
    </div>
  );
}
