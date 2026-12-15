"use client";

import { Copy } from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
  useEffect,
  useRef,
  useState,
} from "react";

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

/** A button's look, frozen for /design-system. "copied" shows the
 *  message after a copy. */
export type ContactDemoState = NonNullable<ButtonProps["demo"]> | "copied";

/** How far a finger can drift during a hold, in px (a browser default). */
const touchSlop = 10;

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
 * Hold to copy (Ellie, 15 Dec 2026). Resting a mouse on the button, or
 * holding a finger on it, for the slow duration shows the detail
 * with a copy icon. Clicking or letting go after that copies the detail
 * instead of following the link, and the label says "Copied to
 * clipboard" for the linger time before fading. A quicker click or
 * tap follows the link as usual. Keyboard: focus shows the detail and
 * Enter follows the link.
 *
 * Touch events rather than pointer events for fingers: iPhones cancel a
 * pointer when their magnifier starts. Copying happens on release
 * because browsers only allow it straight after a click, tap or release.
 */
function useHoldToCopy(copyValue: string) {
  const [shown, setShown] = useState(false);
  const [message, setMessage] = useState<"detail" | "copied">("detail");
  const ready = useRef(false);
  const handled = useRef(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lingerTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef({ x: 0, y: 0 });

  useEffect(
    () => () => {
      clearTimeout(holdTimer.current);
      clearTimeout(lingerTimer.current);
    },
    [],
  );

  const startHold = () => {
    clearTimeout(holdTimer.current);
    handled.current = false;
    holdTimer.current = setTimeout(() => {
      clearTimeout(lingerTimer.current);
      ready.current = true;
      setMessage("detail");
      setShown(true);
    }, motion.duration.slow);
  };

  const hide = () => {
    clearTimeout(holdTimer.current);
    ready.current = false;
    setShown(false);
  };

  const copy = async () => {
    ready.current = false;
    handled.current = true;
    if (!(await copyText(copyValue))) return;
    setMessage("copied");
    setShown(true);
    clearTimeout(lingerTimer.current);
    lingerTimer.current = setTimeout(() => setShown(false), motion.linger);
  };

  return {
    shown,
    message,
    // Copy icon only while a release would copy.
    readyToCopy: shown && message === "detail",
    handlers: {
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType === "mouse") startHold();
      },
      onPointerLeave: (event: PointerEvent) => {
        // "Copied" stays for its linger time; the detail goes with the mouse.
        if (event.pointerType === "mouse" && ready.current) hide();
        else clearTimeout(holdTimer.current);
      },
      onTouchStart: (event: TouchEvent) => {
        const touch = event.touches[0];
        start.current = { x: touch.clientX, y: touch.clientY };
        startHold();
      },
      // Moving the finger (scrolling) isn't a hold.
      onTouchMove: (event: TouchEvent) => {
        const touch = event.touches[0];
        const moved = Math.hypot(
          touch.clientX - start.current.x,
          touch.clientY - start.current.y,
        );
        if (moved > touchSlop) clearTimeout(holdTimer.current);
      },
      onTouchEnd: (event: TouchEvent) => {
        clearTimeout(holdTimer.current);
        if (!ready.current) return;
        // After a hold: copy, and no tap (the link isn't followed).
        if (event.cancelable) event.preventDefault();
        void copy();
      },
      // No "copy link" menu on a long press: the label is what it shows.
      onContextMenu: (event: MouseEvent) => event.preventDefault(),
      onClick: (event: MouseEvent) => {
        if (handled.current) {
          event.preventDefault();
          handled.current = false;
        } else if (ready.current) {
          event.preventDefault();
          void copy();
        }
      },
    },
  };
}

function ContactButton({
  href,
  label,
  detail,
  copyValue = detail,
  icon,
  demo,
  demoTooltip = true,
  external,
}: {
  href: string;
  label: string;
  detail: string;
  /** What a hold copies, if not the detail (LinkedIn copies its address). */
  copyValue?: string;
  icon: ReactNode;
  demo?: ContactDemoState;
  /** In a frozen demo, whether this button's label shows. */
  demoTooltip?: boolean;
  external?: boolean;
}) {
  const { shown, message, readyToCopy, handlers } = useHoldToCopy(copyValue);
  const showCopied = demo ? demo === "copied" : message === "copied";
  const showCopyIcon = demo ? demo === "hover" || demo === "pressed" : readyToCopy;

  return (
    <Button
      asChild
      className="hold-for-tooltip group relative"
      demo={demo === "copied" ? "hover" : demo}
      size="large"
      variant="outline"
    >
      <a
        aria-label={`${label}: ${detail}`}
        data-tooltip-hidden={demo && !demoTooltip ? true : undefined}
        data-tooltip-open={shown || undefined}
        tabIndex={demo ? -1 : undefined}
        href={href}
        {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
        {...handlers}
      >
        {icon}
        <span
          aria-hidden="true"
          className="tooltip tooltip-manual type-x-small flex items-center gap-2"
        >
          {showCopied ? (
            "Copied to clipboard"
          ) : (
            <>
              {detail}
              {showCopyIcon && <Copy className="size-icon-small" />}
            </>
          )}
        </span>
        {/* Screen readers hear the copy too. */}
        <span className="sr-only" role="status">
          {!demo && message === "copied" && shown ? "Copied to clipboard" : ""}
        </span>
      </a>
    </Button>
  );
}

/**
 * LinkedIn, phone and email as outlined buttons, for the contact band
 * (`bg-contact-band`; Ellie, 14 Dec 2026). A click or tap follows the
 * link; resting on one (mouse) or holding it (finger) shows its detail
 * with a copy icon, and then a click or release copies it.
 */
export function ContactButtons({
  details,
  demo,
}: {
  details: ContactDetails;
  /** Freezes a look for /design-system. */
  demo?: ContactDemoState;
}) {
  return (
    <div className="flex gap-6">
      {/* Frozen demos show one label (the email's), so they don't overlap. */}
      <ContactButton
        demo={demo}
        demoTooltip={false}
        copyValue={details.linkedIn.url}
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
