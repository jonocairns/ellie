import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "Ideas shaped by curiosity" },
  { path: "/work", heading: "Case study placeholders" },
  { path: "/about", heading: "About Ellie" },
];

for (const route of routes) {
  test(`${route.path} renders visible shell content`, async ({ page }) => {
    await page.goto(route.path);

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: new RegExp(route.heading, "i") }),
    ).toBeVisible();
    await expect(page.getByRole("contentinfo")).toBeVisible();
  });
}
