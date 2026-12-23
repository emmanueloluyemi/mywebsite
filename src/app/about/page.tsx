import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import StudioShell from "@/components/StudioShell";
import Reveal from "@/components/Reveal";
import { CONSULTATIVE_PRINCIPLES, SKILL_GROUPS } from "@/data/site-content";
import { OG_IMAGE_URL, SITE_URL, SOCIAL_PROFILES, canonicalUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "About DIGIT STUDIO | Independent Digital Solutions Studio",
  },
  description:
    "Meet Emmanuel Oluyemi, founder of DIGIT STUDIO. Independent digital solutions combining website design, development, branding, creative video and practical business thinking.",
  alternates: {
    canonical: canonicalUrl("/about"),
  },
  openGraph: {
    url: canonicalUrl("/about"),
    title: "About DIGIT STUDIO | Independent Digital Solutions Studio",
    description:
      "Meet Emmanuel Oluyemi, founder of DIGIT STUDIO, working remotely with businesses to solve digital challenges clearly.",
    images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: "About DIGIT STUDIO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About DIGIT STUDIO | Independent Digital Solutions Studio",
    description:
      "Meet Emmanuel Oluyemi, founder of DIGIT STUDIO.",
    images: [OG_IMAGE_URL],
  },
};

export default function AboutPage() {
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "About", item: canonicalUrl("/about") },
    ],
  };

  return (
    <StudioShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {/* HERO */}
      <section className="bg-navy text-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="hero-enter text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            About
          </p>
          <h1 className="hero-enter-delay-1 mt-5 max-w-4xl font-display text-[clamp(2.5rem,5.5vw,4.75rem)] font-normal leading-[1.05] tracking-[-0.025em]">
            Emmanuel Oluyemi, founder of DIGIT STUDIO.
          </h1>
          <p className="hero-enter-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-paper/80">
            I combine design, technology and practical business thinking to help organisations communicate clearly and build stronger digital foundations.
          </p>
        </div>
      </section>

      {/* BIOGRAPHY */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="rounded-t-[140px] border border-navy/25 bg-paper-deep p-8 pb-10 pt-14 text-navy">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                  Studio overview
                </p>
                <dl className="mt-6 space-y-5 text-sm">
                  <div className="border-b border-line pb-4">
                    <dt className="text-muted">Founder</dt>
                    <dd className="mt-1 font-medium text-navy">Emmanuel Oluyemi</dd>
                  </div>
                  <div className="border-b border-line pb-4">
                    <dt className="text-muted">Working model</dt>
                    <dd className="mt-1 font-medium text-navy">Remote worldwide</dd>
                  </div>
                  <div className="border-b border-line pb-4">
                    <dt className="text-muted">Focus</dt>
                    <dd className="mt-1 font-medium text-navy">
                      Strategy, web design, branding, creative video and digital support
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Profiles</dt>
                    <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-2">
                      {SOCIAL_PROFILES.map((profile) => (
                        <a
                          key={profile.label}
                          href={profile.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-navy underline decoration-orange underline-offset-4 hover:text-orange"
                        >
                          {profile.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ))}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-8 lg:pl-6 space-y-6 text-base md:text-lg leading-relaxed text-navy/85">
              <Reveal>
                <h2 className="font-display text-3xl sm:text-4xl font-normal text-navy">
                  Thoughtful execution grounded in genuine understanding.
                </h2>
                <p className="mt-6">
                  Working across digital design, website development, visual branding and creative production, one observation stands out clearly: businesses rarely struggle because they lack access to digital tools. They struggle because it is hard to tell which decisions actually matter for their customers.
                </p>
                <p className="mt-5">
                  I built DIGIT STUDIO around a calmer, more consultative way of working. Before recommending a website build, a visual identity update or a content workflow, I take time to understand what the business is trying to accomplish and where friction currently sits.
                </p>
                <p className="mt-5">
                  My working style values attention to detail, continuous learning and straightforward communication. I prefer plain language over jargon, honest trade-offs over exaggerated promises and practical solutions that remain manageable after launch.
                </p>
                <p className="mt-5">
                  Whether a business owner wants to sense-check an idea, improve an existing website or commission full implementation, my aim is to be a dependable professional you can speak to without sales pressure.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS AND TOOLS */}
      <section className="bg-paper-deep py-20 md:py-28 border-y border-line">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
              Skills and tools
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-normal text-navy">
              Tools I work with regularly.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              The right tool depends on the project, budget and internal capability of the business. I choose platforms that serve the long-term needs of each client.
            </p>
          </div>

          <div className="mt-12 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-semibold text-navy">{group.title}</h3>
                <ul className="mt-4 divide-y divide-line border-t border-line text-sm text-navy/80">
                  {group.tools.map((tool) => (
                    <li key={tool} className="py-2.5">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Working principles
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl sm:text-4xl font-normal text-navy">
            What guides every conversation and project.
          </h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 border-t border-line pt-10 md:grid-cols-2 lg:grid-cols-3">
            {CONSULTATIVE_PRINCIPLES.map((principle) => (
              <div key={principle.title}>
                <h3 className="font-display text-2xl text-navy">{principle.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/75">
                  {principle.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-paper py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 md:px-10 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal">
              Let&apos;s talk about what you&apos;re working on.
            </h2>
            <p className="mt-3 max-w-xl text-base text-paper/75">
              Feel free to reach out with a question or an overview of your business.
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
