"use client";

import { useEffect, useState } from "react";

// Seconds into each video the teaser starts, to skip cold opens and logos.
const TEASER_START = 8;

// Muted, chromeless YouTube playback used as a hover teaser. It stays
// invisible until the player has had a moment to start, so the thumbnail
// underneath covers the load and YouTube's title bar never shows.
export default function TeaserVideo({ id }: { id: string }) {
  const [loaded, setLoaded] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const t = setTimeout(() => setVisible(true), 900);
    return () => clearTimeout(t);
  }, [loaded]);

  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    controls: "0",
    loop: "1",
    playlist: id,
    playsinline: "1",
    rel: "0",
    modestbranding: "1",
    disablekb: "1",
    iv_load_policy: "3",
    start: String(TEASER_START),
  });

  return (
    // Container units let the 16:9 player cover the whole section and get
    // scaled up a little so YouTube's edge UI is cropped off.
    <div className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
        title=""
        aria-hidden="true"
        tabIndex={-1}
        allow="autoplay; encrypted-media"
        onLoad={() => setLoaded(true)}
        className={`absolute top-1/2 left-1/2 h-[max(56.25cqw,100cqh)] w-[max(100cqw,177.78cqh)] -translate-x-1/2 -translate-y-1/2 scale-[1.2] border-0 transition-opacity duration-700 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
