import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import FaqAccordion from "@/components/FaqAccordion";
import { FAQ_ITEMS } from "@/data/site-content";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Honest, straightforward answers to common questions about working with DIGIT STUDIO, timelines, security, payments and realistic expectations.",
};

export default function FaqPage() {
  return (
    <StudioShell>
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Frequently asked questions
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Straightforward answers before you get in touch.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            Clear expectations save time on both sides. Here is how I approach advice, existing websites, platform access, fees and project results.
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
