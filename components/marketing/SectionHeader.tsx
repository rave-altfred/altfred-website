import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow + heading (h2) + optional intro, used for in-page sections. */
export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  id?: string;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn("max-w-2xl", centered && "mx-auto text-center", className)}>
      {eyebrow && (
        <p
          className={cn(
            "flex items-center gap-2 font-mono text-sm uppercase tracking-[0.12em] text-muted",
            centered && "justify-center",
          )}
        >
          <span aria-hidden className="text-ink">
            &gt;
          </span>
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className="mt-4 text-balance text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>
      )}
    </div>
  );
}
