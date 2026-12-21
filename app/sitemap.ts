import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.url,
      lastModified: "2026-12-21",
      changeFrequency: "weekly",
      priority: 1,
      images: [`${site.url}/images/bridal-necklace-set-flora-jewels.jpg`, `${site.url}/images/kundan-choker-necklace-indore.jpg`],
    },
  ];
}
