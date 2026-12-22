import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import Reveal from "@/components/Reveal";
import { CONSULTATIVE_PRINCIPLES, PROCESS_STAGES } from "@/data/site-content";

export const metadata: Metadata = {
  title: "My Process",
  description:
    "How DIGIT STUDIO approaches business problems through a transparent seven-stage consultative process from understanding to delivery.",
};

export default function ProcessPage() {
  return (
    <StudioShell>
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            My process
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Understanding the problem comes before recommending the solution.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            Rather than jumping straight into design files or price lists, I follow a structured seven-stage approach so every recommendation is grounded in your actual business needs.
          </p>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="divide-y divide-line border-y border-line">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.number} delayMs={idx * 40}>
                <div className="grid gap-6 py-10 md:grid-cols-12 md:items-start md:py-12">
                  <div className="md:col-span-2">
                    <span className="font-display text-4xl text-orange">
                      {stage.number}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h2 className="font-display text-3xl text-navy">
                      {stage.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-muted">
                      {stage.description}
                    </p>
                  </div>
                  <div className="md:col-span-6">
                    <p className="text-base leading-relaxed text-navy/85">
                      {stage.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper-deep py-20 md:py-24 border-t border-line">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Commitments
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-normal text-navy">
              Clear expectations from the first message.
            </h2>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CONSULTATIVE_PRINCIPLES.map((item) => (
              <div key={item.title} className="border-t border-line pt-6">
                <h3 className="font-display text-xl text-navy">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-navy/75">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy text-paper py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal">
              Ready to start with stage one?
            </h2>
            <p className="mt-3 max-w-xl text-base text-paper/75">
              Share a little context about your business and what you are hoping to improve.
            </p>
          </div>
          <Link href="/contact" className="pill-btn pill-btn-primary shrink-0">
            Let&apos;s discuss your business
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </StudioShell>
  );
}
