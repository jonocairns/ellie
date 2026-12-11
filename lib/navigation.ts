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
 * 2026). Its header shows the section's name (a link to its overview)
 * instead of the main navigation. Its own nav lists each page with the
 * page's sections under it (jump links), then "Back to portfolio":
 * a sidebar on tablet and desktop, a drop-down menu on phones. Section
 * labels are short so every item fits on one line; `id` is the section's
 * id on its page. The accessibility statement joins it once it's written.
 */
export const aboutSiteHref = "/design-system";
export const aboutSiteLabel = "About this site";

export type AboutSitePage = {
  label: string;
  href: string;
  sections: { label: string; id: string }[];
};

export const aboutSiteNavigation: AboutSitePage[] = [
  {
    label: "Style guide",
    href: "/design-system/style-guide",
    sections: [
      { label: "Colour", id: "colour" },
      { label: "Contrast", id: "contrast" },
      { label: "Type", id: "type" },
      { label: "Spacing", id: "spacing" },
      { label: "Corners", id: "radius" },
      { label: "Shadows", id: "shadow" },
      { label: "Layout", id: "layout" },
      { label: "Motion", id: "motion" },
    ],
  },
  {
    label: "Component library",
    href: "/design-system/components",
    sections: [
      { label: "Atoms", id: "atoms" },
      { label: "Molecules", id: "molecules" },
      { label: "Organisms", id: "organisms" },
      { label: "Templates", id: "templates" },
    ],
  },
];

export function isAboutSite(path: string): boolean {
  return isInSection(path, aboutSiteHref);
}
