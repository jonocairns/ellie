"use client";

import { type PointerEvent, type ReactNode, useRef, useState } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
import { EmailIcon } from "@/components/icons/email-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PhoneIcon } from "@/components/icons/phone-icon";
import { breakpoints, motion } from "@/tokens/tokens";

export type ContactDetails = {
  email: string;
  /** As shown, e.g. "+64 21 866629". The link drops the spaces. */
  phone: string;
  linkedIn: { url: string; handle: string };
};

/**
 * Below desktop width, or on any touch screen, there's no hover label:
 * holding the button (finger or mouse) for a moment shows it instead.
 * After a hold, letting go doesn't follow the link, so people can read
 * the details without being sent to the phone or email app. A normal
 * tap or click follows the link when it's let go, as links always do.
 */
function useLongPress() {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const held = useRef(false);

  const stop = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  return {
    "data-tooltip-open": open || undefined,
    onPointerDown: (event: PointerEvent) => {
      held.current = false;
      // A mouse at desktop width already gets the hover label (the same
      // test as the CSS hover rule), so a slow click still follows the link.
      const hoverLabels = window.matchMedia(
        `(any-hover: hover) and (min-width: ${breakpoints.desktop}px)`,
      ).matches;
      if (event.pointerType === "mouse" && hoverLabels) return;
      timer.current = setTimeout(() => {
        held.current = true;
        setOpen(true);
      }, motion.duration.base);
    },
    onPointerUp: stop,
    onPointerCancel: stop,
    onPointerLeave: stop,
    // No phone "copy link" menu, so the tooltip is what a hold shows.
    onContextMenu: (event: { preventDefault: () => void }) => event.preventDefault(),
    onClick: (event: { preventDefault: () => void }) => {
      if (held.current) event.preventDefault();
      held.current = false;
    },
  };
}

function ContactButton({
  href,
  label,
  detail,
  icon,
  demo,
  demoTooltip = true,
  external,
}: {
  href: string;
  label: string;
  detail: string;
  icon: ReactNode;
  demo?: ButtonProps["demo"];
  /** In a frozen demo, whether this button's label shows. */
  demoTooltip?: boolean;
  external?: boolean;
}) {
  const longPress = useLongPress();
  return (
    <Button
      asChild
      className="hold-for-tooltip group"
      demo={demo}
      size="large"
      variant="outline"
    >
      <a
        aria-label={`${label}: ${detail}`}
        data-tooltip-hidden={demo && !demoTooltip ? true : undefined}
        tabIndex={demo ? -1 : undefined}
        href={href}
        {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
        {...longPress}
      >
        {icon}
        <span aria-hidden="true" className="tooltip type-x-small">
          {detail}
        </span>
      </a>
    </Button>
  );
}

/**
 * LinkedIn, phone and email as outlined buttons, for the contact band
 * (`bg-contact-band`; Ellie, 14 Dec 2026). On desktop, hovering one
 * shows its details in a small label after a short delay; on tablet and
 * phone (and any touch screen), holding it does the same.
 */
export function ContactButtons({
  details,
  demo,
}: {
  details: ContactDetails;
  /** Freezes a look for /design-system. */
  demo?: ButtonProps["demo"];
}) {
  return (
    <div className="flex gap-6">
      {/* Frozen demos show one label (the email's), so they don't overlap. */}
      <ContactButton
        demo={demo}
        demoTooltip={false}
        detail={details.linkedIn.handle}
        external
        href={details.linkedIn.url}
        icon={<LinkedInIcon />}
        label="LinkedIn"
      />
      <ContactButton
        demo={demo}
        demoTooltip={false}
        detail={details.phone}
        href={`tel:${details.phone.replace(/\s/g, "")}`}
        icon={<PhoneIcon />}
        label="Phone"
      />
      <ContactButton
        demo={demo}
        detail={details.email}
        href={`mailto:${details.email}`}
        icon={<EmailIcon />}
        label="Email"
      />
    </div>
  );
}
