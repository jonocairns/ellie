import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", heading: "Ideas shaped by curiosity" },
  { path: "/work", heading: "Selected case studies" },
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

test("/ renders featured case studies and testimonials from the CMS", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: /house of travel/i, level: 3 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: /southern cross health insurance/i,
      level: 3,
    }),
  ).toBeVisible();
  await expect(page.getByText(/joyful and pleasant energy/i)).toBeVisible();
});

test("/about renders principles from the CMS", async ({ page }) => {
  await page.goto("/about");

  await expect(
    page.getByRole("heading", { name: /curious by default/i, level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /systems-minded/i, level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /generously human/i, level: 2 }),
  ).toBeVisible();
});

test("theme choice persists after reload", async ({ page }) => {
  await page.goto("/");

  const toggle = page.getByRole("button", { name: /theme/i });
  await expect(toggle).toBeVisible();

  await toggle.click();
  await expect(page.locator("html")).toHaveClass(/light/);

  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);

  await page.getByRole("button", { name: /switch to dark/i }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});
