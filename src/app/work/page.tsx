import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import WorkShowcase from "@/components/WorkShowcase";
import AiVideoPortfolio from "@/components/AiVideoPortfolio";
import { OG_IMAGE_URL, SITE_URL, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Website Design & AI Video Projects | DIGIT STUDIO",
  },
  description:
    "Explore 17 live websites and 15 AI-generated video projects spanning product advertisements, UGC promotions, animated commercials and editorial web experiences.",
  alternates: {
    canonical: canonicalUrl("/work"),
  },
  openGraph: {
    url: canonicalUrl("/work"),
    title: "Website Design & AI Video Projects | DIGIT STUDIO",
    description:
      "Seventeen website projects and fifteen AI video productions from DIGIT STUDIO.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "DIGIT STUDIO Work" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Website Design & AI Video Projects | DIGIT STUDIO",
    description:
      "Seventeen website projects and fifteen AI video productions from DIGIT STUDIO.",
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
            Seventeen live websites and fifteen AI-generated video projects across product advertisements, UGC promotions and animated commercials, kept separate from the external Inspiration gallery.
          </p>
          <div className="hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
            <a href="#websites" className="pill-btn pill-btn-primary">
              Website projects (17)
            </a>
            <a href="#ai-videos" className="pill-btn pill-btn-outline-light">
              AI video portfolio (15)
            </a>
            <Link
              href="/inspiration"
              className="editorial-underline ml-1 text-sm font-medium text-paper/85 transition-colors hover:text-paper"
            >
              Visit Inspiration gallery
              <ArrowRight className="h-4 w-4 text-orange" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* WEBSITE PROJECTS */}
      <section id="websites" className="scroll-mt-24 bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Websites
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-navy">
              Seventeen websites across industries.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted">
              Each entry links directly to the live website with a verified preview screenshot. Specific role, brief and outcome fields are shown where verified and supplied.
            </p>
          </div>
          <WorkShowcase />
        </div>
      </section>

      {/* AI VIDEO PORTFOLIO */}
      <section
        id="ai-videos"
        className="scroll-mt-24 border-t border-line bg-paper-deep py-20 md:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              AI Video Production
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl leading-[1.08] text-navy">
              AI Video Portfolio
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy/80">
              Fifteen vertical (9:16) AI-generated video projects covering product advertisements, creator-style UGC promotions and 3D animated commercial concepts. Videos load only when selected so the page stays fast.
            </p>
          </div>
          <AiVideoPortfolio />
        </div>
      </section>

      <section className="bg-navy text-paper py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal">
              Have a website or AI video project in mind?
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
