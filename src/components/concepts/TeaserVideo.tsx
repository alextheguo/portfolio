"use client";

import { useEffect, useRef, useState } from "react";

// Seconds into each video the teaser starts, to skip cold opens and logos.
const TEASER_START = 8;
// YouTube's mobile player flashes its own pause/skip buttons for a few
// seconds after it starts, even with controls off, so on touch screens the
// thumbnail stays up until they've faded.
const TOUCH_REVEAL_DELAY_MS = 3800;

// Muted, chromeless YouTube playback used as a teaser. It stays invisible
// until YouTube reports the video is actually playing, so the thumbnail
// underneath covers the load and no spinner or title bar ever shows. If
// playback never starts (autoplay blocked), the thumbnail simply stays.
export default function TeaserVideo({ id }: { id: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const revealDelay = window.matchMedia("(hover: none)").matches ? TOUCH_REVEAL_DELAY_MS : 0;
    let revealTimer: ReturnType<typeof setTimeout> | undefined;

    // YouTube's embed only starts sending player events after the page
    // says it's listening, so keep asking until the player answers.
    let answered = false;
    const listen = setInterval(() => {
      frame.contentWindow?.postMessage(
        JSON.stringify({ event: "listening", id, channel: "widget" }),
        "*",
      );
    }, 250);

    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.contentWindow || typeof e.data !== "string") return;
      let data: { event?: string; info?: unknown };
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      if (!answered) {
        answered = true;
        clearInterval(listen);
      }
      const state =
        data.event === "onStateChange"
          ? data.info
          : data.event === "infoDelivery"
            ? (data.info as { playerState?: number } | undefined)?.playerState
            : undefined;
      if (state === 1 && !revealTimer) {
        // 1 = playing
        revealTimer = setTimeout(() => setVisible(true), revealDelay);
      }
    };

    window.addEventListener("message", onMessage);
    return () => {
      clearInterval(listen);
      clearTimeout(revealTimer);
      window.removeEventListener("message", onMessage);
    };
  }, [id]);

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
    enablejsapi: "1",
    start: String(TEASER_START),
  });

  return (
    // Container units let the 16:9 player cover the whole section and get
    // scaled up a little so YouTube's edge UI is cropped off.
    <div className="pointer-events-none absolute inset-0 overflow-hidden [container-type:size]">
      <iframe
        ref={frameRef}
        src={`https://www.youtube-nocookie.com/embed/${id}?${params}`}
        title=""
        aria-hidden="true"
        tabIndex={-1}
        allow="autoplay; encrypted-media"
        className={`absolute top-1/2 left-1/2 h-[max(56.25cqw,100cqh)] w-[max(100cqw,177.78cqh)] -translate-x-1/2 -translate-y-1/2 scale-[1.2] border-0 transition-opacity duration-500 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
