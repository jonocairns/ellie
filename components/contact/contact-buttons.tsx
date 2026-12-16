"use client";

import { Copy } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/button/button";
import { EmailIcon } from "@/components/icons/email-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PhoneIcon } from "@/components/icons/phone-icon";
import { Tooltip } from "@/components/tooltip/tooltip";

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
 * One contact button with its copy tooltip (the tooltip rule, `Tooltip`): the
 * button follows its link; its tooltip shows a copy icon and the detail,
 * and clicking or tapping the tooltip copies it ("Copied to clipboard" for
 * the linger time). Keyboard: Tab to the button shows the tooltip, Tab again
 * reaches it, Enter copies.
 */
function ContactButton({
  href,
  label,
  detail,
  copyValue = detail,
  icon,
  external,
}: {
  href: string;
  label: string;
  detail: string;
  /** What the tooltip copies, if not the detail (LinkedIn copies its address). */
  copyValue?: string;
  icon: ReactNode;
  external?: boolean;
}) {
  return (
    <Tooltip
      // They sit on the left of the page, so their tooltips line up left.
      align="start"
      activateLabel={`Copy ${label.toLowerCase()}: ${detail}`}
      doneLabel="Copied to clipboard"
      icon={<Copy aria-hidden="true" />}
      iconFirst
      label={detail}
      onActivate={() => copyText(copyValue)}
    >
      <Button asChild size="large" variant="outline">
        <a
          aria-label={`${label}: ${detail}`}
          href={href}
          {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
        >
          {icon}
        </a>
      </Button>
    </Tooltip>
  );
}

/**
 * LinkedIn, phone and email as outlined buttons, for the contact band
 * (`bg-contact-band`; Ellie, 14 Dec 2026). A click or tap follows the
 * link; resting on one (mouse) or holding it (finger) opens its copy
 * tooltip, which copies the detail when clicked.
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
