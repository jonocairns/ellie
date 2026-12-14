"use client";

import { type ReactNode, type TouchEvent, useEffect, useRef, useState } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
import { EmailIcon } from "@/components/icons/email-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PhoneIcon } from "@/components/icons/phone-icon";
import { motion } from "@/tokens/tokens";

export type ContactDetails = {
  email: string;
  /** As shown, e.g. "+64 21 866629". The link drops the spaces. */
  phone: string;
  linkedIn: { url: string; handle: string };
};

/**
 * Touch screens have no hover label: holding the button for a moment
 * shows it instead, and it stays after you let go until you next touch
 * the screen (Ellie, 14 Dec 2026). After a hold, letting go doesn't
 * follow the link, so people can read the details without being sent to
 * the phone or email app. A normal tap follows the link, as always.
 * Touch events rather than pointer events: iPhones cancel a pointer
 * when their magnifier starts, and the magnifier is fine (sliding over
 * the label magnifies it), so a cancelled touch still counts as a hold.
 */
function useLongPress() {
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef({ x: 0, y: 0 });
  const held = useRef(false);

  // An open label closes at the next touch anywhere.
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    document.addEventListener("touchstart", close, { once: true });
    return () => document.removeEventListener("touchstart", close);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return {
    "data-tooltip-open": open || undefined,
    onTouchStart: (event: TouchEvent) => {
      const touch = event.touches[0];
      start.current = { x: touch.clientX, y: touch.clientY };
      held.current = false;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => {
        held.current = true;
        setOpen(true);
      }, motion.duration.base);
    },
    // Moving the finger (scrolling) isn't a hold.
    onTouchMove: (event: TouchEvent) => {
      const touch = event.touches[0];
      const moved = Math.hypot(
        touch.clientX - start.current.x,
        touch.clientY - start.current.y,
      );
      if (moved > touchSlop) clearTimeout(timer.current);
    },
    onTouchEnd: (event: TouchEvent) => {
      clearTimeout(timer.current);
      // After a hold, no tap: the label stays and the link isn't followed.
      if (held.current && event.cancelable) event.preventDefault();
    },
    // No "copy link" menu, so the label is what a hold shows.
    onContextMenu: (event: { preventDefault: () => void }) => event.preventDefault(),
    onClick: (event: { preventDefault: () => void }) => {
      if (held.current) event.preventDefault();
      held.current = false;
    },
  };
}

/** How far a finger can drift during a hold, in px (a browser default). */
const touchSlop = 10;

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
