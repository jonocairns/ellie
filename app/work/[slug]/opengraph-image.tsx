import { getCaseStudy, listCaseStudySlugs } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Ellie Earle case study";

export async function generateStaticParams() {
  const slugs = await listCaseStudySlugs();
  return slugs.map((slug) => ({ slug }));
}

type RouteParams = { slug: string };

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const entry = await getCaseStudy(slug);
  if (!entry) {
    return renderOgImage({
      eyebrow: "Case study",
      title: "Ellie Earle — selected work",
    });
  }
  return renderOgImage({
    eyebrow: entry.company || "Case study",
    title: entry.ogTitle?.trim() || entry.title,
    description: entry.ogDescription?.trim() || entry.summary,
    accent: [entry.role, entry.period].filter(Boolean).join(" · ") || undefined,
  });
}
