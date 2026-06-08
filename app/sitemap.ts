import type { MetadataRoute } from "next";
import { mainNav, legalNav } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const main = mainNav.map((item) => ({
    url: absoluteUrl(item.href),
    lastModified,
    changeFrequency: "monthly" as const,
    priority: item.href === "/" ? 1 : 0.8,
  }));

  const legal = legalNav.map((item) => ({
    url: absoluteUrl(item.href),
    lastModified,
    changeFrequency: "yearly" as const,
    priority: 0.3,
  }));

  return [...main, ...legal];
}
