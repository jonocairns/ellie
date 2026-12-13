import type { ReactNode } from "react";

import { AboutSiteNav } from "@/components/nav/about-site-nav";

/**
 * Every About this site page: the section's own navigation (a bar with a
 * menu on phones, a sidebar on tablet and desktop) beside the page.
 */
export default function AboutSiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col tablet:flex-row">
      <AboutSiteNav />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
