import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Simple Focus Sprint Timer Privacy Policy",
  description:
    "Simple Focus Sprint Timer does not collect, store, or share any personal data.",
  path: "/focusbar/privacy",
});

export default function FocusBarPrivacyPage() {
  return (
    <LegalPageLayout
      title="Simple Focus Sprint Timer Privacy Policy"
      lastUpdated="November 16, 2026"
    >
      <p>
        Simple Focus Sprint Timer (&quot;the app&quot;) does not collect,
        store, or share any personal data.
      </p>

      <h2>No accounts, no analytics, no tracking</h2>
      <p>
        The app has no servers and sends nothing over the network. It has no
        accounts, analytics, advertising, or tracking of any kind.
      </p>

      <h2>Settings stay on your Mac</h2>
      <p>
        Your sprint lengths, colours, confetti, and display settings are saved
        locally in macOS preferences and never leave your device.
      </p>

      <h2>The sprint report stays on your Mac</h2>
      <p>
        During a sprint the app notes which app is in front and whether the
        keyboard or mouse is in use, to show where the sprint&apos;s time went
        when it ends. This is kept in memory only: it is never written to disk
        or sent anywhere, and it is gone when the app quits. You can turn the
        report off in Settings.
      </p>

      <h2>Subscriptions are handled by Apple</h2>
      <p>
        Purchases, free trials, and renewals are processed by the App Store.
        The app only asks the App Store whether your subscription is active; it
        never sees your payment details or Apple Account information.
      </p>

      <h2>Contact</h2>
      <p>
        If you have questions, contact us at{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
      </p>
    </LegalPageLayout>
  );
}
