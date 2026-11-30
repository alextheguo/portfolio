"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { preconnect } from "react-dom";
import CleanYouTubePlayer, { loadYouTubeApi } from "@/components/CleanYouTubePlayer";
import { videoAspect } from "@/data/projects";

type LightboxVideo = {
  src: string;
  title: string;
  type: "youtube" | "local";
  // When present, a panel beside the player (below it on phones) shows the
  // project's details and Alexander's credits.
  details?: { label?: string; description?: string; credits?: string[] };
};

const VideoLightboxContext = createContext<{
  openVideo: (video: LightboxVideo) => void;
} | null>(null);

export function useVideoLightbox() {
  const ctx = useContext(VideoLightboxContext);
  if (!ctx) throw new Error("useVideoLightbox must be used within VideoLightboxProvider");
  return ctx;
}

export default function VideoLightboxProvider({ children }: { children: React.ReactNode }) {
  const [video, setVideo] = useState<LightboxVideo | null>(null);
  // Open the connection to YouTube early, so the player starts faster.
  preconnect("https://www.youtube.com");

  const openVideo = useCallback((v: LightboxVideo) => setVideo(v), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  // Load YouTube's player API once the page has settled, so opening a video
  // only has to fetch the video itself.
  useEffect(() => {
    const warm = () => void loadYouTubeApi();
    // Safari has no requestIdleCallback.
    if (typeof window.requestIdleCallback === "function") {
      const handle = window.requestIdleCallback(warm, { timeout: 2500 });
      return () => window.cancelIdleCallback(handle);
    }
    const timer = window.setTimeout(warm, 1500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!video) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      // In fullscreen, Escape only leaves fullscreen.
      if (e.key === "Escape" && !document.fullscreenElement) closeVideo();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [video, closeVideo]);

  return (
    <VideoLightboxContext.Provider value={{ openVideo }}>
      {children}
      {video && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#0b0b0b]/[0.97]"
          onClick={closeVideo}
        >
          <button
            type="button"
            onClick={closeVideo}
            aria-label="Close"
            className="fixed top-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl leading-none text-white transition-colors hover:bg-white/20 sm:top-8 sm:right-8"
          >
            ×
          </button>
          <div className="flex min-h-full items-center justify-center px-4 pt-20 pb-10 sm:p-10">
            <div
              role="dialog"
              aria-modal="true"
              aria-label={video.title}
              onClick={(e) => e.stopPropagation()}
              className={`flex w-full flex-col gap-7 ${
                video.details ? "max-w-[1400px] lg:flex-row lg:items-center lg:gap-12" : "max-w-5xl"
              }`}
            >
              {/* Sized to the video's own shape, and never taller than the screen. */}
              <div
                className="mx-auto w-full lg:min-w-0 lg:flex-1"
                style={{
                  aspectRatio: videoAspect(video.src),
                  maxWidth: `calc((100svh - 140px) * ${videoAspect(video.src).toFixed(4)})`,
                }}
              >
                {video.type === "local" ? (
                  <video
                    src={video.src}
                    className="h-full w-full bg-black"
                    controls
                    autoPlay
                    playsInline
                    title={video.title}
                  />
                ) : (
                  <CleanYouTubePlayer key={video.src} id={video.src} title={video.title} />
                )}
              </div>
              {video.details && <VideoDetails title={video.title} {...video.details} />}
            </div>
          </div>
        </div>
      )}
    </VideoLightboxContext.Provider>
  );
}

function VideoDetails({
  title,
  label,
  description,
  credits,
}: {
  title: string;
  label?: string;
  description?: string;
  credits?: string[];
}) {
  return (
    <aside className="flex flex-col text-white lg:w-[300px] lg:shrink-0">
      {label && (
        <div className="text-[11px] font-bold tracking-[2px] text-white/50 uppercase">{label}</div>
      )}
      <h2 className="mt-3 text-[clamp(28px,3vw,40px)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-[14px] leading-[1.65] font-medium text-white/65">{description}</p>
      )}
      {credits && credits.length > 0 && (
        <div className="mt-8 border-t border-white/12 pt-6">
          <div className="text-[11px] font-bold tracking-[2px] text-white/50">CREDITS</div>
          <div className="mt-3 text-[15px] font-bold">Alexander Guo</div>
          <ul className="mt-2 flex flex-col gap-1.5 text-[14px] font-medium text-white/70">
            {credits.map((role) => (
              <li key={role} className="flex items-center gap-2.5">
                <span className="h-1 w-1 rounded-full bg-[#ffd964]" aria-hidden="true" />
                {role}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
