import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/marketing/PageHeader";
import { Button } from "@/components/ui/Button";
import { buildMetadata } from "@/lib/seo";
import { siteConfig, socialLinks } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Get in touch with Altfred by email at ${siteConfig.email}.`,
  path: "/contact",
});

const cardHeading = "font-mono text-xs uppercase tracking-[0.15em] text-muted";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Get in touch."
        intro="Whether you're exploring a project, a partnership, or simply have a question about what we do — we'd be glad to hear from you."
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  The best way to reach Altfred is by email. We read every
                  message and aim to respond promptly.
                </p>
                <p>
                  Please include a short description of what you&apos;re working
                  on and how we can help. The more context you share, the more
                  useful our reply will be.
                </p>
              </div>
              <div className="mt-8">
                <Button href={`mailto:${siteConfig.email}`} size="lg">
                  Email {siteConfig.email}
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
                <h2 className={cardHeading}>Direct</h2>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="mt-3 block font-mono text-lg text-ink underline decoration-lime-strong decoration-2 underline-offset-4 transition-colors hover:text-ink-strong"
                >
                  {siteConfig.email}
                </a>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  For general inquiries, partnerships, and project discussions.
                </p>

                <h2 className={`${cardHeading} mt-8`}>Connect</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {socialLinks.map((social) => (
                    <li key={social.href}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex rounded-full border border-hairline bg-canvas px-4 py-2 text-sm text-ink transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
