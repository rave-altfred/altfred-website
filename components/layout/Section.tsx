import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "default" | "surface" | "ink";

const tones: Record<Tone, string> = {
  default: "bg-canvas text-ink",
  surface: "bg-surface text-ink",
  ink: "bg-ink-strong text-white",
};

/** A page band with consistent vertical rhythm and an optional color tone. */
export function Section({
  tone = "default",
  className,
  children,
  id,
  ariaLabelledby,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  id?: string;
  ariaLabelledby?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={cn("py-20 sm:py-28", tones[tone], className)}
    >
      {children}
    </section>
  );
}
