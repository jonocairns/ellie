import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { ExamplePanel } from "@/components/design-system/example-panel";

const theme = vi.hoisted(() => ({ resolvedTheme: "light", setTheme: vi.fn() }));
vi.mock("next-themes", () => ({ useTheme: () => ({ ...theme }) }));

const panels = () => (
  <>
    <ExamplePanel label="One">First</ExamplePanel>
    <ExamplePanel label="Two">Second</ExamplePanel>
  </>
);
const panel = (name: string) => screen.getByRole("figure", { name });
const flip = (name: string) =>
  fireEvent.click(within(panel(name)).getByRole("button", { name: /switch to/i }));

describe("ExamplePanel", () => {
  beforeEach(() => {
    theme.resolvedTheme = "light";
    theme.setTheme.mockClear();
    // Reduced motion: the switch flips without waiting for its animation.
    window.matchMedia = vi.fn().mockReturnValue({ matches: true });
  });

  it("flips only itself, not the site or other panels", async () => {
    render(panels());
    flip("One");
    await waitFor(() => expect(panel("One")).toHaveClass("dark"));
    expect(panel("Two")).not.toHaveClass("dark");
    expect(theme.setTheme).not.toHaveBeenCalled();
    expect(
      within(panel("One")).getByRole("button", { name: "Switch to light mode" }),
    ).toBeVisible();
  });

  it("follows the site again once the site's mode changes", async () => {
    const { rerender } = render(panels());
    flip("One");
    await waitFor(() => expect(panel("One")).toHaveClass("dark"));
    theme.resolvedTheme = "dark";
    rerender(panels());
    for (const name of ["One", "Two"]) {
      expect(
        within(panel(name)).getByRole("button", { name: "Switch to light mode" }),
      ).toBeVisible();
      expect(panel(name)).not.toHaveClass("light");
    }
  });
});
