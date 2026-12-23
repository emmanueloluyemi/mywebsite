import type { Metadata } from "next";
import Link from "next/link";
import StudioShell from "@/components/StudioShell";
import { CONTACT_EMAIL, OG_IMAGE_URL, SITE_NAME, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How DIGIT STUDIO collects, uses and protects information submitted through the website enquiry form and email correspondence.",
  alternates: {
    canonical: canonicalUrl("/privacy"),
  },
  openGraph: {
    url: canonicalUrl("/privacy"),
    title: "Privacy Policy | DIGIT STUDIO",
    description:
      "How DIGIT STUDIO handles enquiry form submissions, contact preferences and website analytics.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | DIGIT STUDIO",
    description:
      "How DIGIT STUDIO handles enquiry form submissions, contact preferences and website analytics.",
    images: [OG_IMAGE_URL],
  },
};

export default function PrivacyPage() {
  return (
    <StudioShell>
      <section className="bg-navy text-paper py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Legal &amp; Privacy
          </p>
          <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.06] tracking-[-0.025em]">
            Privacy Policy
          </h1>
          <p className="mt-5 text-base leading-relaxed text-paper/75">
            Last updated: 23 December 2026
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-6 text-base leading-relaxed text-navy/85 md:px-10">
          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">Who operates this website</h2>
            <p className="mt-3">
              This website is operated by DIGIT STUDIO, an independent digital solutions studio founded by Emmanuel Oluyemi. You can reach me at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-navy underline decoration-orange underline-offset-4 hover:text-orange"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">Information you submit</h2>
            <p className="mt-3">
              When you send an enquiry through the contact form, the details you provide may include your full name, business name (optional), email address, website or social media link (optional), preferred contact method, WhatsApp number (only if you choose WhatsApp message), and your message.
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">How submitted information is used</h2>
            <p className="mt-3">
              Submitted details are used solely to review your enquiry, respond through your chosen contact method (email reply or WhatsApp message), and discuss potential work if you wish to proceed. Your information is never sold, rented or added to automated marketing lists without your consent.
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">Form processing</h2>
            <p className="mt-3">
              Enquiry form submissions are transmitted securely via Formspree to deliver your message to my inbox. Please never include passwords, payment card details or sensitive personal credentials inside an enquiry message.
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">Analytics and cookies</h2>
            <p className="mt-3">
              This website does not run intrusive advertising trackers. Where privacy-first analytics (such as Cloudflare Web Analytics) are enabled, only aggregated, non-personally identifiable usage metrics are collected to help understand site performance.
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <h2 className="font-display text-2xl text-navy">Your choices and data requests</h2>
            <p className="mt-3">
              If you would like a copy of enquiry details you have sent, or would like them updated or deleted from my correspondence, email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-navy underline decoration-orange underline-offset-4 hover:text-orange"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="border-t border-line pt-6">
            <Link
              href="/contact"
              className="editorial-underline text-sm font-semibold text-navy hover:text-orange"
            >
              Return to the contact page
            </Link>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
