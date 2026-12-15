"use client";

import { Copy } from "lucide-react";
import {
  type KeyboardEvent,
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

/** A button's look, frozen for /design-system. "tip-hover" shows the
 *  tip with the mouse on it; "copied" the message after a copy. */
export type ContactDemoState =
  | NonNullable<ButtonProps["demo"]>
  | "tip-hover"
  | "copied";

/** Closes the tip that's open, if any: only one shows at a time, so
 *  opening another fades this one out as the new one fades in. */
let closeOpenTip: (() => void) | undefined;

/** How far a finger can drift before a hold counts as a scroll, in px
 *  (a browser default). */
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
 * The copy tip (Ellie, 15 Dec 2026). The button itself always follows
 * its link. Resting a mouse on it (`motion.tip.hover`) or holding a
 * finger on it (`motion.tip.hold`) opens a tip underneath with the
 * detail and a copy icon. The tip is its own button: clicking or tapping
 * it copies, and it then says "Copied to clipboard" for the linger time.
 * Once the mouse or finger leaves, the tip waits `motion.tip.stay` to be
 * clicked before fading. Keyboard: Tab to the button shows the tip, Tab
 * again reaches it, Enter copies.
 *
 * Touch events rather than pointer events for fingers: iPhones cancel a
 * pointer when their magnifier starts.
 */
function useCopyTip(copyValue: string) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const openedByHold = useRef(false);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef({ x: 0, y: 0 });

  // The same function for the tip's whole life, so it can be compared.
  const closeThis = useRef(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    setOpen(false);
  });
  const claim = () => {
    if (closeOpenTip && closeOpenTip !== closeThis.current) closeOpenTip();
    closeOpenTip = closeThis.current;
  };

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
      if (closeOpenTip === closeThis.current) closeOpenTip = undefined;
    },
    [],
  );

  const show = () => {
    clearTimeout(closeTimer.current);
    claim();
    setCopied(false);
    setOpen(true);
  };
  const openAfter = (delay: number) => {
    clearTimeout(openTimer.current);
    openTimer.current = setTimeout(show, delay);
  };
  const closeAfter = (delay: number) => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), delay);
  };
  const close = closeThis.current;

  const copy = async () => {
    if (!(await copyText(copyValue))) return;
    claim();
    setCopied(true);
    setOpen(true);
    closeAfter(motion.linger);
  };

  return {
    open,
    copied,
    copy,
    /** On the wrapper round the button and its tip. */
    area: {
      onPointerEnter: (event: PointerEvent) => {
        // Back on the button or tip in time: the tip stays.
        if (event.pointerType === "mouse" && open && !copied) {
          clearTimeout(closeTimer.current);
        }
      },
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        if (!open) clearTimeout(openTimer.current);
        else if (!copied) closeAfter(motion.tip.stay);
      },
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "Escape") close();
      },
    },
    /** On the button (the link). */
    button: {
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType === "mouse" && !open) openAfter(motion.tip.hover);
      },
      onTouchStart: (event: TouchEvent) => {
        const touch = event.touches[0];
        start.current = { x: touch.clientX, y: touch.clientY };
        openedByHold.current = false;
        clearTimeout(openTimer.current);
        openTimer.current = setTimeout(() => {
          openedByHold.current = true;
          show();
        }, motion.tip.hold);
      },
      // Moving the finger before the tip opens is a scroll, not a hold.
      onTouchMove: (event: TouchEvent) => {
        if (openedByHold.current) return;
        const touch = event.touches[0];
        const moved = Math.hypot(
          touch.clientX - start.current.x,
          touch.clientY - start.current.y,
        );
        if (moved > touchSlop) clearTimeout(openTimer.current);
      },
      onTouchEnd: (event: TouchEvent) => {
        clearTimeout(openTimer.current);
        if (!openedByHold.current) return;
        // After a hold, letting go (wherever the finger is) leaves the
        // tip open to tap, and doesn't follow the link.
        if (event.cancelable) event.preventDefault();
        closeAfter(motion.tip.stay);
      },
      // No "copy link" menu on a long press: the tip does that job.
      onContextMenu: (event: MouseEvent) => event.preventDefault(),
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
  demoTip = true,
  external,
}: {
  href: string;
  label: string;
  detail: string;
  /** What the tip copies, if not the detail (LinkedIn copies its address). */
  copyValue?: string;
  icon: ReactNode;
  demo?: ContactDemoState;
  /** In a frozen demo, whether this button's tip shows. */
  demoTip?: boolean;
  external?: boolean;
}) {
  const tip = useCopyTip(copyValue);
  const open = demo ? demo !== "pressed" && demoTip : tip.open;
  const copied = demo ? demo === "copied" : tip.copied;
  // Solid and bold: the mouse is on it (frozen demo) or it just copied.
  const active = demo ? demo === "tip-hover" || demo === "copied" : tip.copied;

  return (
    <div className="copy-tip-area relative" {...(demo ? {} : tip.area)}>
      <Button
        asChild
        className="hold-for-tip"
        demo={demo === "copied" || demo === "tip-hover" ? "hover" : demo}
        size="large"
        variant="outline"
      >
        <a
          aria-label={`${label}: ${detail}`}
          href={href}
          tabIndex={demo ? -1 : undefined}
          {...(external ? { rel: "noreferrer", target: "_blank" } : {})}
          {...(demo ? {} : tip.button)}
        >
          {icon}
        </a>
      </Button>
      <button
        aria-label={
          copied ? "Copied to clipboard" : `Copy ${label.toLowerCase()}: ${detail}`
        }
        className="tooltip copy-tip type-x-small flex items-center gap-2"
        data-active={active || undefined}
        data-open={open || undefined}
        onClick={() => void tip.copy()}
        tabIndex={demo ? -1 : undefined}
        type="button"
      >
        {copied ? (
          "Copied to clipboard"
        ) : (
          <>
            {detail}
            <Copy aria-hidden="true" />
          </>
        )}
      </button>
      {/* Screen readers hear the copy too. */}
      <span className="sr-only" role="status">
        {!demo && tip.copied && tip.open ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}

/**
 * LinkedIn, phone and email as outlined buttons, for the contact band
 * (`bg-contact-band`; Ellie, 14 Dec 2026). A click or tap follows the
 * link; resting on one (mouse) or holding it (finger) opens a copy tip
 * underneath, which copies the detail when clicked.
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
      {/* Frozen demos show one tip (the email's), so they don't overlap. */}
      <ContactButton
        copyValue={details.linkedIn.url}
        demo={demo}
        demoTip={false}
        detail={details.linkedIn.handle}
        external
        href={details.linkedIn.url}
        icon={<LinkedInIcon />}
        label="LinkedIn"
      />
      <ContactButton
        demo={demo}
        demoTip={false}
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
