"use client";

import { Copy, Menu } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/button/button";
import type { ContactDetails } from "@/components/contact/contact-buttons";
import { LayoutPreview } from "@/components/design-system/layout-preview";
import { FactList } from "@/components/design-system/section";
import { StatePointer } from "@/components/design-system/state-pointer";
import { StateTable, type StateTableRow } from "@/components/design-system/state-table";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip, type HoldTipDemo } from "@/components/tip/hold-tip";
import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

type Via = "mouse" | "touch";

const frame = "/design-system/frames/tips";

type State = {
  name: string;
  /** How the control itself looks. */
  control?: "hover" | "focus";
  /** How its tip looks; none at rest. */
  tip?: HoldTipDemo;
  /** The cursor or finger, and what it's on. */
  pointer?: { kind: "hover" | "click" | "finger"; on: "control" | "tip" };
};

const mouseStates: State[] = [
  { name: "Rest" },
  {
    name: "Hover",
    control: "hover",
    tip: "open",
    pointer: { kind: "hover", on: "control" },
  },
  { name: "Focus", control: "focus", tip: "open" },
  { name: "Tip hover", tip: "hover", pointer: { kind: "hover", on: "tip" } },
  // Only tips with a job of their own have this one.
  { name: "Copied", tip: "done", pointer: { kind: "click", on: "tip" } },
];

/** Tablets and phones: nothing hovers. */
const fingerStates: State[] = [
  { name: "Rest" },
  { name: "Tap and hold", tip: "open", pointer: { kind: "finger", on: "control" } },
  { name: "Copied", tip: "done", pointer: { kind: "finger", on: "tip" } },
];

const statesFor = { mouse: mouseStates, touch: fingerStates };

/**
 * One control with its tip. Tips float, so an invisible copy of the words
 * holds their space: every picture in a row is the same size.
 */
function Picture({
  state,
  via,
  tip,
  align,
  above = false,
  children,
}: {
  state: State;
  via: Via;
  /** The longest thing the tip says here. */
  tip: ReactNode;
  /** The side of the page it's on. */
  align: "start" | "end";
  above?: boolean;
  children: ReactNode;
}) {
  const pointer = state.pointer ? (
    <StatePointer
      // The end of a tip is always clear.
      align={state.pointer.on === "tip" ? "start" : align}
      beside={state.control === "hover"}
      kind={state.pointer.kind}
    />
  ) : null;
  // A tip sits further away after a hold, clear of the finger.
  const gap = via === "touch" ? "h-4" : "h-1";
  const space = (
    <span className={cn("flex", above ? "flex-col-reverse" : "flex-col")}>
      <span className={gap} />
      <span className="relative">
        <span
          aria-hidden="true"
          className="type-x-small invisible flex items-center gap-2 whitespace-nowrap px-2 py-1 font-semibold"
        >
          {tip}
        </span>
        {state.pointer?.on === "tip" ? pointer : null}
      </span>
    </span>
  );
  return (
    <div
      className={cn(
        "grid",
        align === "end" ? "justify-items-end" : "justify-items-start",
      )}
    >
      {above ? space : null}
      <span className="relative inline-flex">
        {children}
        {state.pointer?.on === "control" ? pointer : null}
      </span>
      {above ? null : space}
    </div>
  );
}

/** A control in every state, with the same tip throughout. */
function row(
  via: Via,
  {
    name,
    label,
    align = "start",
    above,
    onBand,
    icon,
    doneLabel,
    control,
  }: {
    name: string;
    label: string;
    align?: "start" | "end";
    above?: boolean;
    onBand?: boolean;
    icon?: ReactNode;
    doneLabel?: string;
    control: (demo: State["control"]) => ReactElement;
  },
): StateTableRow {
  return {
    name,
    onBand,
    cells: statesFor[via].map((state) =>
      state.tip === "done" && !doneLabel ? null : (
        <Picture
          above={above}
          align={align}
          key={state.name}
          state={state}
          tip={
            <>
              {icon ? <span className="size-icon-small" /> : null}
              {doneLabel ?? label}
            </>
          }
          via={via}
        >
          <HoldTip
            align={align}
            demo={state.tip}
            disabled={!state.tip}
            doneLabel={doneLabel}
            icon={icon}
            iconFirst={doneLabel !== undefined}
            label={label}
            side={above ? "top" : "bottom"}
            via={via}
          >
            {control(state.control)}
          </HoldTip>
        </Picture>
      ),
    ),
  };
}

/** Every kind of control with its tip, for a mouse or a finger. */
function TipStates({ via, handle }: { via: Via; handle: string }) {
  const rows: StateTableRow[] = [
    row(via, {
      name: "Quiet menu",
      label: "Open menu",
      control: (demo) => (
        <Button aria-label="Menu" demo={demo} size="large" variant="quiet">
          <Menu aria-hidden="true" />
        </Button>
      ),
    }),
    row(via, {
      name: "Logo",
      label: "Return to home",
      align: "end",
      control: (demo) => (
        <span className="flex h-10 items-center rounded-small" data-demo={demo}>
          <Logo className="h-4" />
        </span>
      ),
    }),
    {
      name: "Light/dark switch",
      cells: statesFor[via].map((state) =>
        state.tip === "done" ? null : (
          <Picture
            align="end"
            key={state.name}
            state={state}
            via={via}
            tip={
              <>
                Switch to light mode
                <span className="size-icon-small" />
              </>
            }
          >
            <ModeSwitch
              demo={state.control}
              frozen={!state.tip}
              tipDemo={state.tip}
              tipVia={via}
            />
          </Picture>
        ),
      ),
    },
    row(via, {
      name: "Contact",
      label: handle,
      icon: <Copy aria-hidden="true" />,
      doneLabel: "Copied to clipboard",
      onBand: true,
      control: (demo) => (
        <Button aria-label="LinkedIn" demo={demo} size="large" variant="outline">
          <LinkedInIcon />
        </Button>
      ),
    }),
    row(via, {
      name: "Floating icon",
      label: "Jump to top",
      align: "end",
      above: true,
      control: (demo) => (
        <Button
          aria-label="Jump to top"
          demo={demo}
          floating
          size="large"
          variant="action"
        >
          <ChevronUpIcon />
        </Button>
      ),
    }),
  ];

  return (
    <StateTable
      heights={false}
      // A fresh table, back at the start, when the states change.
      key={via}
      label="Tip states"
      pointers={false}
      rows={rows}
      states={statesFor[via].map(({ name }) => name)}
    />
  );
}

/**
 * The tip rule in the style guide (Ellie, 15 and 16 Dec 2026): the rule in
 * short, then one example: every kind of control with its tip in the states
 * table, and the tips on a real page. The layout dropdown sets both: mouse
 * states on desktop, finger states on tablet and phone.
 */
export function TipDemo({ linkedIn }: { linkedIn: ContactDetails["linkedIn"] }) {
  const seconds = (ms: number) => `${ms / 1000}s`;
  return (
    <div className="grid grid-cols-1 gap-6">
      <FactList
        facts={[
          [
            "Which buttons",
            "Ones whose look doesn't say what they do: icons, and the logo. Not buttons with words, or menus that already open on hover.",
          ],
          [
            "Opens",
            `Mouse resting ${seconds(motion.tip.hover)}, finger holding ${seconds(motion.tip.hold)}, or the Tab key`,
          ],
          [
            "Acts",
            "Click or tap the tip; the button itself always works straight away",
          ],
          [
            "Stays",
            `${seconds(motion.tip.stay)} after you move away; one at a time, always fully on screen`,
          ],
          [
            "Lines up",
            "With the button's left edge on the left of the page, its right edge on the right",
          ],
        ]}
      />

      <LayoutPreview
        heights={{ desktop: 480, tablet: 480, phone: 480 }}
        label="Tips"
        src={{ desktop: `${frame}?via=mouse`, tablet: frame, phone: frame }}
        states={(layout) => (
          <TipStates
            handle={linkedIn.handle}
            via={layout === "desktop" ? "mouse" : "touch"}
          />
        )}
      />
    </div>
  );
}
