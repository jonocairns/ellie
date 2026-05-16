"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
] as const;

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav aria-label="Main navigation" className="hidden md:block">
        <ul className="flex items-center gap-1 text-sm">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex items-center rounded-full px-3 py-2 font-medium underline-offset-[6px] motion-safe:transition-colors",
                    active
                      ? "font-semibold text-foreground underline decoration-accent decoration-2"
                      : "text-muted-foreground hover:bg-secondary hover:text-secondary-foreground",
                  )}
                  href={item.href}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Sheet onOpenChange={setOpen} open={open}>
        <SheetTrigger asChild>
          <Button
            aria-label="Open navigation menu"
            className="md:hidden"
            size="icon"
            type="button"
            variant="outline"
          >
            <Menu aria-hidden="true" className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent
          aria-label="Site navigation"
          className="flex w-72 flex-col gap-8 bg-background"
          side="right"
        >
          <SheetHeader className="text-left">
            <SheetTitle className="font-serif text-2xl">Navigate</SheetTitle>
            <SheetDescription>Jump to a section of the portfolio.</SheetDescription>
          </SheetHeader>
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col gap-1 text-lg">
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <SheetClose asChild>
                      <Link
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-md px-3 py-3 font-medium underline-offset-[6px] motion-safe:transition-colors",
                          active
                            ? "bg-secondary font-semibold text-secondary-foreground underline decoration-accent decoration-2"
                            : "text-foreground hover:bg-secondary hover:text-secondary-foreground",
                        )}
                        href={item.href}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true" className="text-muted-foreground">
                          →
                        </span>
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
            </ul>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
