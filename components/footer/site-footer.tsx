import { FooterBackLink, FooterLinks } from "@/components/footer/footer-links";
import { footerContent } from "@/lib/footer";

/**
 * The band at the bottom of every page, as on the live site: the
 * permission and IP note, then the copyright line, centred. Above them,
 * the "About this site" link. Same layout at every size; the text just
 * wraps. Below desktop width there's extra room at the bottom so the
 * back-to-top button never covers the text (on the live site it does).
 *
 * `plain`: inside About this site (Ellie, 14 and 15 Dec 2026) it sits
 * beside the sidebar, with no band colour, just a divider above. Its link
 * is "Back to portfolio", and the permission note gives way to what the
 * site is built with.
 */
export function SiteFooter({ plain = false }: { plain?: boolean }) {
  const year = new Date().getFullYear();

  return (
    <footer
      className={
        plain
          ? "border-border border-t text-footer-foreground"
          : "bg-footer text-footer-foreground"
      }
    >
      <div className="container grid max-w-content justify-items-center gap-3 pt-10 pb-24 text-center desktop:pb-10">
        <nav
          aria-label={plain ? "Back to portfolio" : "About this site"}
          className="pb-2"
        >
          {plain ? <FooterBackLink /> : <FooterLinks />}
        </nav>
        {plain ? (
          footerContent.madeWith.map((line) => (
            <p className="type-x-small" key={line}>
              {line}
            </p>
          ))
        ) : (
          <p className="type-x-small">{footerContent.disclaimer}</p>
        )}
        <p className="type-x-small font-medium">
          © {year} {footerContent.owner}
        </p>
      </div>
    </footer>
  );
}
