"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import {
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { type DemoState, TabIndicator, tabClass } from "@/components/nav/nav-tab";
import { useDismiss } from "@/components/nav/use-dismiss";
import { useSelectThenNavigate } from "@/components/nav/use-select-then-navigate";
import { isCurrentPage, isInSection, type NavGroup } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

/** One link in the WORK menu. Hover and current page: the vertical line. */
function WorkMenuLink({
  href,
  label,
  page,
  selecting,
  onSelect,
  demo,
}: {
  href: string;
  label: string;
  page: boolean;
  selecting?: boolean;
  onSelect?: (href: string, event: MouseEvent) => void;
  demo?: DemoState;
}) {
  return (
    <Link
      aria-current={page ? "page" : undefined}
      className={cn(
        "group flex items-center gap-2 whitespace-nowrap rounded-small py-3 pr-4 pl-3",
        "type-body font-medium text-muted-foreground transition-colors duration-fast ease-in-out",
        "hover:text-foreground data-[demo=hover]:text-foreground data-[selecting]:text-foreground",
        "aria-[current=page]:font-semibold aria-[current=page]:text-foreground",
      )}
      data-demo={demo}
      data-selecting={selecting ? "" : undefined}
      href={href}
      onClick={onSelect ? (event) => onSelect(href, event) : undefined}
    >
      <TabIndicator size="item" />
      {label}
    </Link>
  );
}

/** The drawer itself, also used on /design-system to show states. */
export function WorkMenuPanel({
  group,
  path,
  id,
  open = true,
  selecting,
  onSelect,
  demo,
}: {
  group: NavGroup;
  path: string;
  id?: string;
  open?: boolean;
  /** The item just clicked, whose line is growing before the page changes. */
  selecting?: string | null;
  onSelect?: (href: string, event: MouseEvent) => void;
  /** Freezes one link's look, by index, for /design-system. */
  demo?: Partial<Record<number, DemoState>>;
}) {
  return (
    <ul
      className={cn(
        // Frosted glass like the bar; the shadow alone separates it from
        // the page, no outline (Ellie, 4 Dec 2026).
        // Dense, like the bar while a menu is open (Ellie, 8 Dec 2026).
        "glass glass-dense grid gap-1 rounded-b-medium p-2 shadow-high",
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
            onSelect={onSelect}
            page={isCurrentPage(path, child.href)}
            selecting={selecting === child.href}
          />
        </li>
      ))}
    </ul>
  );
}

/**
 * The WORK tab and its dropdown (desktop). On hover the chevron flips at
 * once and the drawer slides out after a short beat (`hoverDelay`, Ellie,
 * 8 Dec 2026); click, tap, Enter or Space open it straight away. Clicking WORK while the menu is
 * open goes to All work, the same as choosing it (Ellie, 4 Dec 2026).
 * Choosing a page: see useSelectThenNavigate. Closes on Escape, a click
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
  // The mouse is resting on WORK: the chevron points up before the drawer opens.
  const [hovered, setHovered] = useState(false);
  const container = useRef<HTMLLIElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = useId();
  const current = isInSection(path, group.href);

  const close = useCallback(() => setOpen(false), []);
  useDismiss({ open, close, container, trigger });
  const { selecting, select } = useSelectThenNavigate(close);

  // Close after following a link to another page (not on first load,
  // so a preview can start open).
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    setOpen(false);
  }, [path]);

  useEffect(
    () => () => {
      clearTimeout(closeTimer.current);
      clearTimeout(openTimer.current);
    },
    [],
  );

  return (
    <li
      className="relative flex h-full items-center"
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(closeTimer.current);
        if (selecting) return;
        setHovered(true);
        clearTimeout(openTimer.current);
        openTimer.current = setTimeout(
          () => setOpen(true),
          motion.patterns.dropdown.hoverDelay,
        );
      }}
      onPointerLeave={(event) => {
        // Leaving mid-selection: the selection closes it at the right time.
        if (event.pointerType !== "mouse" || selecting) return;
        setHovered(false);
        clearTimeout(openTimer.current);
        closeTimer.current = setTimeout(close, motion.duration.fast);
      }}
      ref={container}
    >
      <button
        aria-controls={panelId}
        aria-expanded={open}
        className={tabClass}
        data-current={current ? "" : undefined}
        data-hovered={hovered ? "" : undefined}
        onClick={() => {
          clearTimeout(openTimer.current);
          if (open) select(group.href);
          else setOpen(true);
        }}
        ref={trigger}
        type="button"
      >
        <TabIndicator />
        {group.label}
        <ChevronDown
          aria-hidden="true"
          className="size-icon-medium transition-transform duration-fast ease-out group-aria-expanded:rotate-180 group-data-[hovered]:rotate-180"
        />
      </button>

      {/* Clips the top edge so the drawer slides out from behind the bar,
          with room at the sides and bottom for its shadow. */}
      <div className="pointer-events-none absolute top-full left-0 -ml-6 overflow-clip px-6 pb-12">
        <WorkMenuPanel
          group={group}
          id={panelId}
          onSelect={select}
          open={open}
          path={path}
          selecting={selecting}
        />
      </div>
    </li>
  );
}
