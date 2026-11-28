"use client";

import { useEffect, useRef, useState } from "react";
import { IN_DEVELOPMENT, youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";

// "What's next": full-bleed teaser of the project in development, which plays
// only while the section is on screen.
export default function InDevelopment() {
  const { openVideo } = useVideoLightbox();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const { id, title, logline, videoLabel } = IN_DEVELOPMENT;

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const open = () => openVideo({ src: id, title: `${title} Launch Video`, type: "youtube" });

  return (
    <section
      id="next"
      ref={sectionRef}
      className="relative flex min-h-[85svh] flex-col overflow-hidden"
    >
      <img
        src={youtubeThumb(id)}
        onError={handleThumbFallback}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-[3px]"
      />
      <video
        ref={videoRef}
        src={`/teasers/${id}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        onPlaying={() => setPlaying(true)}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/50" />

      <div className="page-frame relative z-10 flex flex-1 flex-col justify-between gap-16 px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex items-center justify-between text-[11px] font-bold tracking-[2px]">
          <span className="text-white/60">WHAT&apos;S NEXT</span>
          <span className="flex items-center gap-2 text-[#ffd964]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffd964]" aria-hidden="true" />
            IN DEVELOPMENT
          </span>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-[clamp(52px,13vw,187px)] leading-[0.82] font-black tracking-[-0.06em] uppercase">
            {title}
          </h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[460px] text-[15px] leading-[1.65] font-medium text-white/70">
              {logline}
            </p>
            <button
              type="button"
              onClick={open}
              className="inline-flex w-fit shrink-0 items-center gap-3 text-[11px] font-bold tracking-[3px] transition-colors hover:text-[#ffd964]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current">
                <svg
                  width="11"
                  height="12"
                  viewBox="0 0 14 16"
                  fill="currentColor"
                  aria-hidden="true"
                  className="ml-0.5"
                >
                  <path d="M0 0L14 8L0 16V0Z" />
                </svg>
              </span>
              {videoLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
