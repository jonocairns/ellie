"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { type ReactNode, useCallback, useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

/** Look-only states frozen for /design-system. */
export type SelectDemoState = "hover" | "focus";

/** Is the point inside the element's box? */
function inside(element: Element | null, x: number, y: number) {
  if (!element) return false;
  const box = element.getBoundingClientRect();
  return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
}

/**
 * Form dropdown (Ellie's Figma, 15 Dec 2026): a visible label, then a
 * small outlined box with the chosen option and a chevron. It opens a
 * list underneath, the tick on the chosen option lined up under the
 * chevron. Built on Radix Select, so it works with a keyboard (arrows,
 * Enter, Escape, typing a letter) and a screen reader without custom
 * code. For forms and pickers, not the nav: the nav's WORK menu is its
 * own component.
 *
 * - The box is as wide as the longest option, so it doesn't change
 *   width as the choice changes, and the list is the box's width.
 * - With a mouse, resting on the box opens the list (after the nav's
 *   `hoverDelay`), and moving away from both closes it; clicking works
 *   too. Fingers tap to open.
 * - Focus rings for the keyboard only: the highlighted option has the
 *   usual focus ring when moved to with arrow keys, and just a tint
 *   with a mouse. After a mouse or finger choice, the box has no ring
 *   until a key is pressed (browsers would otherwise show one, as
 *   Radix puts focus back on it).
 */
export function Select<Value extends string>({
  label,
  options,
  value,
  onChange,
  optionContent,
  demo,
  container,
}: {
  /** Shown before the box, e.g. "Select state". */
  label: string;
  options: readonly Value[];
  value: Value;
  onChange: (value: Value) => void;
  /** What each option shows, e.g. an icon and words. Default: its value. */
  optionContent?: Record<Value, ReactNode>;
  /** Freezes a look for /design-system. */
  demo?: SelectDemoState;
  /** Where the list opens in the page (for a demo in a fixed mode, so
   *  the list takes that mode's colours). Default: the end of the page. */
  container?: HTMLElement | null;
}) {
  const id = useId();
  const content = (option: Value) => optionContent?.[option] ?? option;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState<"pointer" | "keyboard">("pointer");
  const openedByHover = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  const cancel = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = undefined;
  }, []);
  useEffect(() => cancel, [cancel]);

  // Opened by resting the mouse: closes once the mouse is off the box
  // and the list for the hover delay.
  useEffect(() => {
    if (!open || !openedByHover.current) return;
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const over =
        inside(trigger.current, event.clientX, event.clientY) ||
        inside(list.current, event.clientX, event.clientY);
      cancel();
      if (!over) {
        timer.current = setTimeout(() => {
          timer.current = undefined;
          setOpen(false);
        }, motion.patterns.dropdown.hoverDelay);
      }
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [open, cancel]);

  const changeOpen = (next: boolean) => {
    cancel();
    if (next) openedByHover.current = false;
    setOpen(next);
  };

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 justify-self-start">
      <span className="type-body font-medium text-foreground" id={id}>
        {label}
      </span>
      <RadixSelect.Root
        onOpenChange={changeOpen}
        onValueChange={(next) => onChange(next as Value)}
        open={open}
        value={value}
      >
        <RadixSelect.Trigger
          aria-labelledby={id}
          className={cn(
            "type-body state-layer state-layer-quiet inline-flex items-center gap-3 rounded-small border border-input px-3 py-1 font-semibold text-accent-strong",
            input === "pointer" && "focus-visible:ring-0 focus-visible:ring-offset-0",
          )}
          data-demo={demo}
          onKeyDown={() => setInput("keyboard")}
          onPointerDown={() => setInput("pointer")}
          // Moving, not just entering: scrolling the page can bring the box
          // under a still mouse, and that shouldn't open it.
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse" || open || demo || timer.current) return;
            setInput("pointer");
            timer.current = setTimeout(() => {
              timer.current = undefined;
              openedByHover.current = true;
              setOpen(true);
            }, motion.patterns.dropdown.hoverDelay);
          }}
          onPointerLeave={() => {
            if (!open) cancel();
          }}
          ref={trigger}
          tabIndex={demo ? -1 : undefined}
        >
          {/* Every option stacked in one spot, only the chosen one
              visible, so the box is as wide as the longest. */}
          <span className="grid text-left">
            <span className="col-start-1 row-start-1">
              <RadixSelect.Value>{content(value)}</RadixSelect.Value>
            </span>
            {options.map((option) => (
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1"
                key={option}
              >
                {content(option)}
              </span>
            ))}
          </span>
          <RadixSelect.Icon>
            <ChevronDown
              aria-hidden="true"
              className="size-icon-small text-foreground"
            />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal container={container}>
          <RadixSelect.Content
            className="select-content z-50 rounded-small border border-border bg-popover p-1 text-popover-foreground shadow-medium"
            onCloseAutoFocus={(event) => {
              // Closing after a hover: leave focus where it was.
              if (openedByHover.current) event.preventDefault();
            }}
            onKeyDown={() => setInput("keyboard")}
            onPointerDownOutside={(event) => {
              // A click on the box while hover-opened keeps it open.
              const { clientX, clientY } = event.detail.originalEvent;
              if (inside(trigger.current, clientX, clientY)) event.preventDefault();
            }}
            onPointerMove={() => setInput("pointer")}
            position="popper"
            ref={list}
            sideOffset={4}
          >
            <RadixSelect.Viewport>
              {options.map((option) => (
                <RadixSelect.Item
                  className={cn(
                    "type-body flex cursor-pointer select-none items-center justify-between gap-3 rounded-small px-2 py-1 outline-none",
                    "data-[highlighted]:bg-muted data-[state=checked]:font-semibold",
                    input === "keyboard"
                      ? "data-[highlighted]:ring-2 data-[highlighted]:ring-ring data-[highlighted]:ring-offset-2 data-[highlighted]:ring-offset-popover"
                      : "focus-visible:ring-0 focus-visible:ring-offset-0",
                  )}
                  key={option}
                  value={option}
                >
                  <RadixSelect.ItemText>{content(option)}</RadixSelect.ItemText>
                  {/* Same width as the chevron, so the tick sits under it. */}
                  <span className="inline-flex size-icon-small shrink-0 items-center justify-center">
                    <RadixSelect.ItemIndicator className="inline-flex">
                      <Check aria-hidden="true" className="size-icon-x-small" />
                    </RadixSelect.ItemIndicator>
                  </span>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  );
}
