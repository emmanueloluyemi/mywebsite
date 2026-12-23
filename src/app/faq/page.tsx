import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQ_ITEMS } from "@/data/site-content";
import { OG_IMAGE_URL, SITE_URL, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Frequently Asked Questions | DIGIT STUDIO",
  },
  description:
    "Straightforward answers on website redesigns, pricing guidance, remote collaboration, timelines, platform access, payments and realistic expectations.",
  alternates: {
    canonical: canonicalUrl("/faq"),
  },
  openGraph: {
    url: canonicalUrl("/faq"),
    title: "Frequently Asked Questions | DIGIT STUDIO",
    description:
      "Clear answers on working with DIGIT STUDIO, timelines, platform access and realistic expectations.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "DIGIT STUDIO FAQ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Frequently Asked Questions | DIGIT STUDIO",
    description:
      "Clear answers on working with DIGIT STUDIO.",
    images: [OG_IMAGE_URL],
  },
};

export default function FaqPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "FAQ", item: canonicalUrl("/faq") },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <StudioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="hero-enter text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Frequently asked questions
          </p>
          <h1 className="hero-enter-delay-1 mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Straightforward answers before you get in touch.
          </h1>
          <p className="hero-enter-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            Clear expectations save time on both sides. Here is how I approach advice, existing websites, platform access, scope-based fees and project outcomes.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-6 md:px-10">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="bg-paper-deep border-t border-line py-20">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 px-6 md:px-10 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl text-navy">
              Have a different question?
            </h2>
            <p className="mt-2 text-base text-muted">
              Send a short note and I will reply with an honest answer.
            </p>
          </div>
          <Link href="/contact" className="pill-btn pill-btn-primary-light shrink-0">
            Ask a question
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </StudioShell>
  );
}
