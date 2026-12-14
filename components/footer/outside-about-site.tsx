"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { isAboutSite } from "@/lib/navigation";

/**
 * Shows the portfolio footer everywhere except About this site, whose
 * layout puts a plain footer beside its sidebar instead (Ellie, 14 Dec
 * 2026).
 */
export function OutsideAboutSite({ children }: { children: ReactNode }) {
  const path = usePathname() ?? "/";
  return isAboutSite(path) ? null : children;
}
