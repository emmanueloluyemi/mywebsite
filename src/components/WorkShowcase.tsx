"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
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
      <div className="mb-14 flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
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
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-250 ${
                  isActive
                    ? "bg-navy text-paper -translate-y-0.5"
                    : "border border-navy/20 bg-transparent text-navy hover:border-orange hover:text-orange hover:-translate-y-0.5"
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
          {filtered.length} {filtered.length === 1 ? "project" : "projects"}
        </p>
      </div>

      {/* Editorial Alternating Showcase */}
      <div key={activeCategory} className="space-y-20 md:space-y-24">
        {filtered.map((project, idx) => {
          const isEven = idx % 2 === 0;
          const isHeroRow = activeCategory === "All" && idx === 0;
          const delayStyle = { animationDelay: `${Math.min(idx * 65, 390)}ms` };

          if (isHeroRow) {
            return (
              <article
                key={project.id}
                style={delayStyle}
                className="work-item-enter group border-b border-line pb-16 md:pb-20"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} (${project.displayUrl}), opens in a new tab`}
                  className="relative block aspect-[16/9] w-full overflow-hidden border border-line bg-navy transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
                >
                  <Image
                    src={project.image}
                    alt={`Screenshot of ${project.name} website`}
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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
                    </p>
                    <h2 className="mt-3 font-display text-3xl sm:text-5xl leading-[1.06] text-navy">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-title-link hover:text-orange"
                      >
                        {project.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-navy/80">
                      {project.description}
                    </p>
                  </div>

                  <div className="lg:col-span-6 space-y-6 lg:pl-8">
                    {(project.role || project.workPerformed || project.year || project.results) && (
                      <dl className="grid gap-3 border-t border-line pt-4 sm:grid-cols-2 text-xs text-navy/80">
                        {project.role && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.1em] text-muted">Role</dt>
                            <dd className="mt-1">{project.role}</dd>
                          </div>
                        )}
                        {project.year && (
                          <div>
                            <dt className="font-semibold uppercase tracking-[0.1em] text-muted">Year</dt>
                            <dd className="mt-1">{project.year}</dd>
                          </div>
                        )}
                        {project.workPerformed && (
                          <div className="sm:col-span-2">
                            <dt className="font-semibold uppercase tracking-[0.1em] text-muted">Work performed</dt>
                            <dd className="mt-1">{project.workPerformed}</dd>
                          </div>
                        )}
                        {project.results && (
                          <div className="sm:col-span-2">
                            <dt className="font-semibold uppercase tracking-[0.1em] text-muted">Outcome</dt>
                            <dd className="mt-1">{project.results}</dd>
                          </div>
                        )}
                      </dl>
                    )}

                    <ul className="grid gap-2.5 border-t border-line pt-4 sm:grid-cols-2 text-sm text-navy/85">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-btn pill-btn-primary-light"
                    >
                      Visit Website ({project.displayUrl})
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={project.id}
              style={delayStyle}
              className="work-item-enter group grid gap-8 border-b border-line pb-16 md:pb-20 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              <div
                className={`lg:col-span-7 ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative block aspect-[16/10] w-full overflow-hidden border border-line bg-navy transition-transform duration-500 ease-out group-hover:-translate-y-0.5"
                >
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/40 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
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
                  <span className="text-muted" aria-hidden="true">•</span>
                  <span className="text-muted">{project.industry}</span>
                </div>

                <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.08] text-navy">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-title-link hover:text-orange"
                  >
                    {project.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h2>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-navy/80">
                  {project.description}
                </p>

                {(project.role || project.workPerformed || project.year || project.results) && (
                  <dl className="mt-4 grid gap-2 text-xs text-navy/80">
                    {project.role && (
                      <div>
                        <dt className="inline font-semibold text-navy">Role: </dt>
                        <dd className="inline">{project.role}</dd>
                      </div>
                    )}
                    {project.year && (
                      <div>
                        <dt className="inline font-semibold text-navy">Year: </dt>
                        <dd className="inline">{project.year}</dd>
                      </div>
                    )}
                    {project.workPerformed && (
                      <div>
                        <dt className="inline font-semibold text-navy">Work performed: </dt>
                        <dd className="inline">{project.workPerformed}</dd>
                      </div>
                    )}
                    {project.results && (
                      <div>
                        <dt className="inline font-semibold text-navy">Outcome: </dt>
                        <dd className="inline">{project.results}</dd>
                      </div>
                    )}
                  </dl>
                )}

                <ul className="mt-6 space-y-2 border-t border-line pt-5 text-xs sm:text-sm text-navy/85">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-underline text-sm font-semibold text-navy transition-colors hover:text-orange"
                  >
                    Explore Live Website
                    <ArrowUpRight className="h-4 w-4 text-orange transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <span className="text-xs text-muted">{project.displayUrl}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
