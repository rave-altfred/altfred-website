import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = buildMetadata({
  title: "Simple Focus Sprint Timer Support",
  description:
    "Help and support for Simple Focus Sprint Timer, a focus sprint timer for the Mac menu bar.",
  path: "/focusbar",
});

export default function FocusBarSupportPage() {
  return (
    <LegalPageLayout title="Simple Focus Sprint Timer Support" lastUpdated="October 19, 2026">
      <p>
        Simple Focus Sprint Timer is a focus sprint timer for the Mac menu bar.
        Pick a sprint, and a small progress bar fills while you work.
      </p>

      <h2>Getting started</h2>
      <ul>
        <li>Click the ring icon in the menu bar and choose a sprint length.</li>
        <li>The progress bar replaces the icon until the sprint ends.</li>
        <li>Choose Stop (⌘S) from the same menu to end a sprint early.</li>
        <li>Settings… (⌘,) lets you change sprint lengths, colours, and confetti.</li>
      </ul>

      <h2>Subscription</h2>
      <p>
        The app is free for 14 days, then $4.99 per month. Manage or cancel your
        subscription in the App Store under your account&apos;s Subscriptions,
        or choose Manage Subscription… from the app&apos;s menu. Use Restore
        Purchases on the subscribe screen after reinstalling or moving to a new
        Mac.
      </p>

      <h2>Contact</h2>
      <p>
        Questions or problems? Email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and we
        will get back to you.
      </p>

      <p>
        <a href="/focusbar/privacy">Privacy Policy</a>
      </p>
    </LegalPageLayout>
  );
}
