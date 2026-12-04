import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "@/components/layout/site-header";
import { motion } from "@/tokens/tokens";

vi.mock("next-themes", () => ({
  useTheme: () => ({ setTheme: vi.fn(), resolvedTheme: "light" }),
}));
const push = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => "/work/southern-cross",
  useRouter: () => ({ push }),
}));

describe("SiteHeader", () => {
  it("links the logo home and shows the main tabs", () => {
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "Ellie Earle, home" })).toHaveAttribute(
      "href",
      "/",
    );
    const nav = screen.getByRole("navigation", { name: "Main" });
    expect(within(nav).getAllByRole("link", { name: "Home" })[0]).toHaveAttribute(
      "href",
      "/",
    );
    expect(within(nav).getAllByRole("link", { name: "Blog" })[0]).toHaveAttribute(
      "href",
      "/blog",
    );
    expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeVisible();
  });

  it("opens the WORK menu and marks the current case study", () => {
    render(<SiteHeader />);
    const work = screen.getByRole("button", { name: "Work" });
    expect(work).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(work);
    expect(work).toHaveAttribute("aria-expanded", "true");
    const menu = document.getElementById(work.getAttribute("aria-controls") ?? "");
    expect(menu).not.toBeNull();
    const current = within(menu as HTMLElement).getByRole("link", {
      name: "Southern Cross",
    });
    expect(current).toHaveAttribute("aria-current", "page");
    expect(current).toHaveAttribute("href", "/work/southern-cross");
  });

  it("closes the WORK menu with Escape and returns focus", () => {
    render(<SiteHeader defaultOpen="work" />);
    const work = screen.getByRole("button", { name: "Work" });
    expect(work).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    expect(work).toHaveAttribute("aria-expanded", "false");
    expect(work).toHaveFocus();
  });

  it("lets the line finish before going to the chosen page", () => {
    vi.useFakeTimers();
    push.mockClear();
    render(<SiteHeader defaultOpen="work" />);
    const work = screen.getByRole("button", { name: "Work" });
    const menu = document.getElementById(work.getAttribute("aria-controls") ?? "");
    const allWork = within(menu as HTMLElement).getByRole("link", { name: "All work" });
    fireEvent.click(allWork);
    expect(allWork).toHaveAttribute("data-selecting");
    expect(push).not.toHaveBeenCalled();
    expect(work).toHaveAttribute("aria-expanded", "true");
    act(() => vi.advanceTimersByTime(motion.duration.fast));
    expect(push).toHaveBeenCalledWith("/work");
    expect(work).toHaveAttribute("aria-expanded", "false");
    vi.useRealTimers();
  });

  it("clicking WORK again goes to All work", () => {
    vi.useFakeTimers();
    push.mockClear();
    render(<SiteHeader defaultOpen="work" />);
    fireEvent.click(screen.getByRole("button", { name: "Work" }));
    act(() => vi.advanceTimersByTime(motion.duration.fast));
    expect(push).toHaveBeenCalledWith("/work");
    vi.useRealTimers();
  });

  it("toggles the phone menu", () => {
    render(<SiteHeader />);
    const button = screen.getByRole("button", { name: "Menu" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
  });
});
