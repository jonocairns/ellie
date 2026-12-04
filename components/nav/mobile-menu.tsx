"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

import { NavIconButton } from "@/components/nav/nav-icon-button";
import { NavTab, TabIndicator, tabHeadingClass } from "@/components/nav/nav-tab";
import { useDismiss } from "@/components/nav/use-dismiss";
import { useSelectThenNavigate } from "@/components/nav/use-select-then-navigate";
import { isCurrentPage, isGroup, isInSection, type NavItem } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Phone and tablet menu (below the desktop breakpoint), like the live
 * site: a menu button that turns into an orange cross, and a drawer that
 * drops from behind the bar listing every page, with WORK's case studies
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
  const { selecting, select } = useSelectThenNavigate(close);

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
      <NavIconButton
        aria-controls={panelId}
        aria-expanded={open}
        aria-label="Menu"
        className={open ? "text-accent" : undefined}
        onClick={() => setOpen((value) => !value)}
        ref={trigger}
      >
        {open ? (
          <X aria-hidden="true" className="size-icon-medium" />
        ) : (
          <Menu aria-hidden="true" className="size-icon-medium" />
        )}
      </NavIconButton>

      {/* Full width under the bar; clips the top edge so the drawer slides
          out from behind it, with room below for its shadow. */}
      <div className="pointer-events-none absolute inset-x-0 top-full overflow-clip pb-12">
        <div
          className="glass nav-panel-height rounded-b-large border-border border-b shadow-high data-[open]:pointer-events-auto"
          data-dropdown=""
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
                    {/* Like the live site, WORK is a heading here, not a link. */}
                    <span
                      className={tabHeadingClass}
                      data-current={isInSection(path, item.href) ? "" : undefined}
                    >
                      <TabIndicator interactive={false} />
                      {item.label}
                    </span>
                    <ul className="grid gap-1 pt-2">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            aria-current={
                              isCurrentPage(path, child.href) ? "page" : undefined
                            }
                            className={cn(
                              "group flex items-center gap-2 rounded-small py-3 pr-3 pl-2",
                              "type-body font-medium text-muted-foreground hover:text-foreground",
                              "aria-[current=page]:font-semibold aria-[current=page]:text-foreground",
                            )}
                            data-selecting={selecting === child.href ? "" : undefined}
                            href={child.href}
                            onClick={(event) => select(child.href, event)}
                          >
                            <TabIndicator size="item" />
                            {child.label}
                          </Link>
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
