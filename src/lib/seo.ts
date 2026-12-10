import type { Metadata } from "next";
import { site } from "@/config/site";

/**
 * Métadonnées SEO d'une page : titre, description, URL canonique,
 * Open Graph et carte Twitter cohérents.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${site.name}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} · ${site.tagline}` };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
