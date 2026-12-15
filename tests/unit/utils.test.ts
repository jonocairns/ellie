import { describe, expect, it } from "vitest";

import { cn } from "@/lib/utils";

describe("cn", () => {
  it("knows our opacity names, so a later opacity replaces an earlier one", () => {
    expect(cn("opacity-disabled", "opacity-100")).toBe("opacity-100");
    expect(cn("opacity-100", "opacity-disabled")).toBe("opacity-disabled");
  });

  it("keeps a border width beside a border colour", () => {
    expect(cn("border-strong", "border-contact-button")).toBe(
      "border-strong border-contact-button",
    );
  });
});
