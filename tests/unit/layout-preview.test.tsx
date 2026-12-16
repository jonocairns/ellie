import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { LayoutPreview } from "@/components/design-system/layout-preview";

vi.mock("next-themes", () => ({
  useTheme: () => ({ setTheme: vi.fn(), resolvedTheme: "light" }),
}));
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    disconnect() {}
  },
);

/** Pretends the browser window is this wide. */
function screenWidth(width: number) {
  window.matchMedia = vi.fn((query: string) => ({
    matches: width >= Number(/min-width: (\d+)px/.exec(query)?.[1] ?? Infinity),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

describe("LayoutPreview", () => {
  it.each([
    [1440, "desktop", "1200px and up"],
    [1199, "tablet", "991–1199px"],
    [990, "phone", "Up to 990px"],
  ])("at %ipx it opens in the %s layout", (width, layout, range) => {
    screenWidth(width);
    render(
      <LayoutPreview
        heights={{ desktop: 1, tablet: 1, phone: 1 }}
        label="Cards"
        src="/frame"
      />,
    );
    expect(screen.getByTitle(`Cards, ${layout} layout`)).toBeInTheDocument();
    expect(
      screen.getByRole("combobox", { name: "Select layout width" }),
    ).toHaveTextContent(range);
  });
});
