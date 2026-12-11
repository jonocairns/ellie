/**
 * The site's main navigation, in one place (rule of the house 5: navigation
 * comes from config). Same structure as the live site: HOME, WORK with its
 * dropdown, BLOG. Labels are written in sentence case so screen readers say
 * them naturally; the nav shows them in capitals with CSS.
 *
 * Case study addresses follow the new /work/<name> scheme (PRD, decided
 * 27 Nov 2026). Pages that don't exist yet (blog) are built in M4.
 */
type NavLink = { label: string; href: string };
export type NavGroup = { label: string; href: string; children: NavLink[] };
export type NavItem = NavLink | NavGroup;

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Work",
    href: "/work",
    children: [
      // Opens the work index; clicking WORK again does the same (Ellie, 4 Dec 2026).
      { label: "All work", href: "/work" },
      { label: "House of Travel", href: "/work/house-of-travel" },
      { label: "Southern Cross", href: "/work/southern-cross" },
      { label: "Be Intent", href: "/work/be-intent" },
      { label: "Other Design Work", href: "/work/other-design-work" },
    ],
  },
  { label: "Blog", href: "/blog" },
];

export function isGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

/** True when `path` is this page. */
export function isCurrentPage(path: string, href: string): boolean {
  return path === href;
}

/** True when `path` is this page or inside its section (e.g. a case study in Work). */
export function isInSection(path: string, href: string): boolean {
  if (href === "/") return path === "/";
  return path === href || path.startsWith(`${href}/`);
}

/**
 * The "About this site" section (the design system pages; Ellie, 11 Dec
 * 2026). Its header has "Back to portfolio" instead of the main navigation, and
 * its own logo.
 */
export const aboutSiteHref = "/design-system";

export function isAboutSite(path: string): boolean {
  return isInSection(path, aboutSiteHref);
}
