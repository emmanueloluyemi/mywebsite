import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import Reveal from "@/components/Reveal";
import { INSPIRATION_SITES } from "@/data/inspiration";
import {
  BUSINESS_PROBLEMS,
  PROCESS_STAGES,
  SERVICES,
} from "@/data/site-content";

export default function HomePage() {
  const featured = INSPIRATION_SITES.filter((s) => s.featured).slice(0, 6);

  return (
    <StudioShell>
      {/* HERO SECTION */}
      <section className="relative bg-navy text-paper overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 pb-20 pt-14 md:px-10 md:pb-28 md:pt-20 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-8">
            <p className="hero-enter inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
              Independent digital solutions studio
            </p>
            <h1 className="hero-enter-delay-1 mt-7 font-display text-[clamp(2.75rem,6.4vw,5.5rem)] font-normal leading-[1.03] tracking-[-0.025em] text-paper">
              Helping business owners get found and build trust online.
            </h1>
            <p className="hero-enter-delay-2 mt-8 max-w-2xl text-lg leading-relaxed text-paper/80 md:text-xl">
              Thoughtful digital solutions for businesses looking to strengthen their online presence, communicate their value and create better experiences for their customers.
            </p>
            <div className="hero-enter-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <Link href="/work" className="pill-btn pill-btn-primary">
                Explore my work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/contact" className="pill-btn pill-btn-outline-light">
                Let&apos;s discuss your business
              </Link>
            </div>
          </div>

          {/* TALL ARCHITECTURAL ARCH OUTLINED IN ORANGE */}
          <div className="hero-enter-delay-3 lg:col-span-4 flex justify-start lg:justify-end lg:mb-[80px]">
            <Link
              href="/process"
              className="group relative flex h-[340px] w-full max-w-[270px] flex-col items-center justify-between rounded-t-[150px] border-2 border-orange px-8 pb-10 pt-16 text-center transition-colors duration-300 hover:bg-orange/10 sm:h-[390px]"
              aria-label="Explore how I work"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange">
                Consultative approach
              </span>
              <div>
                <p className="font-display text-3xl leading-tight text-paper">
                  How I work
                </p>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">
                  Understand first. Recommend honestly. Implement clearly.
                </p>
              </div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-orange text-orange transition-all duration-300 group-hover:translate-x-1 group-hover:bg-orange group-hover:text-navy">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Philosophy
                </p>
                <p className="mt-4 text-sm font-medium text-muted">
                  Emmanuel Oluyemi, founder of DIGIT STUDIO
                </p>
              </div>
              <div className="lg:col-span-8">
                <h2 className="font-display text-[clamp(2rem,4vw,3.35rem)] font-normal leading-[1.1] tracking-[-0.02em] text-navy">
                  Good digital work starts with understanding the business behind it.
                </h2>
                <div className="mt-8 grid gap-6 text-base leading-relaxed text-navy/80 md:grid-cols-2 md:text-[17px]">
                  <p>
                    Every business has different objectives, customers and practical constraints. A website redesign, a branding update or a video campaign only works when it solves a real problem rather than following a predetermined package.
                  </p>
                  <p>
                    With over four years of experience across digital design, web development and creative production, I work alongside business owners to identify what genuinely needs attention and implement clear, dependable solutions when professional support is required.
                  </p>
                </div>
                <div className="mt-10">
                  <Link
                    href="/about"
                    className="editorial-underline text-sm font-semibold text-navy transition-colors hover:text-orange"
                  >
                    More about Emmanuel and DIGIT STUDIO
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WEBSITE INSPIRATION / SELECTED DIGITAL EXPERIENCES */}
      <section className="bg-paper-deep py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-line pb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Curated references
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-navy">
                  Website Inspiration / Selected Digital Experiences
                </h2>
              </div>
              <Link href="/inspiration" className="pill-btn pill-btn-outline-dark shrink-0">
                View all 17 websites
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
              An editorial gallery of verified, publicly accessible websites that demonstrate thoughtful art direction, typography and front-end execution. These are external design references and are not DIGIT STUDIO client projects, partnerships or previous work.
            </p>
          </Reveal>

          {/* Asymmetrical Showcase */}
          <div className="mt-14 space-y-20">
            {featured[0] && (
              <Reveal>
                <article className="group grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <a
                      href={featured[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy"
                    >
                      <Image
                        src={featured[0].image}
                        alt={`Screenshot of the live ${featured[0].name} website`}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </a>
                  </div>
                  <div className="lg:col-span-5 lg:pl-6">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
                      <span className="text-orange">{featured[0].industry}</span>
                      <span className="text-muted">•</span>
                      <span className="text-muted lowercase tracking-normal font-medium">
                        {featured[0].displayUrl}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-3xl sm:text-4xl text-navy">
                      <a
                        href={featured[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-orange transition-colors"
                      >
                        {featured[0].name}
                      </a>
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-navy/80">
                      {featured[0].description}
                    </p>
                    <div className="mt-7">
                      <a
                        href={featured[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-underline text-sm font-semibold text-navy hover:text-orange"
                      >
                        Explore Website
                        <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid gap-12 lg:grid-cols-2">
              {featured.slice(1, 3).map((site, idx) => (
                <Reveal key={site.id} delayMs={idx * 80}>
                  <article className="group flex h-full flex-col">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy"
                    >
                      <Image
                        src={site.image}
                        alt={`Screenshot of the live ${site.name} website`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </a>
                    <div className="mt-6 flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                        <span className="text-orange">{site.industry}</span>
                        <span className="text-muted lowercase tracking-normal font-medium">
                          {site.displayUrl}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-3xl text-navy">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-orange transition-colors"
                        >
                          {site.name}
                        </a>
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-navy/80 flex-1">
                        {site.description}
                      </p>
                      <div className="mt-6 border-t border-line pt-4">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-underline text-sm font-semibold text-navy hover:text-orange transition-colors"
                        >
                          Explore Website
                          <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            {featured[3] && (
              <Reveal>
                <article className="group grid gap-8 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5 lg:pr-6 order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.12em]">
                      <span className="text-orange">{featured[3].industry}</span>
                      <span className="text-muted">•</span>
                      <span className="text-muted lowercase tracking-normal font-medium">
                        {featured[3].displayUrl}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-3xl sm:text-4xl text-navy">
                      <a
                        href={featured[3].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-orange transition-colors"
                      >
                        {featured[3].name}
                      </a>
                    </h3>
                    <p className="mt-5 text-base leading-relaxed text-navy/80">
                      {featured[3].description}
                    </p>
                    <div className="mt-7">
                      <a
                        href={featured[3].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="editorial-underline text-sm font-semibold text-navy hover:text-orange"
                      >
                        Explore Website
                        <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                  <div className="lg:col-span-7 order-1 lg:order-2">
                    <a
                      href={featured[3].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy"
                    >
                      <Image
                        src={featured[3].image}
                        alt={`Screenshot of the live ${featured[3].name} website`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </a>
                  </div>
                </article>
              </Reveal>
            )}

            <div className="grid gap-12 lg:grid-cols-2">
              {featured.slice(4, 6).map((site, idx) => (
                <Reveal key={site.id} delayMs={idx * 80}>
                  <article className="group flex h-full flex-col">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy"
                    >
                      <Image
                        src={site.image}
                        alt={`Screenshot of the live ${site.name} website`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 48vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    </a>
                    <div className="mt-6 flex flex-1 flex-col">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.12em]">
                        <span className="text-orange">{site.industry}</span>
                        <span className="text-muted lowercase tracking-normal font-medium">
                          {site.displayUrl}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-3xl text-navy">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-orange transition-colors"
                        >
                          {site.name}
                        </a>
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-navy/80 flex-1">
                        {site.description}
                      </p>
                      <div className="mt-6 border-t border-line pt-4">
                        <a
                          href={site.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-underline text-sm font-semibold text-navy hover:text-orange transition-colors"
                        >
                          Explore Website
                          <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMS I HELP BUSINESSES SOLVE */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Business challenges
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-[1.1] tracking-[-0.02em] text-navy">
                  Problems I help businesses solve.
                </h2>
                <p className="mt-6 text-base leading-relaxed text-muted">
                  These are potential challenges that businesses often encounter online, not assumptions about your situation. The right starting point always depends on what is actually holding things back.
                </p>
                <div className="mt-8">
                  <Link
                    href="/contact"
                    className="editorial-underline text-sm font-semibold text-navy hover:text-orange"
                  >
                    Let&apos;s identify what could be improved
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="divide-y divide-line border-y border-line">
                {BUSINESS_PROBLEMS.map((item, idx) => (
                  <Reveal key={item.number} delayMs={idx * 40}>
                    <div className="grid gap-4 py-8 md:grid-cols-12 md:gap-6">
                      <div className="md:col-span-1">
                        <span className="text-xs font-semibold tracking-[0.12em] text-orange">
                          {item.number}
                        </span>
                      </div>
                      <div className="md:col-span-6">
                        <h3 className="font-display text-2xl leading-snug text-navy">
                          {item.challenge}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-navy/75">
                          {item.context}
                        </p>
                      </div>
                      <div className="md:col-span-5 md:pl-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Potential solutions
                        </p>
                        <ul className="mt-2.5 space-y-1.5 text-sm text-navy/85">
                          {item.potentialSolutions.map((sol) => (
                            <li key={sol} className="flex items-start gap-2">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                                aria-hidden="true"
                              />
                              <span>{sol}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="bg-navy text-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="flex flex-col gap-6 border-b border-line-dark pb-10 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
                  Capabilities
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-paper">
                  Five areas of practical digital support.
                </h2>
              </div>
              <Link href="/services" className="pill-btn pill-btn-outline-light shrink-0">
                Read all service details
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="divide-y divide-line-dark border-b border-line-dark">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group grid gap-4 py-8 transition-colors duration-200 hover:bg-paper/[0.03] md:grid-cols-12 md:items-center md:px-3"
              >
                <span className="text-xs font-semibold tracking-[0.14em] text-orange md:col-span-1">
                  {service.number}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-paper transition-colors duration-200 group-hover:text-orange md:col-span-5">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-paper/75 md:col-span-5">
                  {service.summary}
                </p>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 text-paper/70 transition-all duration-200 group-hover:translate-x-0.5 group-hover:border-orange group-hover:bg-orange group-hover:text-navy md:col-span-1 md:justify-self-end">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW I WORK PREVIEW */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <Reveal>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  How I work
                </p>
                <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-navy">
                  A consultative process before any work is quoted.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link href="/process" className="pill-btn pill-btn-outline-dark">
                  Explore the full process
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-x-8 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => (
              <Reveal key={stage.number} delayMs={idx * 45}>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-orange">
                    {stage.number}
                  </p>
                  <h3 className="mt-3 font-display text-2xl text-navy">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/75">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navy text-paper py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
              Next step
            </p>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,5vw,4rem)] font-normal leading-[1.06] tracking-[-0.025em] text-paper">
              Let&apos;s understand what your business needs.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-paper/75">
              Whether you have a specific project in mind or simply want to understand what could be improved, I&apos;m open to having a conversation.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="pill-btn pill-btn-primary">
                Start a conversation
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/faq" className="pill-btn pill-btn-outline-light">
                Ask a question
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </StudioShell>
  );
}
