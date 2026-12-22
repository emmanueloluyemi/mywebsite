import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import Reveal from "@/components/Reveal";
import { SERVICES } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the five digital service areas offered by DIGIT STUDIO, explained through the real business challenges each service addresses.",
};

export default function ServicesPage() {
  return (
    <StudioShell>
      {/* HEADER */}
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Services
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Practical solutions matched to real business problems.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            I do not sell predetermined packages. Below is how each area of work fits into a wider business problem, what is included and what cannot be guaranteed.
          </p>

          <nav
            aria-label="Service sections"
            className="mt-12 flex flex-wrap gap-3 border-t border-line-dark pt-8"
          >
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-paper/25 px-4 py-2 text-xs font-medium text-paper/85 transition-colors hover:border-orange hover:text-orange"
              >
                {service.number}. {service.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* SERVICE SECTIONS */}
      <section className="bg-paper">
        {SERVICES.map((service, index) => {
          const isAlt = index % 2 === 1;
          return (
            <article
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 border-b border-line py-20 md:py-28 ${
                isAlt ? "bg-paper-deep" : "bg-paper"
              }`}
            >
              <div className="mx-auto max-w-7xl px-6 md:px-10">
                <Reveal>
                  <div className="grid gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <p className="text-xs font-semibold tracking-[0.16em] text-orange">
                        Service {service.number}
                      </p>
                      <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-navy">
                        {service.title}
                      </h2>
                      <p className="mt-5 text-base leading-relaxed text-navy/80">
                        {service.whatItInvolves}
                      </p>

                      <div className="mt-8 border-t border-line pt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          When a business might need it
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-navy/80">
                          {service.whenNeeded}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-line pt-6">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          Relevant tools and technologies
                        </h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {service.tools.map((tool) => (
                            <span
                              key={tool}
                              className="rounded-full border border-navy/20 px-3 py-1 text-xs font-medium text-navy/85"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-7 lg:pl-8 space-y-10">
                      <div className="grid gap-8 sm:grid-cols-2 border-t border-line pt-8 lg:border-t-0 lg:pt-0">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                            Business challenges it can address
                          </h3>
                          <ul className="mt-4 space-y-3 text-sm leading-relaxed text-navy/85">
                            {service.challengesAddressed.map((item) => (
                              <li key={item} className="flex items-start gap-2.5">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                            What is included
                          </h3>
                          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-navy/85">
                            {service.included.map((item) => (
                              <li key={item} className="border-b border-line/80 pb-2 last:border-b-0">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="border-t border-line pt-8">
                        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                          How the process works
                        </h3>
                        <ol className="mt-4 grid gap-4 sm:grid-cols-2">
                          {service.process.map((step, i) => (
                            <li key={step} className="flex gap-3 text-sm leading-relaxed text-navy/80">
                              <span className="font-semibold text-orange tabular-nums">
                                0{i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                            What you can expect
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-navy/80">
                            {service.clientExpectations}
                          </p>
                        </div>
                        <div className="border-l-2 border-orange pl-5">
                          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                            What this service cannot guarantee
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-navy/80">
                            {service.cannotGuarantee}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>
            </article>
          );
        })}
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-navy text-paper py-20 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-normal leading-tight">
              Not sure which service fits your situation?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-paper/75">
              Tell me a little about what you are trying to improve. We can talk through the options honestly before committing to any paid work.
            </p>
          </div>
          <Link href="/contact" className="pill-btn pill-btn-primary shrink-0">
            Discuss a project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </StudioShell>
  );
}
