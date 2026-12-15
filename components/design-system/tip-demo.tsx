"use client";

import { Menu } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/button/button";
import { ContactButton } from "@/components/contact/contact-buttons";
import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import { BackToTopButton } from "@/components/footer/back-to-top";
import { EmailIcon } from "@/components/icons/email-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip } from "@/components/tip/hold-tip";
import { motion } from "@/tokens/tokens";

const frame = "/design-system/frames/tips";

/** One example: the control with its tip frozen open, and what it shows. */
function Example({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <li className="grid content-start justify-items-center gap-3 pb-10">
      <span className="type-small text-muted-foreground">{caption}</span>
      {children}
    </li>
  );
}

/**
 * The tip rule in the style guide (Ellie, 15 Dec 2026): the rule in
 * short, then real controls with their tips frozen open, light and dark,
 * and phone and tablet previews as after a finger hold.
 */
export function TipDemo({ email }: { email: string }) {
  const seconds = (ms: number) => `${ms / 1000}s`;
  return (
    <div className="grid gap-6">
      <dl className="type-body grid max-w-content gap-2 tablet:grid-cols-2">
        <dt className="font-semibold">Which buttons</dt>
        <dd>
          Ones whose look doesn't say what they do: icons, and the logo. Not buttons
          with words, or menus that already open on hover.
        </dd>
        <dt className="font-semibold">Opens</dt>
        <dd>
          Mouse resting {seconds(motion.tip.hover)}, finger holding{" "}
          {seconds(motion.tip.hold)}, or the Tab key
        </dd>
        <dt className="font-semibold">Acts</dt>
        <dd>Click or tap the tip; the button itself always works straight away</dd>
        <dt className="font-semibold">Stays</dt>
        <dd>
          {seconds(motion.tip.stay)} after you move away; one at a time, always fully on
          screen
        </dd>
      </dl>

      <ModePair>
        {(mode) => (
          <ul
            className={`${mode} grid grid-cols-2 gap-x-6 gap-y-4 rounded-large border border-border bg-background px-8 pt-8 pb-12 text-foreground`}
          >
            <Example caption="At rest">
              <HoldTip align="start" demo="open" label="Open menu">
                <Button aria-label="Menu" size="large" tabIndex={-1} variant="quiet">
                  <Menu aria-hidden="true" className="size-icon-medium" />
                </Button>
              </HoldTip>
            </Example>
            <Example caption="Mouse on the tip">
              <ModeSwitch demoTheme={mode} tipDemo="hover" />
            </Example>
            <Example caption="At rest">
              <HoldTip demo="open" label="Return to home">
                <span aria-hidden="true" className="flex h-10 items-center">
                  <Logo className="h-4" />
                </span>
              </HoldTip>
            </Example>
            <Example caption="Near the bottom">
              <div className="pt-10">
                <BackToTopButton tipDemo="open" />
              </div>
            </Example>
            <Example caption="After its action">
              <div className="rounded-medium bg-contact-band p-2">
                <ContactButton
                  detail={email}
                  href={`mailto:${email}`}
                  icon={<EmailIcon />}
                  label="Email"
                  tipDemo="done"
                />
              </div>
            </Example>
          </ul>
        )}
      </ModePair>

      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview device="tablet" height={480} src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview device="phone" height={480} src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
