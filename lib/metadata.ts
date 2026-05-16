import type { Metadata } from "next";

const siteUrl = "https://earle.co.nz";
const siteName = "Ellie Earle";

type PageMetadataInput = {
  title: string;
  description: string;
  path?: `/${string}`;
  image?: string;
  ogTitle?: string;
  ogDescription?: string;
};

export function pageMetadata({
  title,
  description,
  path = "/",
  image = "/og/home.png",
  ogTitle,
  ogDescription,
}: PageMetadataInput): Metadata {
  const url = new URL(path, siteUrl);
  const imageUrl = new URL(image, siteUrl);
  const socialTitle = ogTitle?.trim() ? ogTitle : title;
  const socialDescription = ogDescription?.trim() ? ogDescription : description;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: socialTitle,
      description: socialDescription,
      url,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${socialTitle} social preview`,
        },
      ],
      locale: "en_NZ",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [imageUrl],
    },
  };
}

export const defaultMetadata = pageMetadata({
  title: "Ellie Earle | Product Designer",
  description:
    "Portfolio shell for Ellie Earle, a product designer focused on thoughtful, human-centred digital experiences.",
});
