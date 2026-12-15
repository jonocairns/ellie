import { Menu } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/button/button";
import { ContactButton } from "@/components/contact/contact-buttons";
import { BackToTopButton } from "@/components/footer/back-to-top";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip } from "@/components/tip/hold-tip";
import { getContactDetails } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The tip rule at a real screen width, shown inside the phone and tablet
 * previews in the style guide: tips frozen open as after a finger hold
 * (a little further below the button), each kept fully on screen. The
 * LinkedIn tip would cross the left edge, so it slides in. Hidden from
 * search engines.
 */
export const metadata = pageMetadata({
  title: "Tips preview | Ellie Earle",
  description: "The tip rule preview for the design system.",
  path: "/design-system/frames/tips",
  noIndex: true,
});

export default async function TipsFramePage() {
  const details = await getContactDetails();
  return (
    <main className="relative grid min-h-screen content-start bg-background text-foreground">
      <div className="container flex h-20 items-center justify-between gap-6 border-border border-b">
        <HoldTip align="start" demo="open" label="Open menu" via="touch">
          <Button aria-label="Menu" size="large" tabIndex={-1} variant="quiet">
            <Menu aria-hidden="true" className="size-icon-medium" />
          </Button>
        </HoldTip>
        <div className="flex items-center gap-6">
          <span aria-hidden="true">
            <Logo className="h-4 desktop:h-6" />
          </span>
          <ModeSwitch tipDemo="open" tipVia="touch" />
        </div>
      </div>
      <div className="mt-24 bg-contact-band py-12 pb-20">
        <div className="container">
          <ContactButton
            copyValue={details.linkedIn.url}
            detail={details.linkedIn.handle}
            href={details.linkedIn.url}
            icon={<LinkedInIcon />}
            label="LinkedIn"
            tipDemo="open"
            tipVia="touch"
          />
        </div>
      </div>
      <div className="float-corner">
        <BackToTopButton tipDemo="open" tipVia="touch" />
      </div>
    </main>
  );
}
