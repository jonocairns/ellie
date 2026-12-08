import type { Metadata } from "next";

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (productionHost) return `https://${productionHost}`;

  const deploymentHost = process.env.VERCEL_URL?.trim();
  if (deploymentHost) return `https://${deploymentHost}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Ellie Earle";

type PageMetadataInput = {
  title: string;
  description: string;
  path?: `/${string}`;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
  /** Hide the page from search engines (e.g. /design-system). */
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path = "/",
  image,
  ogTitle,
  ogDescription,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = new URL(path, SITE_URL);
  const socialTitle = ogTitle?.trim() ? ogTitle : title;
  const socialDescription = ogDescription?.trim() ? ogDescription : description;
  const imageUrl = image ? new URL(image, SITE_URL) : null;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
    description,
    applicationName: SITE_NAME,
    alternates: {
      canonical: url,
    },
    icons: {
      icon: "/icon.svg",
      shortcut: "/icon.svg",
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName: SITE_NAME,
      ...(imageUrl
        ? {
            images: [
              {
                url: imageUrl,
                width: 1200,
                height: 630,
                alt: `${socialTitle} social preview`,
              },
            ],
          }
        : {}),
      locale: "en_NZ",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      ...(imageUrl ? { images: [imageUrl] } : {}),
    },
  };
}

export const defaultMetadata = pageMetadata({
  title: "Ellie Earle | Product Designer",
  description:
    "Portfolio shell for Ellie Earle, a product designer focused on thoughtful, human-centred digital experiences.",
});
