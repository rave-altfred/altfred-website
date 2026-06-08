import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-xl py-12 text-center sm:py-16">
          <p className="font-mono text-sm uppercase tracking-[0.12em] text-muted">
            <span aria-hidden className="text-ink">
              &gt;
            </span>{" "}
            Error 404
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Page not found
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            The page you&apos;re looking for doesn&apos;t exist or may have
            moved.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href="/" size="lg">
              Back to home
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact us
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
