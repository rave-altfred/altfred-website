import type { ReactNode } from "react";
import type { IconName } from "@/lib/site";

/**
 * Minimal, consistent line icons (24×24, 1.5px stroke, currentColor).
 * Keyed by IconName so content in lib/site.ts stays self-describing.
 */
const paths: Record<IconName, ReactNode> = {
  code: (
    <>
      <path d="M8.5 8.5 5 12l3.5 3.5" />
      <path d="M15.5 8.5 19 12l-3.5 3.5" />
    </>
  ),
  automation: (
    <>
      <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3L20 9" />
      <path d="M20 4.5V9h-4.5" />
      <path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3L4 15" />
      <path d="M4 19.5V15h4.5" />
    </>
  ),
  ai: (
    <>
      <path d="M12 4.5 13.4 9.6 18.5 11 13.4 12.4 12 17.5 10.6 12.4 5.5 11 10.6 9.6z" />
      <path d="M18.5 5v2.4" />
      <path d="M19.7 6.2h-2.4" />
    </>
  ),
  commerce: (
    <>
      <path d="M6.4 8h11.2l-.8 10.4a1.4 1.4 0 0 1-1.4 1.3H8.6a1.4 1.4 0 0 1-1.4-1.3z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>
  ),
  venture: (
    <>
      <path d="M4 15.5 10 9.5l3.5 3.5L20.5 6" />
      <path d="M15 6h5.5v5.5" />
    </>
  ),
  platform: (
    <>
      <path d="M12 4 20 8.5 12 13 4 8.5z" />
      <path d="M4 13.2l8 4.5 8-4.5" />
    </>
  ),
  product: (
    <>
      <rect x="4" y="5" width="16" height="14" rx="2.2" />
      <path d="M4 9.3h16" />
      <path d="M6.8 7.1h.01" />
    </>
  ),
};

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
