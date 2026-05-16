import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const siteSettings = JSON.parse(
  readFileSync("content/settings/site/index.json", "utf8"),
) as {
  contactEmail?: string;
  linkedInUrl?: string;
  cvPath?: string;
};

const routes = [
  {
    path: "/",
    heading: "Ideas shaped by curiosity",
    title: "Ellie Earle | Product Designer",
    description: /Portfolio of Ellie Earle/i,
    canonical: "https://earle.co.nz",
    ogTitle: "Ellie Earle | Product Designer",
    ogImage: "https://earle.co.nz/og/home.png",
  },
  {
    path: "/work",
    heading: "Selected work",
    title: "Selected work | Ellie Earle",
    description: /Featured product design case studies/i,
    canonical: "https://earle.co.nz/work",
    ogTitle: "Selected work | Ellie Earle",
    ogImage: "https://earle.co.nz/og/work.png",
  },
  {
    path: "/about",
    heading: "About Ellie",
    title: "About | Ellie Earle",
    description: /Meet Ellie Earle/i,
    canonical: "https://earle.co.nz/about",
    ogTitle: "About Ellie Earle",
    ogImage: "https://earle.co.nz/og/about.png",
  },
];

const caseStudyRoutes = [
  {
    path: "/work/house-of-travel",
    heading: "House of Travel",
    title: "House of Travel | Ellie Earle case study",
    description: /Designing UX practice/i,
    canonical: "https://earle.co.nz/work/house-of-travel",
    ogTitle: "House of Travel UX practice and design systems",
    ogImage: "https://earle.co.nz/og/house-of-travel.png",
  },
  {
    path: "/work/southern-cross",
    heading: "Southern Cross Health Insurance",
    title: "Southern Cross Health Insurance | Ellie Earle case study",
    description: /Designing member-facing insurance flows/i,
    canonical: "https://earle.co.nz/work/southern-cross",
    ogTitle: "Southern Cross insurance UX case study",
    ogImage: "https://earle.co.nz/og/southern-cross.png",
  },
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

for (const route of [...routes, ...caseStudyRoutes]) {
  test(`${route.path} exposes complete launch metadata`, async ({ page }) => {
    await page.goto(route.path);

    await expect(page).toHaveTitle(route.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      route.description,
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      route.canonical,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      route.ogTitle,
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      route.canonical,
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content",
      route.ogImage,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('meta[name="twitter:title"]')).toHaveAttribute(
      "content",
      route.ogTitle,
    );
    await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
      "content",
      route.ogImage,
    );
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

test("sitemap and robots expose launch routes and block admin routes", async ({
  request,
}) => {
  const sitemapResponse = await request.get("/sitemap.xml");
  expect(sitemapResponse?.ok()).toBe(true);
  const sitemapXml = await sitemapResponse.text();
  expect(sitemapXml).toContain("https://earle.co.nz/work/house-of-travel");
  expect(sitemapXml).toContain("https://earle.co.nz/work/southern-cross");

  const robotsResponse = await request.get("/robots.txt");
  expect(robotsResponse?.ok()).toBe(true);
  const robotsTxt = await robotsResponse.text();
  expect(robotsTxt).toContain("Sitemap: https://earle.co.nz/sitemap.xml");
  expect(robotsTxt).toContain("Disallow: /keystatic");
});

test("custom 404 links users back to public routes", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);

  await expect(page.getByRole("heading", { name: /page has moved/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /view selected work/i })).toHaveAttribute(
    "href",
    "/work",
  );
  await expect(page.getByRole("link", { name: /about ellie/i })).toHaveAttribute(
    "href",
    "/about",
  );
});

test("launch route internal links do not dead-end", async ({ page, request }) => {
  const paths = [
    "/",
    "/work",
    "/work/house-of-travel",
    "/work/southern-cross",
    "/about",
  ];
  const internalHrefs = new Set<string>();

  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page
      .locator("a[href]")
      .evaluateAll((links) =>
        links
          .map((link) => link.getAttribute("href") ?? "")
          .filter((href) => href.startsWith("/") && !href.startsWith("//")),
      );
    for (const href of hrefs) {
      internalHrefs.add(href.split("#")[0] || "/");
    }
  }

  for (const href of internalHrefs) {
    const response = await request.get(href);
    expect(response.status(), `${href} should resolve`).toBeLessThan(400);
  }
});

test("/about renders fuller about content, contact links, and available CV", async ({
  page,
}) => {
  await page.goto("/about");

  await expect(page.getByText(/product-led teams across SaaS/i)).toBeVisible();
  await expect(page.getByText(/Designing the structure behind clearer/i)).toBeVisible();
  await expect(page.getByText(/Design systems and UX foundations/i)).toBeVisible();
  await expect(
    page.getByText(/Talk to Ellie about product design roles/i),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /curious by default/i, level: 3 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /systems-minded/i, level: 3 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /generously human/i, level: 3 }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("link", { name: new RegExp(siteSettings.contactEmail ?? "") })
      .first(),
  ).toHaveAttribute("href", `mailto:${siteSettings.contactEmail}`);
  await expect(
    page.getByRole("link", { name: /linkedin profile/i }).first(),
  ).toHaveAttribute("href", siteSettings.linkedInUrl ?? "");

  const cvPath = siteSettings.cvPath?.trim();
  if (cvPath) {
    await expect(page.getByRole("link", { name: /download cv pdf/i })).toHaveAttribute(
      "href",
      cvPath,
    );
  } else {
    await expect(page.getByRole("link", { name: /download cv/i })).toHaveCount(0);
  }
});

for (const route of caseStudyRoutes) {
  test(`${route.path} renders CMS case study shell`, async ({ page }) => {
    await page.goto(route.path);

    await expect(page.getByRole("banner")).toBeVisible();
    await expect(page.getByRole("main")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: route.heading, level: 1 }),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: /all work/i })).toBeVisible();
  });
}

test("/work/house-of-travel renders full case study content and artifacts", async ({
  page,
}) => {
  await page.goto("/work/house-of-travel");

  await expect(
    page.getByRole("heading", { name: /establishing ux practice/i, level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /building reusable design systems/i, level: 2 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /shipping tripbuilder checkout api/i, level: 2 }),
  ).toBeVisible();
  await expect(page.getByAltText(/ux decision flowchart/i)).toBeVisible();
  await expect(page.getByAltText(/design system preview/i)).toBeVisible();
  await expect(page.getByAltText(/tripbuilder checkout flow screens/i)).toBeVisible();
  await expect(
    page.getByRole("link", { name: /next case study: southern cross/i }),
  ).toBeVisible();
});

test("/work/southern-cross renders full case study content and artifacts", async ({
  page,
}) => {
  await page.goto("/work/southern-cross");

  await expect(
    page.getByRole("heading", {
      name: /procedure checker made policy answers searchable/i,
      level: 2,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: /manage my cover reduced friction/i,
      level: 2,
    }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: /contextual help shortened the route to support/i,
      level: 2,
    }),
  ).toBeVisible();
  await expect(page.getByText(/4,000\+ searches/i)).toBeVisible();
  await expect(page.getByAltText(/procedure checker screens/i)).toBeVisible();
  await expect(page.getByAltText(/manage my cover policy comparison/i)).toBeVisible();
  await expect(page.getByAltText(/click to contact flow/i)).toBeVisible();
  await expect(
    page.getByRole("link", { name: /previous case study: house of travel/i }),
  ).toBeVisible();
});

test("mobile navigation drawer is keyboard operable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: /open navigation menu/i });
  await expect(trigger).toBeVisible();

  await trigger.focus();
  await expect(trigger).toBeFocused();
  await page.keyboard.press("Enter");

  const dialog = page.getByRole("dialog", { name: /navigate/i });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: /work/i })).toBeVisible();
  await expect(dialog.getByRole("link", { name: /about/i })).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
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
