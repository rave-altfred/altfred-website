import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Altfred handles information in connection with this website, including analytics, cookies, data retention, and your rights.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="June 8, 2026">
      <p>
        This Privacy Policy explains how {siteConfig.name} (&quot;Altfred&quot;,
        &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) handles information
        in connection with this website. We are committed to collecting only
        what is necessary and handling it responsibly.
      </p>

      <h2>Information we collect</h2>
      <p>
        This is primarily an informational website and does not require you to
        create an account. We may handle the following categories of
        information:
      </p>
      <ul>
        <li>
          <strong>Information you provide directly.</strong> If you contact us by
          email, we receive the information you choose to share, such as your
          name, email address, and the content of your message.
        </li>
        <li>
          <strong>Usage and device information.</strong> When you visit the
          website, standard technical information may be processed, such as
          browser type, device type, referring pages, and general (non-precise)
          location derived from your IP address.
        </li>
      </ul>

      <h2>Contact submissions</h2>
      <p>
        When you reach out to us — for example, by emailing{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> — we use
        the information you provide solely to respond to your inquiry and to
        follow up where appropriate. We do not sell this information.
      </p>

      <h2>Analytics data</h2>
      <p>
        We may use privacy-conscious analytics to understand how the website is
        used in aggregate — for example, which pages are most visited. Analytics
        data is used to improve the website&apos;s content and performance and
        is processed in aggregate rather than to identify individuals.
      </p>

      <h2>Cookies</h2>
      <p>
        The website may use a limited number of cookies or similar technologies.
        For details about the categories of cookies and how to control them,
        please see our <a href="/cookies">Cookie Policy</a>.
      </p>

      <h2>Data retention</h2>
      <p>
        We retain personal information only for as long as necessary to fulfil
        the purposes described in this policy, to comply with our legal
        obligations, resolve disputes, and enforce our agreements. Email
        correspondence is retained for a reasonable period to maintain context
        for ongoing or future communication.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on your location, you may have rights regarding your personal
        information, including the right to access, correct, delete, or restrict
        its processing, and to object to certain processing. To exercise any of
        these rights, contact us using the details below. We will respond in
        accordance with applicable law.
      </p>

      <h2>Third-party service providers</h2>
      <p>
        We may rely on trusted third-party providers to operate the website and
        our communications — for example, hosting, content delivery, email, and
        analytics services. These providers process information on our behalf
        and are expected to maintain appropriate safeguards. This website is
        hosted on third-party cloud infrastructure.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        This website is not directed to children, and we do not knowingly
        collect personal information from children.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date.
      </p>

      <h2>Contact</h2>
      <p>
        For questions about this Privacy Policy or your information, contact us
        at <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPageLayout>
  );
}
