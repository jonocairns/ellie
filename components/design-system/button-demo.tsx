"use client";

import { Menu } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
import { ModePair } from "@/components/design-system/mode-pair";
import { SiteModeLabel } from "@/components/design-system/site-mode-label";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PlayIcon } from "@/components/icons/play-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip } from "@/components/tip/hold-tip";
import { cn } from "@/lib/utils";

const states = [
  { name: "Rest", props: {} },
  { name: "Hover", props: { demo: "hover" } },
  { name: "Pressed", props: { demo: "pressed" } },
  { name: "Focus", props: { demo: "focus" } },
  { name: "Disabled", props: { disabled: true } },
] as const satisfies { name: string; props: Partial<ButtonProps> }[];

/** The pictures in the table are smaller than the real buttons, so they
 *  don't look clickable and every state fits side by side. */
const pictureScale = 0.75;

type Example = {
  name: string;
  props: Partial<ButtonProps>;
  children: ReactNode;
  /** What its tip says, when live (the tip rule: icon-only buttons). */
  tip?: string;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
};

/** One per button type, as used on the site. */
const examples: Example[] = [
  { name: "Primary", props: { variant: "primary" }, children: "View CV" },
  { name: "Secondary", props: { variant: "secondary" }, children: "View CV" },
  {
    name: "Icon",
    props: { variant: "action", size: "small", "aria-label": "Play" },
    children: <PlayIcon />,
    tip: "Play",
  },
  {
    name: "Icon, floating",
    props: {
      variant: "action",
      size: "large",
      floating: true,
      "aria-label": "Jump to top",
    },
    children: <ChevronUpIcon />,
    tip: "Jump to top",
  },
  {
    name: "Contact",
    props: { variant: "outline", size: "large", "aria-label": "LinkedIn" },
    children: <LinkedInIcon />,
    onBand: true,
  },
  {
    name: "Quiet, icon after",
    props: { variant: "quiet", size: "small" },
    children: (
      <>
        View case study
        <ChevronUpIcon className="rotate-90" />
      </>
    ),
  },
  {
    name: "Quiet, icon first",
    props: { variant: "quiet", size: "small" },
    children: (
      <>
        <ChevronUpIcon className="-rotate-90" />
        Back to portfolio
      </>
    ),
  },
  {
    name: "Quiet, menu",
    props: { variant: "quiet", size: "large", "aria-label": "Menu" },
    children: <Menu aria-hidden="true" />,
    tip: "Open menu",
  },
];

/** A button as a picture: smaller, and it can't be hovered or reached. */
function Picture({ children }: { children: ReactNode }) {
  return (
    <div
      className="pointer-events-none flex select-none justify-center"
      inert
      style={{ zoom: pictureScale }}
    >
      {children}
    </div>
  );
}

/**
 * One row: the type's name and real height, then its picture in each
 * state. The height is read from the button itself, so it's always true
 * for the screen size you're on.
 */
function Row({
  name,
  onBand,
  render,
}: {
  name: string;
  onBand?: boolean;
  /** Draws one state, or null if this type never has it. */
  render: (state: (typeof states)[number]) => ReactNode;
}) {
  const row = useRef<HTMLTableRowElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const measure = () => {
      const button = row.current?.querySelector("td button");
      // The computed height is the real one, before the picture's scale.
      if (button)
        setHeight(Math.round(Number.parseFloat(getComputedStyle(button).height)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <tr ref={row}>
      <th
        className="sticky left-0 z-10 bg-background py-3 pr-4 pl-6 text-left font-regular tablet:pl-8"
        scope="row"
      >
        <span className="type-small block whitespace-nowrap font-semibold">{name}</span>
        <span className="type-small block text-muted-foreground">
          {height ? `${height}px high` : " "}
        </span>
      </th>
      {states.map((state) => {
        const picture = render(state);
        return (
          <td
            className={cn(
              "px-3 py-3 text-center",
              onBand &&
                "bg-contact-band first-of-type:rounded-l-medium last:rounded-r-medium",
            )}
            key={state.name}
          >
            {picture ? (
              <Picture>{picture}</Picture>
            ) : (
              <span className="type-small text-muted-foreground">
                <span aria-hidden="true">–</span>
                <span className="sr-only">Never disabled</span>
              </span>
            )}
          </td>
        );
      })}
    </tr>
  );
}

/**
 * Every button in every state at a glance (Ellie, 15 Dec 2026): types
 * down, states across, in one table that follows the site's mode. The
 * buttons in it are pictures; the live ones underneath are real size,
 * in light and dark. On phones the table scrolls sideways and the names
 * stay put.
 */
export function ButtonDemo() {
  return (
    // One column that can't grow, so the table scrolls inside its tile.
    <div className="grid min-w-0 grid-cols-1 gap-6">
      <div className="min-w-0 rounded-large border border-border bg-background text-foreground">
        {/* biome-ignore lint/a11y/useSemanticElements: a scrolling area, named and focusable so the keyboard can scroll it. */}
        <div
          aria-label="Button states"
          // `relative` keeps the hidden screen reader text inside too.
          className="relative overflow-x-auto rounded-large py-6 pr-6 tablet:py-8 tablet:pr-8"
          role="region"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard scroll it sideways.
          tabIndex={0}
        >
          <table className="w-full border-separate border-spacing-0">
            <caption className="sr-only">Each kind of button in each state</caption>
            <thead>
              <tr>
                <td className="sticky left-0 z-10 bg-background" />
                {states.map(({ name }) => (
                  <th
                    className="type-small px-3 pb-3 text-center text-muted-foreground"
                    key={name}
                    scope="col"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {examples.map(({ name, props, children, onBand }) => (
                <Row
                  key={name}
                  name={name}
                  onBand={onBand}
                  render={(state) => (
                    <Button {...props} {...state.props}>
                      {children}
                    </Button>
                  )}
                />
              ))}
              <Row
                name="Light/dark switch"
                render={(state) =>
                  "disabled" in state.props ? null : (
                    <ModeSwitch frozen {...state.props} />
                  )
                }
              />
            </tbody>
          </table>
        </div>
        <div className="flex justify-end px-6 pb-2">
          <SiteModeLabel />
        </div>
      </div>

      {/* Live and real size: hover, click and tab to try them. */}
      <ModePair>
        {(mode) => (
          <ul
            aria-label={`Live buttons in ${mode} mode`}
            className={`${mode} flex flex-wrap items-center gap-6 rounded-large border border-border bg-background px-8 pt-8 pb-16 text-foreground`}
          >
            {examples
              .filter(({ onBand }) => !onBand)
              .map(({ name, props, children, tip }) => (
                <li key={name}>
                  {tip ? (
                    <HoldTip align="start" label={tip}>
                      <Button {...props}>{children}</Button>
                    </HoldTip>
                  ) : (
                    <Button {...props}>{children}</Button>
                  )}
                </li>
              ))}
          </ul>
        )}
      </ModePair>
    </div>
  );
}
