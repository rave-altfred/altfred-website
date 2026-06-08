import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/marketing/PageHeader";
import { SectionHeader } from "@/components/marketing/SectionHeader";
import { CTASection } from "@/components/marketing/CTASection";
import { buildMetadata } from "@/lib/seo";
import { convictions } from "@/lib/site";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Altfred is a technology company focused on building and operating technology-enabled businesses with practical execution and long-term value.",
  path: "/about",
});

const pillars = [
  {
    title: "Approach to technology",
    body: "We choose technology for what it accomplishes, not for novelty. We prefer proven tools, clear architecture, and systems that are simple enough to operate reliably for years.",
  },
  {
    title: "Philosophy",
    body: "We value focus and restraint. The best solution is usually the simplest one that fully solves the problem and can be maintained without friction.",
  },
  {
    title: "Long-term vision",
    body: "We build for sustainability. Each product and venture is intended to stand on its own and create measurable value well beyond its launch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Building technology that lasts."
        intro="Altfred is a technology company focused on building and operating technology-enabled businesses — with an emphasis on practical execution and durable, long-term value."
      />

      {/* Mission */}
      <Section ariaLabelledby="mission-heading">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionHeader
                id="mission-heading"
                eyebrow="Mission"
                title="Technology in service of real outcomes."
              />
            </div>
            <div className="space-y-5 text-lg leading-relaxed text-muted lg:col-span-7 lg:pt-1">
              <p>
                Altfred exists to build and operate digital businesses that
                solve real problems. We bring together software engineering,
                automation, and applied AI to create products and systems that
                work reliably and improve over time.
              </p>
              <p>
                We are deliberately broad in what we build and disciplined in
                how we build it. Individual ventures and products will change;
                our standard for practical, durable technology does not.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Convictions */}
      <Section tone="surface" ariaLabelledby="beliefs-heading">
        <Container>
          <SectionHeader
            id="beliefs-heading"
            eyebrow="What we believe"
            title="A few convictions guide our work."
          />
          <ul className="mt-10 divide-y divide-hairline overflow-hidden rounded-2xl border border-hairline bg-canvas">
            {convictions.map((conviction) => (
              <li key={conviction} className="flex items-start gap-4 px-6 py-5">
                <span
                  aria-hidden
                  className="mt-1.5 h-2.5 w-2.5 flex-none rounded-sm bg-lime ring-1 ring-inset ring-lime-strong/50"
                />
                <p className="text-base font-medium leading-relaxed text-ink">
                  {conviction}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Pillars */}
      <Section ariaLabelledby="approach-heading">
        <Container>
          <SectionHeader
            id="approach-heading"
            eyebrow="How we operate"
            title="Approach, philosophy, and vision."
          />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title} className="border-t-2 border-ink pt-5">
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CTASection
        title="Want to work with us?"
        body="If you're building something that needs durable technology, we'd be glad to talk."
      />
    </>
  );
}
