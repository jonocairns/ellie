"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme === "dark";
  const Icon = isDark ? Moon : Sun;
  const targetTheme = isDark ? "light" : "dark";

  return (
    <Button
      aria-label={`Switch to ${targetTheme} mode`}
      onClick={() => setTheme(targetTheme)}
      size="icon"
      type="button"
      variant="outline"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </Button>
  );
}
