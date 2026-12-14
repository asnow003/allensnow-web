import { MetadataRoute } from "next";
import { pages, SITE_URL } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1.0, changeFrequency: "monthly" },
    ...pages.map((p) => ({ url: `${SITE_URL}/${p.slug}`, priority: 0.8, changeFrequency: "monthly" as const })),
  ];
}
