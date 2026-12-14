"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type MouseEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/button/button";
import { NavTab, TabIndicator } from "@/components/nav/nav-tab";
import { scrollToSection, scrollToTop } from "@/components/nav/scroll-to-section";
import { useDismiss } from "@/components/nav/use-dismiss";
import {
  type AboutSitePage,
  aboutSiteHref,
  aboutSiteLabel,
  aboutSiteNavigation,
  isCurrentPage,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { motion } from "@/tokens/tokens";

/*
 * The About this site navigation (Ellie's design, 11 Dec 2026): a panel in
 * the `section-nav` colour, dark green in light mode and a lighter green
 * in dark mode. Its contents use the dark-mode colours in both modes (the
 * `dark` class), so the text is always light on it.
 *
 * Each page (STYLE GUIDE, COMPONENT LIBRARY) is listed; the page you're
 * on also lists its sections under it. The section you're reading is orange and follows you as you
 * scroll; the page you're on has the main nav's orange line. Every item
 * stays on one line.
 * - Tablet and desktop: a sidebar beside the page that stays in view.
 * - Phone: a bar under the header saying where you are ("STYLE GUIDE /
 *   Colour", with the orange line) and a menu button; the menu drops
 *   down from behind it and lists the pages like the sidebar.
 * `currentPath` and `defaultOpen` are for /design-system previews only.
 */

/** The section of `page` currently at the top of the screen. */
function useCurrentSection(page: AboutSitePage | undefined) {
  const [current, setCurrent] = useState(page?.sections[0]?.id);

  useEffect(() => {
    if (!page) return;
    const ids = page.sections.map((section) => section.id);
    let frame = 0;

    const update = () => {
      frame = 0;
      // A section counts as current once its top passes a third of the
      // way down the screen; at the very bottom, the last one does.
      const line = window.innerHeight / 3;
      let found = ids[0];
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) found = id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 1;
      setCurrent(atBottom ? ids.at(-1) : found);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [page]);

  return page ? current : undefined;
}

/** Ctrl/Cmd-click, middle-click and so on: leave to the browser (new tab). */
function isPlainClick(event: MouseEvent) {
  return !(
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}

function SectionLinks({
  page,
  current,
  onSelect,
}: {
  page: AboutSitePage;
  /** The section in view, if this is the page you're on. */
  current?: string;
  onSelect?: (id: string, event: MouseEvent) => void;
}) {
  return (
    <ul className="grid gap-1 pl-3">
      {page.sections.map((section) => (
        <li key={section.id}>
          <Link
            aria-current={section.id === current ? "location" : undefined}
            className={cn(
              "block whitespace-nowrap rounded-small py-1 type-body font-medium text-muted-foreground",
              "transition-colors duration-fast ease-in-out hover:text-foreground",
              "aria-[current]:font-semibold aria-[current]:text-accent-strong",
            )}
            href={`${page.href}#${section.id}`}
            onClick={onSelect ? (event) => onSelect(section.id, event) : undefined}
          >
            {section.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function PageGroup({
  page,
  path,
  current,
  onSelect,
}: {
  page: AboutSitePage;
  path: string;
  current?: string;
  /** Called for a section link on the page you're on. */
  onSelect?: (id: string, event: MouseEvent) => void;
}) {
  const here = isCurrentPage(path, page.href);
  return (
    <div className="grid">
      <NavTab className="whitespace-nowrap" current={here} href={page.href} page={here}>
        {page.label}
      </NavTab>
      {/* Only the page you're on lists its sections (Ellie, 14 Dec 2026).
          Moving to another page, its list opens and the old one closes
          (dropdown motion pattern). */}
      {page.sections.length > 0 ? (
        <div className="expand-rows" data-open={here || undefined} inert={!here}>
          {/* The spacing sits inside, so a closed list takes no room. */}
          <div>
            <div className="pt-2 pb-1">
              <SectionLinks
                current={here ? current : undefined}
                onSelect={onSelect}
                page={page}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * The section's name at the top of its nav (Ellie's Figma, 14 Dec 2026):
 * a link to the style guide, or back to its top if you're already there.
 */
function AboutSiteTitle({ path, className }: { path: string; className?: string }) {
  return (
    <Link
      className={cn(
        "justify-self-start rounded-small type-heading-3 text-muted-foreground",
        "transition-colors duration-fast ease-in-out hover:text-foreground",
        className,
      )}
      href={aboutSiteHref}
      onClick={() => {
        if (path === aboutSiteHref) scrollToTop();
      }}
    >
      {aboutSiteLabel}
    </Link>
  );
}

function AboutSiteSidebar({ path, current }: { path: string; current?: string }) {
  const jump = (id: string, event: MouseEvent) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    scrollToSection(id);
  };

  return (
    <div className="hidden shrink-0 bg-section-nav tablet:block tablet:w-nav-drawer">
      <nav
        aria-label={aboutSiteLabel}
        className="dark nav-panel-height sticky top-20 flex flex-col overflow-hidden"
      >
        {/* The section's name, then its pages; they scroll if the screen
            is too short for them. */}
        <div className="scroll-fade flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-10 pr-8 pb-12 pl-10">
          <AboutSiteTitle path={path} />
          {aboutSiteNavigation.map((page) => (
            <div
              className="grid gap-6 border-border border-b pb-6 last:border-b-0"
              key={page.href}
            >
              <PageGroup current={current} onSelect={jump} page={page} path={path} />
            </div>
          ))}
        </div>
      </nav>
    </div>
  );
}

function AboutSiteMenu({
  path,
  page,
  current,
  defaultOpen,
}: {
  path: string;
  page?: AboutSitePage;
  current?: string;
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const close = useCallback(() => setOpen(false), []);
  useDismiss({ open, close, container, trigger });

  // After following a link to another page (not on first load, so a
  // preview can start open), the menu stays open while the new page's
  // sections open and the old ones close, then closes (Ellie, 14 Dec 2026).
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    const timer = setTimeout(() => setOpen(false), motion.patterns.dropdown.duration);
    return () => clearTimeout(timer);
  }, [path]);

  // A section on this page: the menu closes, and the page scrolls there
  // behind it at the same time (Ellie, 11 Dec 2026).
  const jump = (id: string, event: MouseEvent) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    close();
    scrollToSection(id);
  };

  const section = page?.sections.find((item) => item.id === current);

  return (
    <nav
      aria-label={aboutSiteLabel}
      className="sticky top-20 z-30 bg-section-nav tablet:hidden"
      ref={container}
    >
      <div className="dark container flex h-16 items-center justify-between gap-4">
        {/* Closed: where you are, the page (with the orange line, like
            the current page in the sidebar) and the section in view.
            Open: the menu shows where you are, so the section's name
            fades in here instead (Ellie, 14 Dec 2026). */}
        <div className="grid min-w-0 items-center">
          <p
            className="fade-swap group col-start-1 row-start-1 flex min-w-0 items-center gap-2 whitespace-nowrap"
            data-current=""
            data-shown={open ? undefined : ""}
            inert={open}
          >
            {page ? (
              <>
                <TabIndicator interactive={false} />
                <span className="type-body-large font-semibold text-foreground uppercase">
                  {page.label}
                </span>
                {section ? (
                  <>
                    <span aria-hidden="true" className="type-body text-accent">
                      /
                    </span>
                    <span className="truncate type-body font-medium text-accent-strong">
                      {section.label}
                    </span>
                  </>
                ) : null}
              </>
            ) : null}
          </p>
          <div
            className="fade-swap col-start-1 row-start-1"
            data-shown={open ? "" : undefined}
            inert={!open}
          >
            <AboutSiteTitle path={path} />
          </div>
        </div>
        <Button
          aria-controls={panelId}
          aria-expanded={open}
          aria-label={`${aboutSiteLabel} menu`}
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
      </div>

      {/* Clips the top edge so the menu drops from behind the bar. */}
      <div className="pointer-events-none absolute inset-x-0 top-full overflow-clip">
        <div
          className="section-menu-height bg-section-nav data-[open]:pointer-events-auto"
          data-dropdown="side"
          data-open={open ? "" : undefined}
          id={panelId}
          inert={!open}
        >
          {/* The pages in the same fixed order as the sidebar, the page
              you're on listing its sections (Ellie, 14 Dec 2026). */}
          <div className="dark container grid gap-6 pb-6">
            {aboutSiteNavigation.map((item) => (
              <div
                className="border-border border-b pb-6 last:border-b-0"
                key={item.href}
              >
                <PageGroup current={current} onSelect={jump} page={item} path={path} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}

export function AboutSiteNav({
  currentPath,
  defaultOpen = false,
}: {
  currentPath?: string;
  defaultOpen?: boolean;
}) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";
  const page = aboutSiteNavigation.find((item) => isCurrentPage(path, item.href));
  const current = useCurrentSection(page);

  return (
    <>
      <AboutSiteMenu
        current={current}
        defaultOpen={defaultOpen}
        page={page}
        path={path}
      />
      <AboutSiteSidebar current={current} path={path} />
    </>
  );
}
