import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";

/** Header band for interior pages: eyebrow + page title (h1) + optional intro. */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-hairline bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-dotgrid opacity-50 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_70%)]"
      />
      <Container className="relative">
        <div className="max-w-3xl py-16 sm:py-20 lg:py-24">
          <p className="flex items-center gap-2 font-mono text-sm uppercase tracking-[0.12em] text-muted">
            <span aria-hidden className="text-ink">
              &gt;
            </span>
            {eyebrow}
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
