"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { type DemoState, TabIndicator, tabClass } from "@/components/nav/nav-tab";
import { useDismiss } from "@/components/nav/use-dismiss";
import { isCurrentPage, isInSection, type NavGroup } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

/** One link in the WORK menu. Current page: bold, with a bar beside it. */
function WorkMenuLink({
  href,
  label,
  page,
  demo,
}: {
  href: string;
  label: string;
  page: boolean;
  demo?: DemoState;
}) {
  return (
    <Link
      aria-current={page ? "page" : undefined}
      className={cn(
        "group state-layer flex items-center gap-2 whitespace-nowrap rounded-small py-3 pr-4 pl-3",
        "type-body font-medium aria-[current=page]:font-semibold",
        // Focus ring in the menu's text colour, so it shows on orange.
        "focus-visible:ring-nav-menu-foreground focus-visible:ring-offset-nav-menu",
        "data-[demo=focus]:ring-nav-menu-foreground data-[demo=focus]:ring-offset-nav-menu",
      )}
      data-demo={demo}
      href={href}
    >
      <TabIndicator tone="menu" />
      {label}
    </Link>
  );
}

/** The orange drawer itself, also used on /styleguide to show states. */
export function WorkMenuPanel({
  group,
  path,
  id,
  open = true,
  demo,
}: {
  group: NavGroup;
  path: string;
  id?: string;
  open?: boolean;
  /** Freezes one link's look, by index, for /styleguide. */
  demo?: Partial<Record<number, DemoState>>;
}) {
  return (
    <ul
      className={cn(
        "grid gap-1 rounded-b-medium bg-nav-menu p-2 text-nav-menu-foreground shadow-high",
        "data-[open]:pointer-events-auto",
      )}
      data-dropdown=""
      data-open={open ? "" : undefined}
      id={id}
      // Closed: hidden from keyboard and screen readers, not just invisible.
      inert={!open}
    >
      {group.children.map((child, index) => (
        <li key={child.href}>
          <WorkMenuLink
            demo={demo?.[index]}
            href={child.href}
            label={child.label}
            page={isCurrentPage(path, child.href)}
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * The WORK tab and its dropdown (desktop). Opens on hover, like the live
 * site, and on click, tap, Enter or Space. Closes on Escape, a click
 * outside, moving focus away, or the mouse leaving (after a short pause,
 * so it doesn't snap shut on the way down to the menu).
 */
export function WorkMenu({
  group,
  path,
  defaultOpen = false,
}: {
  group: NavGroup;
  path: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const container = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openedByHover = useRef(false);
  const panelId = useId();
  const current = isInSection(path, group.href);

  const close = useCallback(() => setOpen(false), []);
  useDismiss({ open, close, container, trigger });

  // Close after following a link to another page (not on first load,
  // so a preview can start open).
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    setOpen(false);
  }, [path]);

  useEffect(() => () => clearTimeout(closeTimer.current), []);

  return (
    <li
      className="relative flex h-full items-center"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        if (!open) openedByHover.current = true;
        setOpen(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return;
        openedByHover.current = false;
        closeTimer.current = setTimeout(close, motion.duration.fast);
      }}
      ref={container}
    >
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className={tabClass}
        data-current={current ? "" : undefined}
        onClick={() => {
          // A mouse click straight after hovering open keeps it open.
          if (openedByHover.current) {
            openedByHover.current = false;
            return;
          }
          setOpen((value) => !value);
        }}
        ref={trigger}
        type="button"
      >
        <TabIndicator />
        {group.label}
        <ChevronDown
          aria-hidden="true"
          className="size-icon-medium transition-transform duration-fast ease-out group-aria-expanded:rotate-180"
        />
      </button>

      {/* Clips the top edge so the drawer slides out from behind the bar,
          with room at the sides and bottom for its shadow. */}
      <div className="pointer-events-none absolute top-full left-0 -ml-6 overflow-clip px-6 pb-12">
        <WorkMenuPanel group={group} id={panelId} open={open} path={path} />
      </div>
    </li>
  );
}
