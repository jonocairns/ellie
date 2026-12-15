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
        <h1 className="type-heading-1">Page heading</h1>
        <p className="type-body-large text-muted-foreground">
          Intro text: the top of the page, where the button takes you.
        </p>
        {/* Room to scroll, so the button has a reason to appear. */}
        <div className="h-screen" />
        <div className="h-screen" />
        <h2 className="type-heading-2">Section heading</h2>
        <p className="type-body text-muted-foreground">
          Body text: the last thing on the page before the footer.
        </p>
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
