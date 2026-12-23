import { ArrowUpRight, Star } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  PUBLISHED_UPWORK_REVIEWS,
  PUBLISHED_WEBSITE_TESTIMONIALS,
  type UpworkReview,
} from "@/data/testimonials";
import { UPWORK_URL } from "@/lib/site";

function StarRating({ rating, label }: { rating: number; label: string }) {
  return (
    <div
      className="inline-flex items-center gap-1"
      role="img"
      aria-label={`Rated ${label}`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-orange text-orange" : "text-paper/30"
          }`}
          aria-hidden="true"
        />
      ))}
      <span className="ml-2 text-xs font-semibold tracking-[0.06em] text-paper/90 tabular-nums">
        {label}
      </span>
    </div>
  );
}

function UpworkMeta({ item }: { item: UpworkReview }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-paper/65">
      <span className="font-semibold uppercase tracking-[0.12em] text-orange">
        {item.platform}
      </span>
      <span aria-hidden="true">•</span>
      <span>{item.category}</span>
      <span aria-hidden="true">•</span>
      <span>{item.date}</span>
    </div>
  );
}

export default function TestimonialsSection() {
  const featuredUpwork =
    PUBLISHED_UPWORK_REVIEWS.find((item) => item.featured) ??
    PUBLISHED_UPWORK_REVIEWS[0];
  const supportingUpwork = PUBLISHED_UPWORK_REVIEWS.filter(
    (item) => item.id !== featuredUpwork?.id
  );

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-navy text-paper py-24 md:py-32 border-t border-line-dark"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 border-b border-line-dark pb-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange">
                <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
                Client feedback
              </p>
              <h2
                id="testimonials-heading"
                className="mt-4 font-display text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] tracking-[-0.02em] text-paper"
              >
                Client testimonials and published Upwork reviews.
              </h2>
            </div>
            <a
              href={UPWORK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn pill-btn-outline-light shrink-0"
            >
              Verify Upwork profile
              <ArrowUpRight className="h-4 w-4 text-orange" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Reveal>

        {/* 1. Direct Website-Client Testimonials */}
        <div className="mt-14 border-b border-line-dark pb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Website design testimonials
          </p>
          <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {PUBLISHED_WEBSITE_TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <figure className="flex h-full flex-col justify-between border-l-2 border-orange pl-6 sm:pl-8">
                  <blockquote className="font-display text-xl sm:text-2xl font-normal leading-[1.4] text-paper">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-7 space-y-1 text-sm">
                    <p className="font-semibold text-paper">{item.clientName}</p>
                    <p className="text-xs text-paper/65">
                      {item.project} · {item.category} · Client testimonial
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        {/* 2. Published Upwork AI Video Reviews */}
        <div className="mt-16">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-orange">
            Published Upwork reviews · AI Video Production
          </p>

          {featuredUpwork && (
            <Reveal delayMs={60}>
              <figure className="mt-10 grid gap-8 border-b border-line-dark pb-14 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-4 space-y-3">
                  <StarRating
                    rating={featuredUpwork.rating}
                    label={featuredUpwork.ratingLabel}
                  />
                  <p className="pt-2 text-sm font-medium leading-snug text-paper/90">
                    {featuredUpwork.project}
                  </p>
                  <UpworkMeta item={featuredUpwork} />
                </div>

                <div className="lg:col-span-8 lg:pl-8">
                  <blockquote className="font-display text-[clamp(1.5rem,2.7vw,2.15rem)] font-normal leading-[1.32] tracking-[-0.015em] text-paper">
                    &ldquo;{featuredUpwork.quote}&rdquo;
                  </blockquote>
                </div>
              </figure>
            </Reveal>
          )}

          <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
            {supportingUpwork.map((item, idx) => (
              <Reveal key={item.id} delayMs={120 + idx * 70}>
                <figure className="flex h-full flex-col justify-between">
                  <div>
                    <StarRating rating={item.rating} label={item.ratingLabel} />
                    <blockquote className="mt-6 font-display text-xl sm:text-2xl font-normal leading-[1.4] text-paper/95">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-8 border-t border-line-dark pt-5 space-y-2">
                    <p className="text-sm font-medium text-paper/90">
                      {item.project}
                    </p>
                    <UpworkMeta item={item} />
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>

        <p className="mt-14 border-t border-line-dark pt-6 text-xs leading-relaxed text-paper/55">
          All testimonials and Upwork reviews are displayed verbatim and attributed to their respective service areas. Private client conversations are not published without permission.
        </p>
      </div>
    </section>
  );
}
