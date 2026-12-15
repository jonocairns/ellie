import { aboutSiteHref } from "@/lib/navigation";

/**
 * Footer wording, in one place (rule of the house 4: content separate from
 * layout). Copied from the live site's footer (the 2026 version, the most
 * recently edited). Moves into the content editor with the other site
 * settings in M4.
 */
export const footerContent = {
  disclaimer:
    "The work displayed on this site was created by me while working for the mentioned employer, and is displayed with their permission. Any and all designs, artwork and logos displayed are copyrighted and the IP is wholly owned by the respective company.",
  owner: "Ellie Earle",
  /**
   * The "how this site is made" section (Ellie, 8 Dec 2026): linked from
   * the footer rather than the main nav, so it's on every page at every
   * size without crowding the menus. One link, "About this site" (Ellie,
   * 11 Dec 2026); the accessibility statement will become part of it.
   */
  links: [{ label: "About this site", href: aboutSiteHref }],
  /** Inside About this site: the header link and the footer link. */
  backToPortfolio: "Back to portfolio",
  /**
   * Inside About this site, in place of the permission note (Ellie,
   * 15 Dec 2026): what the site is built with. Placeholder wording for
   * Ellie to rewrite; keep it to things the site really uses.
   */
  madeWith: [
    "Designed by me in Figma, built in code with Claude Code.",
    "Next.js, React and TypeScript. Styled with Tailwind CSS from the design tokens on these pages. Icons from Lucide, plus a few of my own. Fonts: Plus Jakarta Sans and Newsreader. Content edited in Keystatic, hosted on Vercel.",
  ],
} as const;
