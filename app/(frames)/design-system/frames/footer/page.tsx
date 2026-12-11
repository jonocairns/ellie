import { ScrollToEnd } from "@/components/design-system/scroll-to-end";
import { BackToTop } from "@/components/footer/back-to-top";
import { SiteFooter } from "@/components/footer/site-footer";
import { pageMetadata } from "@/lib/metadata";

/**
 * A bare page ending in the real footer, with the back-to-top button,
 * shown inside the device previews on /design-system. It opens scrolled to
 * the bottom so the button is showing; scroll up inside the preview to
 * watch it sink away, then down to watch it rise. Hidden from search
 * engines.
 */
export const metadata = pageMetadata({
  title: "Footer preview | Ellie Earle",
  description: "Footer and back-to-top preview for the design system.",
  path: "/design-system/frames/footer",
  noIndex: true,
});

export default function FooterFramePage() {
  return (
    <div className="flex min-h-screen flex-col" id="top">
      <ScrollToEnd />
      <main className="container grid max-w-content flex-1 content-start gap-4 py-12">
        <h1 className="type-heading-1">Southern Cross Health Insurance</h1>
        <p className="type-body-large text-muted-foreground">
          I worked across four teams in the customer enablement space, My Southern
          Cross. Here I designed and maintained complex end-to-end user journeys which
          allowed policyholders to easily view, understand and manage their cover and
          claims.
        </p>
        {/* Room to scroll, so the button has a reason to appear. */}
        <div className="h-screen" />
        <div className="h-screen" />
        <h2 className="type-heading-2">What was achieved</h2>
        <ul className="type-body grid list-disc gap-2 pl-6 text-muted-foreground">
          <li>Improved speed-to-answer and call completion outcomes.</li>
          <li>
            Callback functionality connected through Addons and other internal systems
            integrations.
          </li>
          <li>
            Help choices were designed as part of the member journey, not as a detached
            support page.
          </li>
        </ul>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
