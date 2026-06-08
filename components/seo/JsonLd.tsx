import { siteConfig, socialLinks } from "@/lib/site";

/** Emits Organization structured data (JSON-LD) for search engines. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    logo: `${siteConfig.url}/altfred-logo.png`,
    sameAs: socialLinks.map((s) => s.href),
  };

  return (
    <script
      type="application/ld+json"
      // Static, controlled content — safe to serialize inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
