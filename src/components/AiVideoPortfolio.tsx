"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import {
  AI_VIDEO_CATEGORIES,
  PUBLISHED_AI_VIDEOS,
  type AiVideoCategory,
  type AiVideoProject,
} from "@/data/ai-videos";

export default function AiVideoPortfolio() {
  const [activeCategory, setActiveCategory] = useState<"All" | AiVideoCategory>(
    "All"
  );
  const [activeVideo, setActiveVideo] = useState<AiVideoProject | null>(null);

  const filtered =
    activeCategory === "All"
      ? PUBLISHED_AI_VIDEOS
      : PUBLISHED_AI_VIDEOS.filter((v) => v.category === activeCategory);

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeVideo]);

  return (
    <div>
      {/* Filter Bar */}
      <div className="mb-12 flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="flex flex-wrap gap-2.5"
          role="tablist"
          aria-label="Filter AI video projects by category"
        >
          {AI_VIDEO_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? PUBLISHED_AI_VIDEOS.length
                : PUBLISHED_AI_VIDEOS.filter((v) => v.category === category)
                    .length;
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
          {filtered.length} {filtered.length === 1 ? "video" : "videos"}
        </p>
      </div>

      {/* Vertical 9:16 Poster Grid — no videos loaded until clicked */}
      <div
        key={activeCategory}
        className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((video, idx) => (
          <article
            key={video.id}
            style={{ animationDelay: `${Math.min(idx * 55, 330)}ms` }}
            className="work-item-enter group flex h-full flex-col"
          >
            <button
              type="button"
              onClick={() => setActiveVideo(video)}
              aria-label={`Play ${video.title} (${video.durationLabel})`}
              className="relative block aspect-[9/16] w-full overflow-hidden border border-line bg-navy text-left focus-visible:outline-orange"
            >
              <Image
                src={video.poster}
                alt={`Opening frame preview of ${video.title}`}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-transparent transition-opacity duration-300 group-hover:from-navy/80"
                aria-hidden="true"
              />

              {/* Index & Duration Badges */}
              <div className="absolute inset-x-4 top-4 flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] text-paper">
                <span className="rounded-full bg-navy/85 px-3 py-1 backdrop-blur-xs">
                  {video.index}
                </span>
                <span className="rounded-full bg-navy/85 px-3 py-1 tabular-nums backdrop-blur-xs">
                  {video.durationLabel} · {video.aspectRatio}
                </span>
              </div>

              {/* Play Button Overlay */}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-orange text-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <Play className="ml-0.5 h-6 w-6 fill-navy" aria-hidden="true" />
                </span>
              </span>

              <span className="absolute inset-x-4 bottom-4 text-xs font-medium uppercase tracking-[0.12em] text-paper/90">
                Click to play video
              </span>
            </button>

            <div className="mt-5 flex flex-1 flex-col">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange">
                {video.category}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-snug text-navy">
                <button
                  type="button"
                  onClick={() => setActiveVideo(video)}
                  className="text-left transition-colors hover:text-orange"
                >
                  {video.title}
                </button>
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-navy/80 flex-1">
                {video.description}
              </p>
              {video.note && (
                <p className="mt-3 text-xs italic text-muted">{video.note}</p>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Accessible Video Player Modal (loads MP4 only on demand, no autoplay with sound) */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-navy/95 p-4 sm:p-6"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-line-dark bg-navy text-paper shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line-dark px-5 py-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-orange">
                  {activeVideo.category} · {activeVideo.durationLabel}
                </p>
                <h3
                  id="video-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl text-paper"
                >
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper/25 text-paper transition-colors hover:border-orange hover:text-orange"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center bg-black p-3 sm:p-4">
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                playsInline
                preload="metadata"
                className="max-h-[68vh] w-auto rounded bg-black"
              >
                Your browser does not support embedded video playback.
              </video>
            </div>

            <div className="border-t border-line-dark px-5 py-4 text-sm text-paper/80">
              <p>{activeVideo.description}</p>
              {activeVideo.note && (
                <p className="mt-1.5 text-xs text-paper/55">
                  {activeVideo.note}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
