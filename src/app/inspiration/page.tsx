import type { Metadata } from "next";
import StudioShell from "@/components/StudioShell";
import InspirationGallery from "@/components/InspirationGallery";

export const metadata: Metadata = {
  title: "Website Inspiration / Selected Digital Experiences",
  description:
    "A curated editorial gallery of 17 verified real-world websites showcasing exceptional design, typography, interaction and front-end craft across diverse industries.",
};

export default function InspirationPage() {
  return (
    <StudioShell>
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
            Seventeen verified, publicly accessible websites selected for outstanding visual direction, typography, engineering and user experience. Click any entry to visit the original website in a new tab.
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
