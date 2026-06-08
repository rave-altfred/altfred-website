import { cn } from "@/lib/cn";

/**
 * Inline, two-tone recreation of the Altfred wordmark (">Alt fred_") in the
 * monospace brand face. Rendering it as live text keeps it crisp at any size
 * and theme-able, and exposes a single accessible label to screen readers.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Altfred"
      className={cn(
        "inline-flex select-none items-stretch overflow-hidden rounded-[8px] font-mono text-[18px] font-semibold leading-none tracking-tight",
        className,
      )}
    >
      <span aria-hidden className="flex items-center bg-lime px-1.5 py-[7px] text-ink">
        &gt;Alt
      </span>
      <span aria-hidden className="flex items-center bg-ink px-1.5 py-[7px] text-white">
        fred_
      </span>
    </span>
  );
}
