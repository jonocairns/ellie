"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/button/button";
import { NavTab } from "@/components/nav/nav-tab";
import { useDismiss } from "@/components/nav/use-dismiss";
import { useSelectThenNavigate } from "@/components/nav/use-select-then-navigate";
import { Tooltip } from "@/components/tooltip/tooltip";
import { isCurrentPage, isGroup, isInSection, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * A case study link under WORK in the phone and tablet drawer. No vertical
 * line here (desktop only): the current page is orange, and a tapped link
 * fades to orange before the page changes (Ellie, 4 Dec 2026). The
 * top-level pages (HOME, WORK, BLOG) keep the line, as on desktop (Ellie,
 * 8 Dec 2026).
 */
function DrawerLink({
  href,
  children,
  page,
  selecting,
  onSelect,
}: {
  href: string;
  children: ReactNode;
  page: boolean;
  selecting: boolean;
  onSelect: (href: string, event: MouseEvent) => void;
}) {
  return (
    <Link
      aria-current={page ? "page" : undefined}
      className={cn(
        "flex items-center gap-2 rounded-small py-3 type-body font-medium text-muted-foreground",
        "transition-colors duration-fast ease-in-out hover:text-foreground",
        "aria-[current=page]:text-accent-strong data-[selecting]:text-accent-strong data-[selecting]:transition-none",
      )}
      data-selecting={selecting ? "" : undefined}
      href={href}
      onClick={(event) => onSelect(href, event)}
    >
      {/* Same space as the line beside WORK, so the text lines up with it. */}
      <span aria-hidden="true" className="w-nav-indicator shrink-0" />
      {children}
    </Link>
  );
}

/**
 * Phone and tablet menu (below the desktop breakpoint), like the live
 * site: a menu button that turns into an orange cross, and a drawer
 * (dropping from the bar on phones, sliding from the left on tablets)
 * listing every page, with WORK (a link to All work) and its case studies
 * shown underneath it. Closes on Escape, a tap outside, or choosing a page.
 */
export function MobileMenu({
  items,
  path,
  defaultOpen = false,
}: {
  items: NavItem[];
  path: string;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss({ open, close, container, trigger });
  const { selecting, select } = useSelectThenNavigate(close, { instant: true });

  // Close after following a link to another page (not on first load,
  // so a preview can start open).
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    setOpen(false);
  }, [path]);

  return (
    <div className="desktop:hidden" ref={container}>
      <Tooltip align="start" label={open ? "Close menu" : "Open menu"}>
        <Button
          aria-controls={panelId}
          aria-expanded={open}
          aria-label="Menu"
          className={open ? "text-accent" : "text-foreground"}
          size="large"
          variant="quiet"
          onClick={() => setOpen((value) => !value)}
          ref={trigger}
        >
          {open ? (
            <X aria-hidden="true" className="size-icon-medium" />
          ) : (
            <Menu aria-hidden="true" className="size-icon-medium" />
          )}
        </Button>
      </Tooltip>

      {/* Under the bar, down to the bottom of the screen; clips the top
          edge so the phone drawer slides out from behind the bar. */}
      <div className="nav-panel-height pointer-events-none absolute inset-x-0 top-full overflow-clip">
        <div
          className={cn(
            // Phone: covers the whole screen below the bar, square edges.
            // Tablet: a side drawer from the left (Ellie, 4 Dec 2026).
            "glass glass-dense h-full overflow-y-auto data-[open]:pointer-events-auto",
            "tablet:w-nav-drawer tablet:shadow-high",
          )}
          data-dropdown="side"
          data-open={open ? "" : undefined}
          id={panelId}
          inert={!open}
        >
          <ul className="container grid py-4">
            {items.map((item, index) => (
              <li
                className={cn("grid py-4", index > 0 && "border-border border-t")}
                key={item.href}
              >
                {isGroup(item) ? (
                  <>
                    {/* WORK is a link to All work too, so tapping either
                        goes there (Ellie, 8 Dec 2026). Only All work is
                        marked as the current page, so it isn't announced
                        twice. */}
                    <NavTab
                      current={isInSection(path, item.href)}
                      href={item.href}
                      onSelect={select}
                      selecting={selecting === item.href}
                    >
                      {item.label}
                    </NavTab>
                    <ul className="grid gap-1 pt-2">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <DrawerLink
                            href={child.href}
                            onSelect={select}
                            page={isCurrentPage(path, child.href)}
                            selecting={selecting === child.href}
                          >
                            {child.label}
                          </DrawerLink>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavTab
                    current={isInSection(path, item.href)}
                    href={item.href}
                    onSelect={select}
                    page={isCurrentPage(path, item.href)}
                    selecting={selecting === item.href}
                  >
                    {item.label}
                  </NavTab>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
