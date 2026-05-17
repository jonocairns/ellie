import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og-image";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Selected work — Ellie Earle";

export default async function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Selected work",
    title: "Case studies across UX practice, design systems & services",
    description:
      "Recent product design work for House of Travel, Southern Cross, Be Intent — and earlier multidisciplinary projects.",
  });
}
