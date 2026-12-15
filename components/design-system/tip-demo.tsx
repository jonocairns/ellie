"use client";

import { Menu, X } from "lucide-react";
import type { ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/button/button";
import {
  ContactButton,
  type ContactDetails,
} from "@/components/contact/contact-buttons";
import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import { BackToTopButton } from "@/components/footer/back-to-top";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PlayIcon } from "@/components/icons/play-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip } from "@/components/tip/hold-tip";
import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

const frame = "/design-system/frames/tips";

/**
 * One control with its tip frozen open. Tips float, so an invisible copy
 * of the words holds their space: neighbours can never overlap.
 */
function Example({
  align,
  tip,
  above = false,
  caption,
  children,
}: {
  /** The side of the page it's on. */
  align: "start" | "end";
  /** The longest thing the tip says here. */
  tip: string;
  above?: boolean;
  /** Only when the tip isn't simply open. */
  caption?: string;
  children: ReactNode;
}) {
  const space = (
    <span
      aria-hidden="true"
      className="type-x-small invisible whitespace-nowrap px-5 py-2 font-semibold"
    >
      {tip}
    </span>
  );
  return (
    <div
      className={cn(
        "grid",
        align === "end" ? "justify-items-end" : "justify-items-start",
      )}
    >
      {caption ? (
        <span className="type-small pb-2 text-muted-foreground">{caption}</span>
      ) : null}
      {above ? space : null}
      {children}
      {above ? null : space}
    </div>
  );
}

/** A row across the page: controls from its left side, then its right.
 *  On tablet each side stacks; on phones it's one list, each control
 *  still on its own side. */
function PageRow({ left, right }: { left: ReactNode; right: ReactNode }) {
  return (
    <div className="flex flex-col gap-6 tablet:flex-row tablet:justify-between desktop:items-end">
      <div className="flex flex-col items-start gap-6 desktop:flex-row desktop:items-end">
        {left}
      </div>
      <div className="flex flex-col items-end gap-6 desktop:flex-row">{right}</div>
    </div>
  );
}

/** A menu button with its tip, as in the site's nav bars. */
function MenuExample({
  open = false,
  align,
}: {
  open?: boolean;
  align: "start" | "end";
}) {
  const label = open ? "Close menu" : "Open menu";
  const Icon = open ? X : Menu;
  return (
    <Example align={align} tip={label}>
      <HoldTip align={align} demo="open" label={label}>
        <Button aria-label="Menu" size="large" tabIndex={-1} variant="quiet">
          <Icon aria-hidden="true" />
        </Button>
      </HoldTip>
    </Example>
  );
}

/**
 * The tip rule in the style guide (Ellie, 15 Dec 2026): the rule in
 * short, then real controls with their tips frozen open, each on the side
 * of the page it has on the site, in light and dark; then phone and
 * tablet previews as after a finger hold.
 */
export function TipDemo({ linkedIn }: { linkedIn: ContactDetails["linkedIn"] }) {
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
        <dt className="font-semibold">Lines up</dt>
        <dd>
          With the button's left edge on the left of the page, its right edge on the
          right
        </dd>
      </dl>

      <ModePair className="desktop:grid-cols-1">
        {(mode) => (
          <div
            className={`${mode} grid gap-8 rounded-large border border-border bg-background px-8 pt-8 pb-16 text-foreground`}
          >
            <PageRow
              left={
                <>
                  <MenuExample align="start" />
                  <MenuExample align="start" open />
                </>
              }
              right={
                <>
                  <Example align="end" tip="Return to home">
                    <HoldTip demo="open" label="Return to home">
                      <span aria-hidden="true" className="flex h-10 items-center">
                        <Logo className="h-4" />
                      </span>
                    </HoldTip>
                  </Example>
                  <Example
                    align="end"
                    caption="Mouse on the tip"
                    tip="Switch to light mode"
                  >
                    <ModeSwitch demoTheme={mode} tipDemo="hover" />
                  </Example>
                </>
              }
            />
            <PageRow
              left={
                <>
                  <Example
                    align="start"
                    caption="After a click on the tip"
                    tip="Copied to clipboard"
                  >
                    <ContactButton
                      detail={linkedIn.handle}
                      href={linkedIn.url}
                      icon={<LinkedInIcon />}
                      label="LinkedIn"
                      tipDemo="done"
                    />
                  </Example>
                  <Example align="start" tip="Replay">
                    <HoldTip align="start" demo="open" label="Replay">
                      <Button aria-label="Replay" tabIndex={-1} variant="action">
                        <PlayIcon />
                      </Button>
                    </HoldTip>
                  </Example>
                </>
              }
              right={
                <>
                  <MenuExample align="end" />
                  <MenuExample align="end" open />
                  <Example above align="end" tip="Jump to top">
                    <BackToTopButton tipDemo="open" />
                  </Example>
                </>
              }
            />
          </div>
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
