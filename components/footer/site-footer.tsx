import { FooterLinks } from "@/components/footer/footer-links";
import { footerContent } from "@/lib/footer";

/**
 * The band at the bottom of every page, as on the live site: the
 * permission and IP note, then the copyright line, centred. Above them,
 * the "About this site" link ("Back to portfolio" inside that section).
 * Same layout at every size; the text just wraps. Below desktop width
 * there's extra room at the bottom so the back-to-top button never covers
 * the text (on the live site it does).
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container grid max-w-content justify-items-center gap-3 pt-10 pb-24 text-center desktop:pb-10">
        <nav aria-label="About this site" className="pb-2">
          <FooterLinks />
        </nav>
        <p className="type-x-small">{footerContent.disclaimer}</p>
        <p className="type-x-small font-medium">
          © {year} {footerContent.owner}
        </p>
      </div>
    </footer>
  );
}
