import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "accent" | "outline" | "outlineInvert";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white hover:bg-ink-strong focus-visible:outline-ink",
  accent: "bg-lime text-ink hover:bg-lime-strong focus-visible:outline-ink",
  outline:
    "border border-hairline text-ink hover:border-ink hover:bg-surface focus-visible:outline-ink",
  outlineInvert:
    "border border-white/25 text-white hover:bg-white/10 focus-visible:outline-white",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

type ButtonProps = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  "aria-label"?: string;
};

/**
 * Shared call-to-action. Renders a Next <Link> for internal hrefs, a safe
 * external <a> for absolute URLs, or a <button> when no href is given.
 */
export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  onClick,
  ...aria
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick}
          {...aria}
        >
          {children}
        </a>
      );
    }
    if (!href.startsWith("/") && !href.startsWith("#")) {
      // mailto:, tel:, etc.
      return (
        <a href={href} className={classes} onClick={onClick} {...aria}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick} {...aria}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...aria}>
      {children}
    </button>
  );
}
