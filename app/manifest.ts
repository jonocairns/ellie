import type { MetadataRoute } from "next";

import { SITE_NAME, SITE_URL } from "@/lib/metadata";
import { roleHex } from "@/tokens/build";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} Portfolio`,
    short_name: SITE_NAME,
    description:
      "Product design portfolio for Ellie Earle, focused on UX systems, design practice, and clear product journeys.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: roleHex("background", "light"),
    theme_color: roleHex("primary", "light"),
    icons: [
      {
        src: `${SITE_URL}/icon.svg`,
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: `${SITE_URL}/apple-icon`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
