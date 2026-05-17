import { getHomePage } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Ellie Earle — Product Designer";

export default async function OpenGraphImage() {
  const home = await getHomePage();
  return renderOgImage({
    eyebrow: home.eyebrow || "Product Designer",
    title: home.ogTitle?.trim() || home.seoTitle || home.headline,
    description: home.ogDescription?.trim() || home.seoDescription || home.intro,
  });
}
