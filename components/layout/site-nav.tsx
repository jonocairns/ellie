"use client";

import { usePathname } from "next/navigation";

import { MobileMenu } from "@/components/nav/mobile-menu";
import { NavTab } from "@/components/nav/nav-tab";
import { WorkMenu } from "@/components/nav/work-menu";
import { isCurrentPage, isGroup, isInSection, mainNavigation } from "@/lib/navigation";

/**
 * The main navigation: tabs with the WORK dropdown on desktop, a menu
 * button and drawer on phones and tablets (same breakpoints as the live
 * site). Items come from lib/navigation.ts.
 *
 * `currentPath` and `defaultOpen` are for /design-system previews only: they
 * pretend you're on a given page with a menu already open.
 */
export function SiteNav({
  currentPath,
  defaultOpen,
}: {
  currentPath?: string;
  defaultOpen?: "work" | "menu";
}) {
  const pathname = usePathname() ?? "/";
  const path = currentPath ?? pathname;

  return (
    <nav aria-label="Main" className="flex h-full items-center">
      <ul className="hidden h-full items-center gap-16 desktop:flex">
        {mainNavigation.map((item) =>
          isGroup(item) ? (
            <WorkMenu
              defaultOpen={defaultOpen === "work"}
              group={item}
              key={item.href}
              path={path}
            />
          ) : (
            <li className="flex h-full items-center" key={item.href}>
              <NavTab
                current={isInSection(path, item.href)}
                href={item.href}
                page={isCurrentPage(path, item.href)}
              >
                {item.label}
              </NavTab>
            </li>
          ),
        )}
      </ul>
      <MobileMenu
        defaultOpen={defaultOpen === "menu"}
        items={mainNavigation}
        path={path}
      />
    </nav>
  );
}
