import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "How the Altfred website uses cookies — essential, analytics, and preference cookies — and how to control them in your browser.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPageLayout title="Cookie Policy" lastUpdated="June 8, 2026">
      <p>
        This Cookie Policy explains how {siteConfig.name} uses cookies and
        similar technologies on this website. Cookies are small text files
        stored on your device that help websites function and provide
        information about how they are used.
      </p>

      <h2>Essential cookies</h2>
      <p>
        Essential cookies are necessary for the website to function correctly —
        for example, to maintain security and remember basic technical settings
        during your visit. Because the website cannot operate properly without
        them, these cookies do not require consent and cannot be switched off
        through our preferences.
      </p>

      <h2>Analytics cookies</h2>
      <p>
        Analytics cookies help us understand how visitors interact with the
        website in aggregate, such as which pages are viewed most often. This
        information is used to improve content and performance. Where required,
        analytics cookies are only set after you provide consent.
      </p>

      <h2>Preference cookies</h2>
      <p>
        Preference cookies allow the website to remember choices you make to
        provide a more consistent experience. These are optional and used only
        to enhance usability.
      </p>

      <h2>Managing cookies in your browser</h2>
      <p>
        You can control and delete cookies through your browser settings. Most
        browsers allow you to block or remove cookies, and to be notified before
        a cookie is stored. Please note that disabling certain cookies may
        affect the functionality of this and other websites. Refer to your
        browser&apos;s help documentation for specific instructions.
      </p>

      <h2>Consent considerations</h2>
      <p>
        Where required by applicable law, we will request your consent before
        setting non-essential cookies, and you will be able to withdraw or
        change your consent at any time. Essential cookies are exempt from
        consent because they are strictly necessary for the website to operate.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this Cookie Policy to reflect changes in technology, law,
        or how we operate the website. Updates will be posted on this page with
        a revised effective date.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions about our use of cookies, contact us at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPageLayout>
  );
}
