"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";
import {
  WORK_CATEGORIES,
  WORK_PROJECTS,
  type WorkCategory,
} from "@/data/work-projects";

export default function WorkShowcase() {
  const [activeCategory, setActiveCategory] = useState<"All" | WorkCategory>("All");

  const filtered =
    activeCategory === "All"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <div>
      {/* Category Filter Bar */}
      <div className="mb-12 flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter work by category"
        >
          {WORK_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? WORK_PROJECTS.length
                : WORK_PROJECTS.filter((p) => p.category === category).length;
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-navy text-paper"
                    : "border border-navy/20 bg-transparent text-navy hover:border-orange hover:text-orange"
                }`}
              >
                {category}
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

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange shrink-0">
          {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
        </p>
      </div>

      {/* Editorial Alternating Showcase */}
      <div className="space-y-20 md:space-y-24">
        {filtered.map((project, idx) => {
          const isEven = idx % 2 === 0;
          const isHeroRow = activeCategory === "All" && idx === 0;

          if (isHeroRow) {
            return (
              <Reveal key={project.id}>
                <article className="group border-b border-line pb-16 md:pb-20">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} (${project.displayUrl}) in a new tab`}
                    className="relative block aspect-[16/9] w-full overflow-hidden border border-line bg-navy"
                  >
                    {project.image && (
                      <Image
                        src={project.image}
                        alt={`Preview screenshot of ${project.name}`}
                        fill
                        priority
                        sizes="100vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-navy/90 px-3.5 py-1 text-xs font-semibold tracking-[0.08em] text-paper backdrop-blur-xs">
                      {project.index} · {project.category}
                    </span>
                  </a>

                  <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-orange">
                        {project.industry}
                        {project.location ? ` · ${project.location}` : ""}
                      </p>
                      <h2 className="mt-3 font-display text-3xl sm:text-5xl leading-[1.06] text-navy">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-orange"
                        >
                          {project.name}
                        </a>
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-navy/80">
                        {project.description}
                      </p>
                    </div>

                    <div className="lg:col-span-6 grid gap-6 sm:grid-cols-2 lg:pl-8">
                      <div className="border-t border-line pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Design style
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-navy/85">
                          {project.designStyle}
                        </p>
                      </div>
                      <div className="border-t border-line pt-4">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                          Interaction highlights
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-navy/85">
                          {project.interactionHighlights}
                        </p>
                      </div>
                      <div className="sm:col-span-2 pt-2">
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pill-btn pill-btn-primary-light"
                        >
                          Visit Website ({project.displayUrl})
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          }

          return (
            <Reveal key={project.id} delayMs={(idx % 2) * 50}>
              <article className="group grid gap-8 border-b border-line pb-16 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-12">
                <div
                  className={`lg:col-span-7 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} (${project.displayUrl}) in a new tab`}
                    className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy"
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={`Preview screenshot of ${project.name}`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-navy p-8 text-paper transition-colors duration-300 group-hover:bg-navy-soft">
                        <div className="flex items-center justify-between border-b border-line-dark pb-4 text-xs uppercase tracking-[0.16em] text-paper/60">
                          <span>{project.industry}</span>
                          <span>{project.displayUrl}</span>
                        </div>
                        <div className="my-auto py-4">
                          <p className="font-display text-3xl sm:text-4xl text-paper">
                            {project.name}
                          </p>
                          <p className="mt-3 max-w-md text-sm text-paper/70">
                            {project.designStyle}
                          </p>
                        </div>
                        <div className="flex items-center justify-between border-t border-line-dark pt-4 text-xs text-orange">
                          <span>Live website</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </div>
                      </div>
                    )}
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                    <span className="absolute right-4 top-4 rounded-full bg-navy/90 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-paper backdrop-blur-xs">
                      {project.index}
                    </span>
                  </a>
                </div>

                <div
                  className={`lg:col-span-5 ${
                    isEven ? "lg:order-2 lg:pl-4" : "lg:order-1 lg:pr-4"
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em]">
                    <span className="text-orange">{project.category}</span>
                    <span className="text-muted">•</span>
                    <span className="text-muted">{project.industry}</span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.08] text-navy">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-orange"
                    >
                      {project.name}
                    </a>
                  </h2>

                  {project.location && (
                    <p className="mt-1.5 text-xs font-medium text-muted">
                      {project.location}
                    </p>
                  )}

                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy/80">
                    {project.description}
                  </p>

                  <dl className="mt-6 space-y-3 border-t border-line pt-5 text-xs sm:text-sm">
                    <div>
                      <dt className="font-semibold text-navy">Notable features</dt>
                      <dd className="mt-0.5 leading-relaxed text-muted">
                        {project.notableFeatures}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-navy">Interaction highlights</dt>
                      <dd className="mt-0.5 leading-relaxed text-muted">
                        {project.interactionHighlights}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-underline text-sm font-semibold text-navy transition-colors hover:text-orange"
                    >
                      Explore Live Website
                      <ArrowUpRight className="h-4 w-4 text-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                    <span className="text-xs text-muted">{project.displayUrl}</span>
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
