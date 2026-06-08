import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/marketing/PageHeader";
import { FeatureCard } from "@/components/marketing/FeatureCard";
import { CTASection } from "@/components/marketing/CTASection";
import { buildMetadata } from "@/lib/seo";
import { capabilities } from "@/lib/site";

export const metadata = buildMetadata({
  title: "What We Do",
  description:
    "Altfred designs and operates digital products, automation, applied AI, e-commerce technology, internal platforms, and new ventures.",
  path: "/what-we-do",
});

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader
        eyebrow="What We Do"
        title="From products to platforms to new ventures."
        intro="We design, build, and operate technology across a focused set of areas — each chosen for its practical, long-term value."
      />

      <Section>
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {capabilities.map((capability) => (
              <FeatureCard key={capability.title} feature={capability} detailed />
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Have a project in mind?"
        body="Tell us what you're building. We'll help you turn it into a system that lasts."
      />
    </>
  );
}
