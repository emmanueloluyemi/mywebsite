import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  CONTACT_EMAIL,
  FOUNDER_NAME,
  SITE_NAME,
  SOCIAL_PROFILES,
} from "@/lib/site";

export default function SiteFooter() {
  const year = 2026;

  return (
    <footer className="bg-navy text-paper border-t border-line-dark">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3 text-paper">
              <span className="h-2.5 w-2.5 rounded-full bg-orange" aria-hidden="true" />
              <span className="font-display text-2xl font-medium tracking-tight">
                DIGIT STUDIO
              </span>
            </Link>
            <p className="mt-5 max-w-md text-base leading-relaxed text-paper/75">
              Helping businesses understand their digital challenges, make thoughtful decisions and implement practical solutions that serve their objectives.
            </p>
            <p className="mt-4 text-sm text-paper/60">
              Founded by Emmanuel Oluyemi.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm text-paper/80">
              <li>
                <Link href="/work" className="transition-colors hover:text-orange">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/inspiration" className="transition-colors hover:text-orange">
                  Website inspiration
                </Link>
              </li>
              <li>
                <Link href="/services" className="transition-colors hover:text-orange">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-orange">
                  About Emmanuel
                </Link>
              </li>
              <li>
                <Link href="/process" className="transition-colors hover:text-orange">
                  How I work
                </Link>
              </li>
              <li>
                <Link href="/faq" className="transition-colors hover:text-orange">
                  Frequently asked questions
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="transition-colors hover:text-orange">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
              Get in touch
            </p>
            <div className="mt-5 space-y-4 text-sm">
              <div>
                <p className="text-paper/55">Email</p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-1 inline-block text-base text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </div>
              <div>
                <p className="text-paper/55">Profiles</p>
                <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {SOCIAL_PROFILES.map((profile) => (
                    <li key={profile.label}>
                      <a
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-base text-paper underline decoration-paper/30 underline-offset-4 transition-colors hover:text-orange hover:decoration-orange"
                      >
                        {profile.label}
                        <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2">
                <Link href="/contact" className="pill-btn pill-btn-outline-light">
                  Tell me what you&apos;re working on
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 text-xs text-paper/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {SITE_NAME}. {FOUNDER_NAME}. All rights reserved.</p>
          <p>
            Work and Inspiration are maintained as separate collections.
          </p>
        </div>
      </div>
    </footer>
  );
}
