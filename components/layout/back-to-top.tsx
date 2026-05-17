"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setVisible(window.scrollY >= window.innerHeight);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);

    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <Button
      aria-label="Back to top"
      className={cn(
        "fixed right-4 bottom-4 z-50 shadow-lg motion-safe:transition-all sm:right-6 sm:bottom-6",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      size="icon"
      type="button"
      variant="outline"
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </Button>
  );
}
