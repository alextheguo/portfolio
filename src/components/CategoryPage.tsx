"use client";

import Link from "next/link";
import { youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useTeaserPlayback } from "@/components/useTeaserPlayback";
import { WORK, type WorkItem } from "@/data/work";

const ORDER: WorkItem["category"][] = ["COMMERCIAL", "NARRATIVE", "ACTING"];

// Hover label on each card, worded for what the category holds.
const WATCH_LABEL: Record<WorkItem["category"], string> = {
  COMMERCIAL: "WATCH COMMERCIAL",
  NARRATIVE: "WATCH FILM",
  ACTING: "WATCH REEL",
};

// A category page (commercial, narrative or acting): a huge
// title, then a clean grid where each card plays its teaser clip on hover
// (or when centered on touch screens) and opens the full film on click.
export default function CategoryPage({ category }: { category: WorkItem["category"] }) {
  const { openVideo } = useVideoLightbox();
  const items = WORK.filter((w) => w.category === category);
  const { playing, setPlaying, activate, stop, containerRef, targetRefs, videoRefs } =
    useTeaserPlayback(null);

  const next = ORDER[(ORDER.indexOf(category) + 1) % ORDER.length];
  const single = items.length === 1;

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <SiteHeader />

      <div className="page-frame px-5 pt-14 pb-10 sm:px-8 sm:pt-20 sm:pb-16">
        <div className="text-[11px] font-bold tracking-[2px] text-white/50">
          {String(items.length).padStart(2, "0")} {items.length === 1 ? "FILM" : "FILMS"}
        </div>
        <h1 className="mt-3 text-[clamp(52px,13vw,187px)] leading-[0.82] font-black tracking-[-0.06em]">
          {category}
        </h1>
      </div>

      <section
        ref={containerRef}
        className="page-frame grid grid-cols-1 gap-x-5 gap-y-12 px-5 pb-24 sm:grid-cols-2 sm:gap-y-16 sm:px-8 sm:pb-32"
      >
        {items.map((w, i) => {
          const featured = i === 0 && (single || items.length > 2);
          const live = playing === i;
          return (
            <button
              key={w.id}
              ref={(el) => {
                targetRefs.current[i] = el;
              }}
              type="button"
              onPointerEnter={(e) => e.pointerType !== "touch" && activate(i)}
              onPointerLeave={(e) => e.pointerType !== "touch" && stop()}
              onFocus={() => activate(i)}
              onBlur={stop}
              onClick={() => openVideo({ src: w.id, title: w.name, type: "youtube" })}
              className={`group text-left ${featured ? "sm:col-span-2" : ""}`}
            >
              <div
                className={`relative w-full overflow-hidden bg-[#1a1a1a] ${
                  featured ? "aspect-video sm:aspect-[2/1]" : "aspect-video"
                }`}
              >
                <img
                  src={youtubeThumb(w.id)}
                  onError={handleThumbFallback}
                  alt={w.name}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <video
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  src={w.teaser}
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                  disablePictureInPicture
                  disableRemotePlayback
                  tabIndex={-1}
                  onPlaying={() => setPlaying(i)}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
                    live ? "opacity-100" : "opacity-0"
                  }`}
                />
                <span
                  className={`absolute bottom-4 left-4 flex items-center gap-2 text-[11px] font-bold tracking-[2px] text-[#ffd964] [text-shadow:0_1px_10px_rgba(0,0,0,0.85)] transition-opacity duration-200 sm:bottom-5 sm:left-5 ${
                    live ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <svg
                    width="9"
                    height="10"
                    viewBox="0 0 14 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M0 0L14 8L0 16V0Z" />
                  </svg>
                  {WATCH_LABEL[category]}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-6">
                <h2
                  className={`font-black tracking-[-0.04em] uppercase leading-[0.95] ${
                    featured ? "text-[clamp(28px,3.6vw,54px)]" : "text-[clamp(24px,2.4vw,36px)]"
                  }`}
                >
                  {w.name}
                </h2>
                <span className="shrink-0 text-[11px] font-bold tracking-[2px] text-white/45">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              {w.client && (
                <div className="mt-2 text-[11px] font-bold tracking-[2px] text-white/55">
                  {w.client.toUpperCase()}
                </div>
              )}
              {w.description && (
                <p className="mt-2 max-w-[560px] text-[14px] leading-[1.6] font-medium text-white/60">
                  {w.description}
                </p>
              )}
            </button>
          );
        })}
      </section>

      <Link href={`/${next.toLowerCase()}`} className="group block border-t border-white/12">
        <div className="page-frame px-5 py-16 sm:px-8 sm:py-24">
          <div className="text-[11px] font-bold tracking-[2px] text-white/50">NEXT</div>
          <div className="mt-3 text-[clamp(44px,9vw,130px)] leading-[0.85] font-black tracking-[-0.06em] text-white/30 transition-colors duration-300 group-hover:text-white">
            {next} →
          </div>
        </div>
      </Link>

      <SiteFooter />
    </div>
  );
}
