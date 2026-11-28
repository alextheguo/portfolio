"use client";

import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import { HOME_REEL_ID } from "@/data/projects";

export default function PlayReelButton({ className = "" }: { className?: string }) {
  const { openVideo } = useVideoLightbox();

  return (
    <button
      type="button"
      onClick={() =>
        openVideo({ src: HOME_REEL_ID, title: "Alexander Guo 2026 Director Reel", type: "youtube" })
      }
      className={`inline-flex items-center gap-3 text-[11px] font-bold tracking-[3px] transition-opacity hover:opacity-70 ${className}`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-current">
        <svg width="11" height="12" viewBox="0 0 14 16" fill="currentColor" aria-hidden="true" className="ml-0.5">
          <path d="M0 0L14 8L0 16V0Z" />
        </svg>
      </span>
      PLAY REEL
    </button>
  );
}
