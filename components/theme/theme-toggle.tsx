"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { NavIconButton } from "@/components/nav/nav-icon-button";

/** Light/dark switch in the nav bar. Shows the mode you're in now. */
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
    <NavIconButton
      aria-label={`Switch to ${targetTheme} mode`}
      onClick={() => setTheme(targetTheme)}
    >
      <Icon aria-hidden="true" className="size-icon-medium" />
    </NavIconButton>
  );
}
