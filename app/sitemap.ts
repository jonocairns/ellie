import type { MetadataRoute } from "next";

import { getCaseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/metadata";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const caseStudies = await getCaseStudies();
  const launchRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/work`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const caseStudyRoutes = caseStudies
    .filter((entry) => entry.featured)
    .map((entry) => ({
      url: `${SITE_URL}/work/${entry.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));

  return [...launchRoutes, ...caseStudyRoutes];
}
