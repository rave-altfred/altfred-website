import { Hero } from "@/components/marketing/Hero";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { FeatureCard } from "@/components/marketing/FeatureCard";
import { CTASection } from "@/components/marketing/CTASection";
import { buildMetadata } from "@/lib/seo";
import { focusAreas, principles, introParagraphs } from "@/lib/site";

export const metadata = buildMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Introduction */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Who we are"
                title="A technology company built for the long term."
              />
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7 lg:pt-1">
              {introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Areas of Focus */}
      <Section tone="surface" id="focus" ariaLabelledby="focus-heading">
        <Container>
          <SectionHeader
            id="focus-heading"
            eyebrow="Areas of Focus"
            title="Where we apply technology."
            intro="Five areas where we build, automate, and operate — chosen for their practical, long-term value."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} />
            ))}
          </div>
        </Container>
      </Section>

      {/* Principles */}
      <Section ariaLabelledby="principles-heading">
        <Container>
          <SectionHeader
            id="principles-heading"
            eyebrow="Principles"
            title="How we think."
          />
          <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <div key={principle.title} className="border-t border-hairline pt-5">
                <span className="font-mono text-sm text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection />
    </>
  );
}
