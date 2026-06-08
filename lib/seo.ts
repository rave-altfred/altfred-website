import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

/** Build an absolute URL for a given path (path should start with "/"). */
export function absoluteUrl(path = "/"): string {
  if (path === "/") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? "" : "/"}${path}`;
}

type BuildMetadataArgs = {
  /** Page title without the brand suffix; omit on the home page. */
  title?: string;
  description?: string;
  /** Pathname starting with "/", used for the canonical + Open Graph URL. */
  path?: string;
};

/**
 * Compose per-page metadata consistently. The root layout supplies the title
 * template ("%s — Altfred"), default title, metadataBase, and the shared OG
 * image (via the app/opengraph-image file convention), so pages only provide
 * their title, description, and canonical path.
 */
export function buildMetadata({
  title,
  description = siteConfig.description,
  path = "/",
}: BuildMetadataArgs = {}): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.defaultTitle;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url,
      title: fullTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}
