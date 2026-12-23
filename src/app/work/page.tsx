import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import WorkShowcase from "@/components/WorkShowcase";
import { OG_IMAGE_URL, SITE_URL, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Website Design & Digital Projects | DIGIT STUDIO",
  },
  description:
    "Explore 17 live websites DIGIT STUDIO has worked on across interior design, architecture, e-commerce, hospitality, dining, wellness and professional services.",
  alternates: {
    canonical: canonicalUrl("/work"),
  },
  openGraph: {
    url: canonicalUrl("/work"),
    title: "Website Design & Digital Projects | DIGIT STUDIO",
    description:
      "Explore 17 live websites DIGIT STUDIO has worked on across diverse industries.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "DIGIT STUDIO Work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design & Digital Projects | DIGIT STUDIO",
    description:
      "Explore 17 live websites DIGIT STUDIO has worked on across diverse industries.",
    images: [OG_IMAGE_URL],
  },
};

export default function WorkPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Work", item: canonicalUrl("/work") },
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
          <p className="hero-enter inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            Selected Work
          </p>
          <h1 className="hero-enter-delay-1 mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Work
          </h1>
          <p className="hero-enter-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            Seventeen unique websites I have worked on, presented separately from the Inspiration gallery. Every entry links directly to its live website with verified screenshots.
          </p>
          <div className="hero-enter-delay-3 mt-8">
            <Link
              href="/inspiration"
              className="editorial-underline text-sm font-medium text-paper/85 transition-colors hover:text-paper"
            >
              Looking for external design references? Visit Inspiration
              <ArrowRight className="h-4 w-4 text-orange" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <WorkShowcase />
        </div>
      </section>

      <section className="bg-navy text-paper py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal">
              Have a website or digital challenge in mind?
            </h2>
            <p className="mt-3 max-w-xl text-base text-paper/75">
              Start a conversation to discuss what your business needs before committing to a build.
            </p>
          </div>
          <Link href="/contact" className="pill-btn pill-btn-primary shrink-0">
            Start a conversation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </StudioShell>
  );
}
