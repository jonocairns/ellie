"use client";

import { createContext, useContext } from "react";

export type Mode = "light" | "dark";

/**
 * Part of a page that can be in its own mode, e.g. an example panel in
 * the design system. A light/dark switch inside it flips that part only,
 * instead of the whole site. `mode` is unknown until the browser has
 * loaded the page.
 */
export const LocalModeContext = createContext<{
  mode?: Mode;
  setMode: (mode: Mode) => void;
} | null>(null);

export const useLocalMode = () => useContext(LocalModeContext);
