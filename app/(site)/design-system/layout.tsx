import type { ReactNode } from "react";

import { SiteFooter } from "@/components/footer/site-footer";
import { AboutSiteNav } from "@/components/nav/about-site-nav";
import { ArriveAtTop } from "@/components/nav/arrive-at-top";

/**
 * Every About this site page: the section's own navigation (a bar with a
 * menu on phones, a sidebar on tablet and desktop) beside the page. The
 * sidebar runs to the bottom of the page; the footer is plain and sits
 * under the page, beside it (Ellie, 14 Dec 2026).
 */
export default function AboutSiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col tablet:flex-row">
      <ArriveAtTop />
      <AboutSiteNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex-1">{children}</div>
        <SiteFooter plain />
      </div>
    </div>
  );
}
