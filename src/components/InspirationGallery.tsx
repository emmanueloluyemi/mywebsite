"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  INSPIRATION_FILTERS,
  INSPIRATION_SITES,
  type InspirationCategory,
} from "@/data/inspiration";

export default function InspirationGallery() {
  const [activeFilter, setActiveFilter] = useState<"All" | InspirationCategory>("All");

  const filtered =
    activeFilter === "All"
      ? INSPIRATION_SITES
      : INSPIRATION_SITES.filter((site) => site.category === activeFilter);

  return (
    <div>
      {/* Editorial Attribution Notice */}
      <div className="mb-10 flex flex-col gap-4 border-b border-line pb-8 md:flex-row md:items-end md:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-muted">
          These websites are independently selected external references chosen to reflect the level of design, typography, engineering and user experience DIGIT STUDIO appreciates. They are not DIGIT STUDIO client projects, partnerships or previous work.
        </p>
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange shrink-0">
          {filtered.length} verified experiences
        </p>
      </div>

      {/* Category Filter Pills */}
      <div
        className="flex flex-wrap gap-2.5 pb-12"
        role="tablist"
        aria-label="Filter website inspiration by category"
      >
        {INSPIRATION_FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          const count =
            filter === "All"
              ? INSPIRATION_SITES.length
              : INSPIRATION_SITES.filter((s) => s.category === filter).length;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-navy text-paper"
                  : "border border-navy/20 bg-transparent text-navy hover:border-orange hover:text-orange"
              }`}
            >
              {filter}
              <span
                className={`ml-2 text-xs tabular-nums ${
                  isActive ? "text-orange" : "text-muted"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Asymmetrical Editorial Gallery Grid */}
      <div className="grid gap-x-10 gap-y-16 md:grid-cols-12">
        {filtered.map((site, idx) => {
          const colSpan =
            activeFilter !== "All"
              ? "md:col-span-6"
              : idx % 5 === 0
              ? "md:col-span-8"
              : idx % 5 === 1
              ? "md:col-span-4"
              : idx % 5 === 2
              ? "md:col-span-5"
              : idx % 5 === 3
              ? "md:col-span-7"
              : "md:col-span-6";

          const aspectClass =
            activeFilter === "All" && (idx % 5 === 0 || idx % 5 === 3)
              ? "aspect-[16/10]"
              : "aspect-[16/11]";

          return (
            <Reveal key={site.id} delayMs={(idx % 3) * 60} className={colSpan}>
              <article className="group flex h-full flex-col">
                <a
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Explore ${site.name} (${site.displayUrl}) in a new tab`}
                  className={`relative block w-full overflow-hidden border border-line bg-navy ${aspectClass}`}
                >
                  <Image
                    src={site.image}
                    alt={`Screenshot of the live ${site.name} website`}
                    fill
                    loading={idx < 2 ? "eager" : "lazy"}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 55vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-paper backdrop-blur-xs">
                    {site.index}
                  </span>
                </a>

                <div className="mt-5 flex flex-1 flex-col">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <span className="text-orange">{site.industry}</span>
                    <span className="text-muted lowercase tracking-normal font-medium">
                      {site.displayUrl}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-2xl sm:text-3xl leading-tight text-navy">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-orange"
                    >
                      {site.name}
                    </a>
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-navy/80 flex-1">
                    {site.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline text-sm font-semibold text-navy transition-colors hover:text-orange"
                    >
                      Explore Website
                      <ArrowUpRight className="h-4 w-4 text-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <span className="text-[11px] text-muted">
                      External reference
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
