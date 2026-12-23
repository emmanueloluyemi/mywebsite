import type { Metadata } from "next";
import StudioShell from "@/components/StudioShell";
import InspirationGallery from "@/components/InspirationGallery";
import { OG_IMAGE_URL, SITE_URL, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Website Inspiration & Digital Design References | DIGIT STUDIO",
  },
  description:
    "A curated editorial gallery of 17 external websites selected for strong art direction, typography, user experience and front-end engineering across diverse industries.",
  alternates: {
    canonical: canonicalUrl("/inspiration"),
  },
  openGraph: {
    url: canonicalUrl("/inspiration"),
    title: "Website Inspiration & Digital Design References | DIGIT STUDIO",
    description:
      "Seventeen curated external websites showcasing strong typography, layout and front-end execution.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "DIGIT STUDIO Inspiration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Inspiration & Digital Design References | DIGIT STUDIO",
    description:
      "Seventeen curated external websites showcasing strong typography, layout and front-end execution.",
    images: [OG_IMAGE_URL],
  },
};

export default function InspirationPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Inspiration", item: canonicalUrl("/inspiration") },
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
            Curated Design References
          </p>
          <h1 className="hero-enter-delay-1 mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Website Inspiration / Selected Digital Experiences
          </h1>
          <p className="hero-enter-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            Seventeen verified, publicly accessible external websites selected for outstanding visual direction, typography, engineering and user experience. These are design references, not DIGIT STUDIO projects.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <InspirationGallery />
        </div>
      </section>
    </StudioShell>
  );
}
