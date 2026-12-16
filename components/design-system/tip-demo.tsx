import { Copy, Menu } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/button/button";
import type { ContactDetails } from "@/components/contact/contact-buttons";
import { ExamplePanel } from "@/components/design-system/example-panel";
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

type State = {
  name: string;
  /** How the control itself looks. */
  control?: "hover" | "focus";
  /** How its tip looks; none at rest. */
  tip?: HoldTipDemo;
  via?: "touch";
  /** What the cursor or finger is on. */
  pointer?: "control" | "tip";
};

const states: State[] = [
  { name: "Rest" },
  { name: "Hover", control: "hover", tip: "open", pointer: "control" },
  { name: "Focus", control: "focus", tip: "open" },
  { name: "Tap and hold", tip: "open", via: "touch", pointer: "control" },
  { name: "Tip hover", tip: "hover", pointer: "tip" },
  // Only tips with a job of their own have this one.
  { name: "Copied", tip: "done", pointer: "tip" },
];

/**
 * One control with its tip. Tips float, so an invisible copy of the words
 * holds their space: every picture in a row is the same size.
 */
function Picture({
  state,
  tip,
  align,
  above = false,
  children,
}: {
  state: State;
  /** The longest thing the tip says here. */
  tip: ReactNode;
  /** The side of the page it's on. */
  align: "start" | "end";
  above?: boolean;
  children: ReactNode;
}) {
  const pointer = (
    <StatePointer
      beside={state.control === "hover"}
      kind={state.via === "touch" ? "hold" : state.tip === "done" ? "click" : "hover"}
    />
  );
  // A tip sits further away after a hold, so there's room for that too.
  const gap = state.via === "touch" ? "h-4" : "h-1";
  const rest = state.via === "touch" ? "h-0" : "h-3";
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
        {state.pointer === "tip" ? pointer : null}
      </span>
      <span className={rest} />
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
        {state.pointer === "control" ? pointer : null}
      </span>
      {above ? null : space}
    </div>
  );
}

/** A control in every state, with the same tip throughout. */
function row({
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
}): StateTableRow {
  return {
    name,
    onBand,
    cells: states.map((state) =>
      state.tip === "done" && !doneLabel ? null : (
        <Picture
          above={above}
          align={align}
          key={state.name}
          state={state}
          tip={doneLabel ?? label}
        >
          <HoldTip
            align={align}
            demo={state.tip}
            disabled={!state.tip}
            doneLabel={doneLabel}
            icon={icon}
            label={label}
            side={above ? "top" : "bottom"}
            via={state.via}
          >
            {control(state.control)}
          </HoldTip>
        </Picture>
      ),
    ),
  };
}

/**
 * The tip rule in the style guide (Ellie, 15 and 16 Dec 2026): the rule in
 * short, every kind of control with its tip in the states table, then the
 * tips on a real page at each screen width.
 */
export function TipDemo({ linkedIn }: { linkedIn: ContactDetails["linkedIn"] }) {
  const seconds = (ms: number) => `${ms / 1000}s`;
  const rows: StateTableRow[] = [
    row({
      name: "Quiet menu",
      label: "Open menu",
      control: (demo) => (
        <Button aria-label="Menu" demo={demo} size="large" variant="quiet">
          <Menu aria-hidden="true" />
        </Button>
      ),
    }),
    row({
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
      cells: states.map((state) =>
        state.tip === "done" ? null : (
          <Picture
            align="end"
            key={state.name}
            state={state}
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
              tipVia={state.via}
            />
          </Picture>
        ),
      ),
    },
    row({
      name: "Contact",
      label: linkedIn.handle,
      icon: <Copy aria-hidden="true" />,
      doneLabel: "Copied to clipboard",
      onBand: true,
      control: (demo) => (
        <Button aria-label="LinkedIn" demo={demo} size="large" variant="outline">
          <LinkedInIcon />
        </Button>
      ),
    }),
    row({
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

      <ExamplePanel label="Tips" wide>
        <StateTable
          pointers={false}
          heights={false}
          label="Tip states"
          rows={rows}
          states={states.map(({ name }) => name)}
        />
      </ExamplePanel>

      <LayoutPreview
        heights={{ desktop: 480, tablet: 480, phone: 480 }}
        label="Tips"
        src="/design-system/frames/tips"
      />
    </div>
  );
}
