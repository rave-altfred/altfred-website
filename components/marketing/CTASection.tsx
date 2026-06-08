import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

/** Reusable closing band inviting visitors to get in touch. */
export function CTASection({
  title = "Let's build something durable.",
  body = "Tell us about the problem you're solving. We'll help you turn it into a system that creates value for the long term.",
  primaryHref = "/contact",
  primaryLabel = "Get In Touch",
}: {
  title?: string;
  body?: string;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <Section tone="default">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-ink-strong px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-dotgrid opacity-[0.07]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime/20 blur-3xl"
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted-invert">
              {body}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Button href={primaryHref} variant="accent" size="lg">
                {primaryLabel}
              </Button>
              <Button
                href={`mailto:${siteConfig.email}`}
                variant="outlineInvert"
                size="lg"
              >
                Email us
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
