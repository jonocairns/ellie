"use client";

import { Copy } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/button/button";
import { EmailIcon } from "@/components/icons/email-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PhoneIcon } from "@/components/icons/phone-icon";
import { HoldTip, type HoldTipDemo } from "@/components/tip/hold-tip";

export type ContactDetails = {
  email: string;
  /** As shown, e.g. "+64 21 866629". The link drops the spaces. */
  phone: string;
  linkedIn: { url: string; handle: string };
};

/** Copies text, with the older copy command for browsers without the
 *  clipboard API (or pages not served over https). */
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

/**
 * One contact button with its copy tip (the tip rule, `HoldTip`): the
 * button follows its link; its tip shows a copy icon and the detail,
 * and clicking or tapping the tip copies it ("Copied to clipboard" for
 * the linger time). Keyboard: Tab to the button shows the tip, Tab again
 * reaches it, Enter copies.
 */
export function ContactButton({
  href,
  label,
  detail,
  copyValue = detail,
  icon,
  tipDemo,
  tipVia,
  external,
}: {
  href: string;
  label: string;
  detail: string;
  /** What the tip copies, if not the detail (LinkedIn copies its address). */
  copyValue?: string;
  icon: ReactNode;
  /** Freezes the tip open, for the tip rule's demo in the style guide. */
  tipDemo?: HoldTipDemo;
  tipVia?: "mouse" | "touch";
  external?: boolean;
}) {
  return (
    <HoldTip
      // They sit on the left of the page, so their tips line up left.
      align="start"
      activateLabel={`Copy ${label.toLowerCase()}: ${detail}`}
      demo={tipDemo}
      doneLabel="Copied to clipboard"
      icon={<Copy aria-hidden="true" />}
      iconFirst
      label={detail}
      onActivate={() => copyText(copyValue)}
      via={tipVia}
    >
      <Button
        asChild
        demo={tipDemo ? "hover" : undefined}
        size="large"
        variant="outline"
      >
        <a
          aria-label={`${label}: ${detail}`}
          href={href}
          tabIndex={tipDemo ? -1 : undefined}
          {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
        >
          {icon}
        </a>
      </Button>
    </HoldTip>
  );
}

/**
 * LinkedIn, phone and email as outlined buttons, for the contact band
 * (`bg-contact-band`; Ellie, 14 Dec 2026). A click or tap follows the
 * link; resting on one (mouse) or holding it (finger) opens its copy
 * tip, which copies the detail when clicked.
 */
export function ContactButtons({ details }: { details: ContactDetails }) {
  return (
    <div className="flex gap-6">
      <ContactButton
        copyValue={details.linkedIn.url}
        detail={details.linkedIn.handle}
        external
        href={details.linkedIn.url}
        icon={<LinkedInIcon />}
        label="LinkedIn"
      />
      <ContactButton
        detail={details.phone}
        href={`tel:${details.phone.replace(/\s/g, "")}`}
        icon={<PhoneIcon />}
        label="Phone"
      />
      <ContactButton
        detail={details.email}
        href={`mailto:${details.email}`}
        icon={<EmailIcon />}
        label="Email"
      />
    </div>
  );
}
