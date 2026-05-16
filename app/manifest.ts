import type { MetadataRoute } from "next";

import { SITE_NAME, SITE_URL } from "@/lib/metadata";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} Portfolio`,
    short_name: SITE_NAME,
    description:
      "Product design portfolio for Ellie Earle, focused on UX systems, design practice, and clear product journeys.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f8f4ec",
    theme_color: "#173f3d",
    icons: [
      {
        src: `${SITE_URL}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
