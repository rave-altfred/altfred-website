/**
 * Single source of truth for site content and structure.
 *
 * Centralizing copy, navigation, and structured data here keeps components
 * presentational and makes the site easy to maintain as the company evolves —
 * without touching markup.
 */

const rawUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://altfred.com";

export const siteConfig = {
  name: "Altfred",
  /** Absolute site origin, no trailing slash. Drives canonical URLs + SEO. */
  url: rawUrl.replace(/\/+$/, ""),
  defaultTitle: "Altfred — Building and Operating Digital Businesses",
  description:
    "Altfred creates software products, automation systems, AI-powered solutions, and technology-driven ventures focused on practical results.",
  /** Short company description used in the footer and structured data. */
  companyDescription:
    "Altfred builds and operates technology-driven businesses, software products, and automation systems.",
  email: "info@altfred.com",
  locale: "en_US",
} as const;

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "What We Do", href: "/what-we-do" },
  { label: "Contact", href: "/contact" },
];

export const legalNav: NavItem[] = [
  { label: "Terms of Use", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
];

export type SocialLink = { label: string; href: string };

/** Placeholder social profiles — update with real handles before launch. */
export const socialLinks: SocialLink[] = [
  { label: "X", href: "https://x.com/altfred" },
];

/** Names of the line icons available in components/ui/Icon.tsx. */
export type IconName =
  | "code"
  | "automation"
  | "ai"
  | "commerce"
  | "venture"
  | "platform"
  | "product";

export type Feature = {
  title: string;
  description: string;
  icon: IconName;
  /** Longer copy used on detail pages (What We Do). */
  detail?: string;
};

export const hero = {
  headline: "Building and Operating Digital Businesses",
  subheadline:
    "Altfred creates software products, automation systems, and technology-driven ventures focused on solving real-world problems.",
} as const;

/** Home introduction — technology, automation, AI, digital products, long-term execution. */
export const introParagraphs: string[] = [
  "Altfred is a technology company that builds, launches, and operates digital businesses. We combine software, automation, and applied AI to turn practical ideas into systems that run reliably over the long term.",
  "Rather than chasing trends, we focus on durable execution: useful digital products, automation that removes repetitive work, and ventures built to create measurable value year after year.",
];

/** Home — Areas of Focus. */
export const focusAreas: Feature[] = [
  {
    title: "Software Products",
    description: "Building useful software and digital platforms.",
    icon: "code",
  },
  {
    title: "Automation Systems",
    description: "Reducing manual work through technology.",
    icon: "automation",
  },
  {
    title: "Artificial Intelligence",
    description: "Applying AI where it creates practical value.",
    icon: "ai",
  },
  {
    title: "E-Commerce",
    description: "Supporting technology-enabled commerce initiatives.",
    icon: "commerce",
  },
  {
    title: "Digital Ventures",
    description: "Launching and operating long-term digital businesses.",
    icon: "venture",
  },
];

export type Principle = { title: string; description: string };

/** Home — Company principles. */
export const principles: Principle[] = [
  {
    title: "Practical over theoretical",
    description: "We favor working systems and real execution over abstraction.",
  },
  {
    title: "Long-term thinking",
    description: "We build for durability rather than short-lived trends.",
  },
  {
    title: "Continuous improvement",
    description: "We refine our products and processes steadily over time.",
  },
  {
    title: "Technology with purpose",
    description: "We apply technology only where it creates real value.",
  },
  {
    title: "Simplicity and focus",
    description: "We keep systems and decisions as simple as they can be.",
  },
];

/** What We Do — detailed capabilities. */
export const capabilities: Feature[] = [
  {
    title: "Digital Products",
    description: "Designing and operating software products.",
    icon: "product",
    detail:
      "We design, build, and operate software products end to end — from first concept through long-term maintenance. The focus is on products that are genuinely useful, dependable, and able to evolve as needs change.",
  },
  {
    title: "Automation",
    description: "Creating systems that improve efficiency.",
    icon: "automation",
    detail:
      "We identify repetitive, manual, and error-prone work and replace it with reliable automated systems. The result is consistent execution, fewer mistakes, and time returned to higher-value work.",
  },
  {
    title: "Artificial Intelligence",
    description: "Building practical AI-enhanced solutions.",
    icon: "ai",
    detail:
      "We apply AI where it measurably improves a product or process, rather than for its own sake — practical, well-scoped solutions that integrate cleanly into real workflows.",
  },
  {
    title: "E-Commerce Technology",
    description: "Supporting online commerce initiatives.",
    icon: "commerce",
    detail:
      "We support online commerce with the systems behind it: storefront technology, integrations, and the operational tooling that keeps commerce running smoothly.",
  },
  {
    title: "Internal Platforms",
    description: "Developing technology used within businesses and operations.",
    icon: "platform",
    detail:
      "We build the internal tools and platforms that businesses rely on day to day. These systems standardize operations, reduce overhead, and make teams more effective.",
  },
  {
    title: "New Ventures",
    description: "Exploring opportunities for future products and businesses.",
    icon: "venture",
    detail:
      "We explore and develop new digital businesses for the long term. Each venture is approached with the same emphasis on practical technology, sustainability, and measurable value.",
  },
];

/** About — guiding convictions (used as a highlighted list). */
export const convictions: string[] = [
  "Technology should solve real problems.",
  "Automation should eliminate repetitive work.",
  "AI should be useful rather than fashionable.",
  "Products should create measurable value.",
  "Businesses should be built for sustainability.",
];
