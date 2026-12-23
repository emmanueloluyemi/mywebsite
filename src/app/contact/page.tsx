import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import ContactForm from "@/app/ContactForm";
import {
  CONTACT_EMAIL,
  OG_IMAGE_URL,
  SITE_URL,
  SOCIAL_PROFILES,
  canonicalUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Contact DIGIT STUDIO | Start a Conversation or Request a Quote",
  },
  description:
    "Tell Emmanuel Oluyemi what is happening with your business. Start a calm, no-pressure enquiry via email reply or WhatsApp messaging.",
  alternates: {
    canonical: canonicalUrl("/contact"),
  },
  openGraph: {
    url: canonicalUrl("/contact"),
    title: "Contact DIGIT STUDIO | Start a Conversation or Request a Quote",
    description:
      "Get in touch with DIGIT STUDIO via email reply or WhatsApp messaging to discuss website design, SEO, branding or AI video.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "Contact DIGIT STUDIO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact DIGIT STUDIO | Start a Conversation or Request a Quote",
    description:
      "Get in touch via email reply or WhatsApp messaging.",
    images: [OG_IMAGE_URL],
  },
};

export default function ContactPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Contact", item: canonicalUrl("/contact") },
    ],
  };

  return (
    <StudioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="hero-enter text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Contact
          </p>
          <h1 className="hero-enter-delay-1 mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Tell me what&apos;s happening with your business.
          </h1>
          <p className="hero-enter-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            You don&apos;t need to have everything figured out before getting in touch. Tell me a little about your business, what you&apos;re trying to achieve or what you think could be improved.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Direct Details */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="border-t border-line pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Direct email
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 inline-flex items-center gap-2 text-base font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange break-all"
                >
                  <Mail className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  {CONTACT_EMAIL}
                </a>
              </div>

              <div className="border-t border-line pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                  Profiles
                </p>
                <ul className="mt-3 space-y-2.5">
                  {SOCIAL_PROFILES.map((profile) => (
                    <li key={profile.label}>
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base font-medium text-navy underline decoration-navy/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange"
                      >
                        {profile.label}
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-6 text-sm leading-relaxed text-navy/80 space-y-3">
                <p className="font-semibold text-navy">
                  What happens after you message
                </p>
                <p>
                  I read every enquiry personally and reply via your preferred method (email reply or WhatsApp message) with practical thoughts, clarifying questions or suggested next steps.
                </p>
                <p>
                  An initial conversation carries no obligation. Paid implementation only begins once scope, deliverables and fee are agreed in writing.
                </p>
                <p className="pt-1 text-xs text-muted">
                  Read the{" "}
                  <Link
                    href="/privacy"
                    className="underline decoration-navy/30 underline-offset-4 hover:text-orange"
                  >
                    Privacy Policy
                  </Link>{" "}
                  for details on how submitted information is handled.
                </p>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-8 border border-line bg-paper-deep p-7 sm:p-10 md:p-12">
              <h2 className="font-display text-2xl sm:text-3xl text-navy">
                Send an enquiry
              </h2>
              <p className="mt-2 text-sm text-muted">
                Fields marked with an asterisk are required. Messages are delivered via Formspree directly to my inbox.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}
