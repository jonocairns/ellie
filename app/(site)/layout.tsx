import type { ReactNode } from "react";

import { BackToTop } from "@/components/footer/back-to-top";
import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    // id="top": where the back-to-top button jumps to (and where keyboard
    // focus restarts).
    <div className="flex min-h-screen flex-col" id="top">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        href="#main-content"
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main className="flex-1" id="main-content">
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
