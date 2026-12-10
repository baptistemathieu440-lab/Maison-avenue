import type { MetadataRoute } from "next";
import { products } from "@/content/products";
import { absoluteUrl } from "@/config/site";

/** Sitemap XML généré à la compilation à partir du catalogue. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/boutique", priority: 0.9, freq: "weekly" },
    { path: "/professionnels", priority: 0.8, freq: "monthly" },
    { path: "/particuliers", priority: 0.8, freq: "monthly" },
    { path: "/produits-numeriques", priority: 0.8, freq: "weekly" },
    { path: "/portfolio", priority: 0.7, freq: "monthly" },
    { path: "/comment-ca-marche", priority: 0.5, freq: "yearly" },
    { path: "/trouver-mon-offre", priority: 0.6, freq: "monthly" },
    { path: "/a-propos", priority: 0.5, freq: "yearly" },
    { path: "/faq", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
    { path: "/cgv", priority: 0.2, freq: "yearly" },
    { path: "/licences", priority: 0.2, freq: "yearly" },
    { path: "/mentions-legales", priority: 0.1, freq: "yearly" },
    { path: "/confidentialite", priority: 0.1, freq: "yearly" },
    { path: "/cookies", priority: 0.1, freq: "yearly" },
  ];

  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), changeFrequency: p.freq, priority: p.priority })),
    ...products.map((p) => ({
      url: absoluteUrl(`/boutique/${p.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
