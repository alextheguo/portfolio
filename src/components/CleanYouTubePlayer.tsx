"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { youtubeThumb, handleThumbFallback, videoAspect } from "@/data/projects";

// Just the footage: YouTube's own UI (title bar, logo, "watch on YouTube",
// pause and end-screen suggestions) is kept out of view and out of reach, and
// the site draws its own controls.
//
// How: the visible box has the video's own shape, and the iframe is three
// times taller than it and centered on it. YouTube letterboxes the video in the middle of the iframe, which is
// exactly the visible box, while its overlays sit at the iframe's top and
// bottom edges, clipped away. The iframe never receives pointer events.

type YTPlayer = {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  setVolume(volume: number): void;
  getCurrentTime(): number;
  getDuration(): number;
  destroy(): void;
};

type YTEvent = { target: YTPlayer; data: number };

type YTNamespace = {
  Player: new (
    el: HTMLElement,
    options: {
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: { onReady: (e: YTEvent) => void; onStateChange: (e: YTEvent) => void };
    },
  ) => YTPlayer;
};

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const PLAYING = 1;
const BUFFERING = 3;
const PAUSED = 2;
const ENDED = 0;

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi() {
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      resolve(window.YT!);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.appendChild(script);
  });
  return apiPromise;
}

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export default function CleanYouTubePlayer({ id, title }: { id: string; title: string }) {
  const shellRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const hideTimer = useRef<number | undefined>(undefined);

  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(true);
  const [muted, setMuted] = useState(false);
  const stateRef = useRef(-1);
  const ratio = videoAspect(id);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  // Only ever mounted after a click, so reading the document here is safe.
  // (iPhone Safari can't fullscreen an element; the button is hidden there.)
  const [canFullscreen] = useState(
    () => typeof document !== "undefined" && Boolean(document.fullscreenEnabled),
  );

  // Create the player.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let cancelled = false;
    let fallbackTimer: number | undefined;
    const mount = document.createElement("div");
    frame.appendChild(mount);

    loadYouTubeApi().then((YT) => {
      if (cancelled) return;
      playerRef.current = new YT.Player(mount, {
        videoId: id,
        width: "100%",
        height: "100%",
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          rel: 0,
          iv_load_policy: 3,
          playsinline: 1,
          modestbranding: 1,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            setDuration(e.target.getDuration());
            e.target.playVideo();
            // Sound on by default. Browsers that refuse to autoplay with sound
            // (iPhone, Safari) leave the player sitting unstarted, so fall back
            // to muted playback with a "tap for sound" button.
            fallbackTimer = window.setTimeout(() => {
              if (cancelled) return;
              if (stateRef.current !== PLAYING && stateRef.current !== BUFFERING) {
                e.target.mute();
                e.target.playVideo();
                setMuted(true);
              }
            }, 1500);
          },
          onStateChange: (e) => {
            stateRef.current = e.data;
            if (e.data === PLAYING) {
              setStarted(true);
              setPaused(false);
              setDuration(e.target.getDuration());
            } else if (e.data === PAUSED) {
              setPaused(true);
            } else if (e.data === ENDED) {
              // Fallback if the end wasn't caught early: back to the start.
              e.target.seekTo(0, true);
              e.target.pauseVideo();
              setPaused(true);
              setTime(0);
              setStarted(false);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(fallbackTimer);
      playerRef.current?.destroy();
      playerRef.current = null;
      frame.replaceChildren();
    };
  }, [id]);

  // Track progress, and stop just before the end so YouTube's end screen of
  // suggested videos never appears.
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const t = player.getCurrentTime();
      const d = player.getDuration();
      if (d && t >= d - 0.4) {
        player.pauseVideo();
        player.seekTo(0, true);
        setPaused(true);
        setTime(0);
        setStarted(false);
      } else {
        setTime(t);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (paused) player.playVideo();
    else player.pauseVideo();
  }, [paused]);

  const toggleMute = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    if (muted) {
      player.unMute();
      player.setVolume(100);
    } else {
      player.mute();
    }
    setMuted(!muted);
  }, [muted]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else shellRef.current?.requestFullscreen();
  }, []);

  const seek = useCallback((t: number) => {
    playerRef.current?.seekTo(t, true);
    setTime(t);
  }, []);

  // Keyboard: space/K play-pause, arrows skip 5s, M sound, F fullscreen.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea")) return;
      const key = e.key.toLowerCase();
      if (key === "k" || (key === " " && !target.closest("button"))) {
        e.preventDefault();
        togglePlay();
      } else if (key === "arrowright" || key === "arrowleft") {
        e.preventDefault();
        const t = playerRef.current?.getCurrentTime() ?? 0;
        seek(Math.min(Math.max(t + (key === "arrowright" ? 5 : -5), 0), duration));
      } else if (key === "m") {
        toggleMute();
      } else if (key === "f" && canFullscreen) {
        toggleFullscreen();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [togglePlay, toggleMute, toggleFullscreen, seek, duration, canFullscreen]);

  // Controls fade out while playing and come back on movement.
  const showControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setControlsVisible(false), 2500);
  }, []);
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const controlsShown = paused || controlsVisible;
  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div
      ref={shellRef}
      onPointerMove={showControls}
      className={`h-full w-full bg-black ${fullscreen ? "flex items-center justify-center" : ""} ${
        controlsShown ? "" : "cursor-none"
      }`}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: ratio,
          ...(fullscreen ? { width: `min(100vw, ${(ratio * 100).toFixed(2)}vh)` } : {}),
        }}
      >
        <div
          ref={frameRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[-100%] h-[300%] [&>iframe]:h-full [&>iframe]:w-full"
        />

        {/* Poster until the first frame plays, so no YouTube UI flashes. */}
        {!started && (
          <img
            src={youtubeThumb(id)}
            onError={handleThumbFallback}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        {/* Click anywhere on the picture to play or pause. */}
        <button
          type="button"
          onClick={() => {
            togglePlay();
            showControls();
          }}
          aria-label={paused ? `Play ${title}` : `Pause ${title}`}
          className="absolute inset-0 flex items-center justify-center"
        >
          {paused && (
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-black/30 text-white backdrop-blur-sm">
              <svg
                width="16"
                height="18"
                viewBox="0 0 14 16"
                fill="currentColor"
                aria-hidden="true"
                className="ml-1"
              >
                <path d="M0 0L14 8L0 16V0Z" />
              </svg>
            </span>
          )}
        </button>

        {started && muted && (
          <button
            type="button"
            onClick={toggleMute}
            className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-black/60 px-3.5 py-2 text-[10px] font-bold tracking-[2px] text-white backdrop-blur-sm transition-colors hover:text-[#ffd964]"
          >
            <SoundIcon muted />
            TAP FOR SOUND
          </button>
        )}

        <div
          className={`absolute inset-x-0 bottom-0 flex items-center gap-4 bg-gradient-to-t from-black/80 to-transparent px-4 pt-10 pb-3 text-white transition-opacity duration-300 ${
            controlsShown ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <button
            type="button"
            onClick={togglePlay}
            aria-label={paused ? "Play" : "Pause"}
            className="transition-colors hover:text-[#ffd964]"
          >
            {paused ? (
              <svg
                width="13"
                height="15"
                viewBox="0 0 14 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M0 0L14 8L0 16V0Z" />
              </svg>
            ) : (
              <svg
                width="13"
                height="15"
                viewBox="0 0 14 16"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M1 0h4v16H1zM9 0h4v16H9z" />
              </svg>
            )}
          </button>

          <div className="relative h-1 flex-1">
            <div className="absolute inset-0 rounded-full bg-white/25" />
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#ffd964]"
              style={{ width: `${progress}%` }}
            />
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={time}
              onChange={(e) => seek(Number(e.target.value))}
              aria-label="Seek"
              className="absolute inset-x-0 -top-2 h-5 w-full cursor-pointer opacity-0"
            />
          </div>

          <span className="shrink-0 text-[11px] font-bold tracking-[1px] text-white/80 tabular-nums">
            {formatTime(time)} / {formatTime(duration)}
          </span>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className="transition-colors hover:text-[#ffd964]"
          >
            <SoundIcon muted={muted} />
          </button>

          {canFullscreen && (
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={fullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="transition-colors hover:text-[#ffd964]"
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                {fullscreen ? (
                  <path d="M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5" />
                ) : (
                  <path d="M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5" />
                )}
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SoundIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      width="16"
      height="15"
      viewBox="0 0 18 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path d="M2 5.5h3L9.5 2v12L5 10.5H2z" fill="currentColor" stroke="none" />
      {muted ? (
        <path d="M12.5 5.5l4.5 5M17 5.5l-4.5 5" strokeLinecap="round" />
      ) : (
        <path d="M12.5 5a4.5 4.5 0 0 1 0 6M14.5 2.5a8 8 0 0 1 0 11" strokeLinecap="round" />
      )}
    </svg>
  );
}
