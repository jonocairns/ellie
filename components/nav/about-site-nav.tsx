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
import { BackButton } from "@/components/nav/back-button";
import { NavTab, TabIndicator } from "@/components/nav/nav-tab";
import { scrollToSection } from "@/components/nav/scroll-to-section";
import { useDismiss } from "@/components/nav/use-dismiss";
import {
  type AboutSitePage,
  aboutSiteLabel,
  aboutSiteNavigation,
  isCurrentPage,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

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
 *   Colour") with a menu button; the menu drops down from behind it.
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
  hide,
  onSelect,
}: {
  page: AboutSitePage;
  /** The section in view, if this is the page you're on. */
  current?: string;
  /** Leave this one out (it's already named in the phone bar). */
  hide?: string;
  onSelect?: (id: string, event: MouseEvent) => void;
}) {
  return (
    <ul className="grid gap-1 pl-3">
      {page.sections
        .filter((section) => section.id !== hide)
        .map((section) => (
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
    <div className="grid gap-2">
      <NavTab className="whitespace-nowrap" current={here} href={page.href} page={here}>
        {page.label}
      </NavTab>
      {/* Only the page you're on lists its sections (Ellie, 14 Dec 2026). */}
      {here && page.sections.length > 0 ? (
        <SectionLinks current={current} onSelect={onSelect} page={page} />
      ) : null}
    </div>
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
        {/* The pages scroll if the screen is too short for them; "Back to
            portfolio" stays pinned at the bottom (Ellie, 14 Dec 2026). */}
        <div className="scroll-fade flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto pt-10 pr-8 pb-12 pl-10">
          {aboutSiteNavigation.map((page) => (
            <div className="grid gap-6 border-border border-b pb-6" key={page.href}>
              <PageGroup current={current} onSelect={jump} page={page} path={path} />
            </div>
          ))}
        </div>
        <div className="grid pr-8 pb-10 pl-10">
          <BackButton />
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

  // Close after following a link to another page (not on first load,
  // so a preview can start open).
  const lastPath = useRef(path);
  useEffect(() => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    setOpen(false);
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
  const others = aboutSiteNavigation.filter((item) => item !== page);

  return (
    <nav
      aria-label={aboutSiteLabel}
      className="sticky top-20 z-30 bg-section-nav tablet:hidden"
      ref={container}
    >
      <div className="dark container flex h-16 items-center justify-between gap-4">
        {/* Where you are: the page, then the section in view. While the
            menu is open, the page gets the orange line, like the current
            page in the sidebar (Ellie, 11 Dec 2026). */}
        <p
          className="group flex min-w-0 items-center gap-2 whitespace-nowrap"
          data-current={open ? "" : undefined}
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
          <div className="dark container grid gap-6 pb-6">
            {page && page.sections.length > 1 ? (
              // The rest of this page's sections (the bar names the current one).
              <div className="border-border border-b pb-6">
                <SectionLinks hide={current} onSelect={jump} page={page} />
              </div>
            ) : null}
            {others.map((item) => (
              <div className="border-border border-b pb-6" key={item.href}>
                <PageGroup page={item} path={path} />
              </div>
            ))}
            <BackButton />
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
