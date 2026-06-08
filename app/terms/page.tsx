import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Terms of Use",
  description:
    "The terms governing use of the Altfred website, including intellectual property, acceptable use, disclaimers, and limitation of liability.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPageLayout title="Terms of Use" lastUpdated="June 8, 2026">
      <h2>Website purpose</h2>
      <p>
        This website is operated by {siteConfig.name} (&quot;Altfred&quot;,
        &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) and provides general
        information about the company, its areas of focus, and how to get in
        touch. It is provided for informational purposes only and does not
        constitute professional advice or a binding offer of services.
      </p>
      <p>
        By accessing or using this website, you agree to these Terms of Use. If
        you do not agree, please do not use the website.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Unless otherwise stated, all content on this website — including text,
        graphics, logos, the &quot;Altfred&quot; name and wordmark, layouts, and
        design — is the property of Altfred or its licensors and is protected by
        applicable intellectual property laws. You may view and download
        content for personal, non-commercial reference, but you may not
        reproduce, distribute, modify, or republish it without our prior written
        permission.
      </p>

      <h2>Acceptable use</h2>
      <p>You agree not to use this website to:</p>
      <ul>
        <li>Violate any applicable law or regulation;</li>
        <li>
          Attempt to gain unauthorized access to the website, its servers, or
          any connected systems or networks;
        </li>
        <li>
          Introduce malicious code, or otherwise interfere with the proper
          operation, security, or availability of the website;
        </li>
        <li>
          Collect or harvest information about other users, or use the website
          in any manner that could damage, disable, or impair it.
        </li>
      </ul>

      <h2>Disclaimer</h2>
      <p>
        This website and its content are provided &quot;as is&quot; and &quot;as
        available&quot; without warranties of any kind, whether express or
        implied, including but not limited to warranties of merchantability,
        fitness for a particular purpose, accuracy, or non-infringement. We do
        not warrant that the website will be uninterrupted, error-free, or free
        of harmful components, or that any information provided is complete or
        current.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Altfred and its officers,
        employees, and affiliates shall not be liable for any indirect,
        incidental, special, consequential, or punitive damages, or any loss of
        profits, data, or goodwill, arising out of or in connection with your
        use of — or inability to use — this website, even if advised of the
        possibility of such damages.
      </p>

      <h2>External links</h2>
      <p>
        This website may contain links to third-party websites or resources that
        are not operated by us. We provide these links for convenience only and
        do not endorse and are not responsible for the content, products, or
        practices of any third-party sites. Accessing third-party websites is at
        your own risk and subject to their terms and policies.
      </p>

      <h2>Governing law</h2>
      <p>
        These Terms of Use are governed by and construed in accordance with the
        laws of [Jurisdiction Placeholder], without regard to its conflict of
        law provisions. Any disputes arising under these terms shall be subject
        to the exclusive jurisdiction of the courts located in [Jurisdiction
        Placeholder].
      </p>

      <h2>Changes to these terms</h2>
      <p>
        We may update these Terms of Use from time to time. Any changes will be
        posted on this page with an updated effective date. Your continued use
        of the website after changes are posted constitutes acceptance of the
        revised terms.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about these Terms of Use, contact us at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPageLayout>
  );
}
