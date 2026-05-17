import { getAboutPage } from "@/lib/content";
import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "About Ellie Earle";

export default async function OpenGraphImage() {
  const about = await getAboutPage();
  return renderOgImage({
    eyebrow: about.eyebrow || "About",
    title: about.ogTitle?.trim() || about.title,
    description: about.ogDescription?.trim() || about.intro,
  });
}
