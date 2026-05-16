"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

const themeCycle = ["system", "light", "dark"] as const;

export function ThemeToggle() {
  const { setTheme, theme = "system" } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = themeCycle.includes(theme as (typeof themeCycle)[number])
    ? (theme as (typeof themeCycle)[number])
    : "system";
  const nextTheme =
    themeCycle[(themeCycle.indexOf(currentTheme) + 1) % themeCycle.length];
  const displayTheme = mounted ? currentTheme : "system";
  const displayNextTheme = mounted ? nextTheme : "light";

  const Icon =
    displayTheme === "light" ? Sun : displayTheme === "dark" ? Moon : Monitor;

  return (
    <Button
      aria-label={`Theme: ${displayTheme}. Switch to ${displayNextTheme}.`}
      onClick={() => setTheme(nextTheme)}
      size="icon"
      type="button"
      variant="outline"
    >
      <Icon aria-hidden="true" className="h-4 w-4" />
    </Button>
  );
}
