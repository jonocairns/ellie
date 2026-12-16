"use client";

import { Copy, Menu } from "lucide-react";
import type { ReactElement, ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { Button, type ButtonProps } from "@/components/button/button";
import { type Layout, LayoutPanel } from "@/components/design-system/layout-preview";
import { StatePointer } from "@/components/design-system/state-pointer";
import { StateTable } from "@/components/design-system/state-table";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PlayIcon } from "@/components/icons/play-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { Tooltip, type TooltipDemo } from "@/components/tooltip/tooltip";
import { cn } from "@/lib/utils";

type State = {
  name: string;
  /** How the button itself looks. */
  button?: ButtonProps["demo"] | "disabled";
  /** How its tooltip looks, if it has one. */
  tooltip?: TooltipDemo;
  /** The cursor or finger, and what it's on. */
  pointer?: { kind: "hand" | "hold" | "tap"; on: "button" | "tooltip" };
};

/** Desktop, a mouse or the keyboard: buttons with words. */
const mouseStates: State[] = [
  { name: "Rest" },
  { name: "Hover", button: "hover", pointer: { kind: "hand", on: "button" } },
  { name: "Pressed", button: "pressed", pointer: { kind: "hand", on: "button" } },
  { name: "Focus", button: "focus" },
  { name: "Disabled", button: "disabled" },
];

/** The same for icon buttons, in the order they happen (Ellie, 16 Dec 2026). */
const mouseIconStates: State[] = [
  { name: "Rest" },
  {
    name: "Hovered",
    button: "hover",
    tooltip: "open",
    pointer: { kind: "hand", on: "button" },
  },
  {
    name: "Tooltip hovered",
    tooltip: "hover",
    pointer: { kind: "hand", on: "tooltip" },
  },
  {
    name: "Tooltip pressed",
    tooltip: "pressed",
    pointer: { kind: "hand", on: "tooltip" },
  },
  { name: "Feedback text", tooltip: "done" },
  {
    name: "Button pressed",
    button: "pressed",
    pointer: { kind: "hand", on: "button" },
  },
  { name: "Button focused", button: "focus", tooltip: "open" },
  { name: "Disabled", button: "disabled" },
];

/** Tablet and phone: a finger, so nothing hovers. */
const fingerStates: State[] = [
  { name: "Rest" },
  { name: "Tapped", button: "pressed", pointer: { kind: "tap", on: "button" } },
  { name: "Disabled", button: "disabled" },
];

const fingerIconStates: State[] = [
  { name: "Rest" },
  { name: "Tapped", button: "pressed", pointer: { kind: "tap", on: "button" } },
  {
    name: "Tapped & held",
    button: "pressed",
    tooltip: "open",
    pointer: { kind: "hold", on: "button" },
  },
  {
    name: "Tooltip tapped",
    tooltip: "pressed",
    pointer: { kind: "tap", on: "tooltip" },
  },
  { name: "Feedback text", tooltip: "done" },
  { name: "Disabled", button: "disabled" },
];

/** In the feedback column, for a tooltip with no message of its own. */
const noFeedback = "No feedback text";

type Example = {
  name: string;
  /** The button in a state, as on that layout: some are bigger for fingers. */
  button: (state: State["button"], layout: Layout) => ReactElement;
  /** What its tooltip says (icon-only buttons and the logo). */
  tooltip?: {
    label: string;
    icon?: ReactNode;
    /** Shown after the tooltip's own job, e.g. copying. */
    message?: string;
    /** The side of the page it's on. */
    align?: "start" | "end";
    above?: boolean;
  };
  /** Never disabled. */
  alwaysOn?: boolean;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
};

const button = (props: Partial<ButtonProps>) => (state: State["button"]) => (
  <Button
    {...props}
    demo={state === "disabled" ? undefined : state}
    disabled={state === "disabled"}
  />
);

/** Bigger for fingers; the site goes by the window, this by the layout shown. */
const sized = (big: boolean) =>
  big
    ? "size-action-xlarge [&_svg]:size-icon-large desktop:size-action-xlarge desktop:[&_svg]:size-icon-large"
    : "size-action-large [&_svg]:size-icon-medium desktop:size-action-large desktop:[&_svg]:size-icon-medium";

/** Buttons that say what they do in words, as used on the site. */
const labelled: Example[] = [
  { name: "Primary", button: button({ variant: "primary", children: "Button text" }) },
  {
    name: "Secondary",
    button: button({ variant: "secondary", children: "Button text" }),
  },
  {
    name: "Quiet, icon after",
    button: button({
      variant: "quiet",
      children: (
        <>
          Button text
          <ChevronUpIcon className="rotate-90" />
        </>
      ),
    }),
  },
  {
    name: "Quiet, icon first",
    button: button({
      variant: "quiet",
      children: (
        <>
          <ChevronUpIcon className="-rotate-90" />
          Button text
        </>
      ),
    }),
  },
];

/** Buttons with a symbol instead of words, so each has a tooltip. */
const icons = (handle: string): Example[] => [
  {
    name: "Quiet menu",
    tooltip: { label: "Open menu" },
    button: button({
      variant: "quiet",
      size: "large",
      "aria-label": "Menu",
      children: <Menu aria-hidden="true" />,
    }),
  },
  {
    name: "Icon",
    tooltip: { label: "Play" },
    button: button({
      variant: "action",
      "aria-label": "Play",
      children: <PlayIcon />,
    }),
  },
  {
    name: "Floating icon",
    tooltip: { label: "Jump to top", align: "end", above: true },
    button: (state, layout) =>
      button({
        variant: "action",
        size: "large",
        floating: true,
        className: sized(layout === "phone"),
        "aria-label": "Jump to top",
        children: <ChevronUpIcon />,
      })(state),
  },
  {
    name: "Contact",
    onBand: true,
    tooltip: {
      label: handle,
      icon: <Copy aria-hidden="true" />,
      message: "Copied to clipboard",
    },
    button: (state, layout) =>
      button({
        variant: "outline",
        size: "large",
        className: sized(layout !== "desktop"),
        "aria-label": "LinkedIn",
        children: <LinkedInIcon />,
      })(state),
  },
  {
    name: "Logo",
    alwaysOn: true,
    tooltip: { label: "Return to home", align: "end" },
    button: (state, layout) => (
      <span className="press-shrink flex items-center rounded-small" data-demo={state}>
        <Logo className={layout === "desktop" ? "h-6" : "h-4"} />
      </span>
    ),
  },
];

/**
 * A button with its tooltip. Tooltips float, so an invisible copy of the
 * words holds their space: every picture in a row is the same size.
 */
function Picture({
  state,
  touch,
  words,
  align = "start",
  above = false,
  children,
}: {
  state: State;
  touch: boolean;
  /** The longest thing the tooltip says here; none without a tooltip. */
  words?: ReactNode;
  align?: "start" | "end";
  above?: boolean;
  children: ReactNode;
}) {
  const pointer = state.pointer ? <StatePointer kind={state.pointer.kind} /> : null;
  const space = words ? (
    <span className={cn("flex", above ? "flex-col-reverse" : "flex-col")}>
      {/* A tooltip sits further away after a hold, clear of the finger. */}
      <span className={touch ? "h-4" : "h-1"} />
      <span className="relative">
        <span
          aria-hidden="true"
          className="type-x-small invisible flex items-center gap-2 whitespace-nowrap px-2 py-1 font-semibold"
        >
          {words}
        </span>
        {state.pointer?.on === "tooltip" ? pointer : null}
      </span>
    </span>
  ) : null;
  return (
    <div
      className={cn(
        "grid",
        align === "end" ? "justify-items-end" : "justify-items-start",
      )}
    >
      {above ? space : null}
      <span className="relative inline-flex" data-real-height>
        {children}
        {state.pointer?.on === "button" ? pointer : null}
      </span>
      {above ? null : space}
    </div>
  );
}

/** These buttons in every state that layout has. */
function ButtonStates({
  label,
  layout,
  isScreen,
  examples,
}: {
  label: string;
  layout: Layout;
  isScreen: boolean;
  examples: Example[];
}) {
  const touch = layout !== "desktop";
  const via = touch ? "touch" : "mouse";
  const hasTooltips = examples.some(({ tooltip }) => tooltip);
  const states = hasTooltips
    ? touch
      ? fingerIconStates
      : mouseIconStates
    : touch
      ? fingerStates
      : mouseStates;

  const rows = examples.map(({ name, button: draw, tooltip, alwaysOn, onBand }) => ({
    name,
    onBand,
    cells: states.map((state) => {
      if (state.tooltip === "done" && !tooltip?.message) return noFeedback;
      if (state.button === "disabled" && alwaysOn) return null;
      const control = draw(state.button, layout);
      return (
        <Picture
          above={tooltip?.above}
          align={tooltip?.align}
          key={state.name}
          state={state}
          touch={touch}
          words={
            tooltip ? (
              <>
                {tooltip.icon ? <span className="size-icon-small" /> : null}
                {tooltip.message ?? tooltip.label}
              </>
            ) : undefined
          }
        >
          {tooltip && state.tooltip ? (
            <Tooltip
              align={tooltip.align ?? "start"}
              demo={state.tooltip}
              doneLabel={tooltip.message}
              icon={tooltip.icon}
              iconFirst={tooltip.message !== undefined}
              label={tooltip.label}
              side={tooltip.above ? "top" : "bottom"}
              via={via}
            >
              {control}
            </Tooltip>
          ) : (
            control
          )}
        </Picture>
      );
    }),
  }));

  // The switch brings its own tooltip, which follows the mode.
  if (hasTooltips)
    rows.push({
      name: "Light/dark switch",
      onBand: undefined,
      cells: states.map((state) =>
        state.button === "disabled" ? null : state.tooltip === "done" ? (
          noFeedback
        ) : (
          <Picture
            align="end"
            key={state.name}
            state={state}
            touch={touch}
            words={
              <>
                Switch to light mode
                <span className="size-icon-small" />
              </>
            }
          >
            <ModeSwitch
              demo={state.button}
              frozen={!state.tooltip}
              tooltipDemo={state.tooltip}
              tooltipVia={via}
            />
          </Picture>
        ),
      ),
    });

  return (
    <StateTable
      // Measured on the page, so only true for the screen you're on.
      heights={isScreen}
      // A fresh table, back at the start, when the states change.
      key={layout}
      label={`${label}, states`}
      pointers={false}
      rows={rows}
      states={states.map(({ name }) => name)}
    />
  );
}

function ButtonPanel({ label, examples }: { label: string; examples: Example[] }) {
  return (
    <LayoutPanel label={label}>
      {(layout, isScreen) => (
        <ButtonStates
          examples={examples}
          isScreen={isScreen}
          label={label}
          layout={layout ?? "desktop"}
        />
      )}
    </LayoutPanel>
  );
}

/**
 * Every button in every state at a glance (Ellie, 15 and 16 Dec 2026):
 * types down, states across, in two tables, so neither has columns that
 * only suit the other. The layout dropdown sets the states: a mouse on
 * desktop, a finger on tablet and phone. They're all pictures. On smaller
 * screens a table moves along one state at a time (see `StateTable`).
 */
export function LabelledButtonDemo() {
  return <ButtonPanel examples={labelled} label="Labelled buttons" />;
}

/** The same for icon buttons, tooltips included. */
export function IconButtonDemo({ handle }: { handle: string }) {
  return <ButtonPanel examples={icons(handle)} label="Icon buttons" />;
}
