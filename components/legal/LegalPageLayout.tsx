import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

/**
 * Shared shell for legal documents. Renders the mandated review disclaimer and
 * applies the lightweight `.legal-prose` typography to its children.
 */
export function LegalPageLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.15em] text-muted">
            Legal
          </p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {title}
          </h1>
          <p className="mt-3 text-sm text-muted">Last updated: {lastUpdated}</p>

          <div
            role="note"
            className="mt-8 rounded-xl border border-lime-strong/40 bg-lime/10 px-5 py-4 text-sm leading-relaxed text-ink"
          >
            This document is provided as a general template and should be
            reviewed by qualified legal counsel before publication.
          </div>

          <div className="legal-prose mt-8">{children}</div>
        </div>
      </Container>
    </Section>
  );
}
