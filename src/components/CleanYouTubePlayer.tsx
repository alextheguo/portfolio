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

// Also called once the page is idle, so the API is already loaded by the time
// someone opens a video and playback starts sooner.
export function loadYouTubeApi() {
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
  // Real browser fullscreen, where the browser allows it on an element.
  const [fullscreen, setFullscreen] = useState(false);
  // iPhone Safari only lets its own video player go fullscreen, and the video
  // is inside YouTube's frame, so there the player fills the screen itself.
  const [expanded, setExpanded] = useState(false);
  // Only ever mounted after a click, so reading the browser here is safe.
  const [canFullscreen] = useState(
    () => typeof document !== "undefined" && Boolean(document.fullscreenEnabled),
  );
  const [isIOS] = useState(
    () =>
      typeof navigator !== "undefined" &&
      (/iPad|iPhone|iPod/.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)),
  );
  const [portrait, setPortrait] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(orientation: portrait)").matches,
  );
  const startedRef = useRef(false);
  const fallbackRef = useRef<(() => void) | null>(null);
  // Set only if the browser refuses to start the video even muted (iPhone in
  // Low Power Mode), so a play button is shown instead of the loading ring.
  const [needsTap, setNeedsTap] = useState(false);

  // Create the player.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let cancelled = false;
    const timers: number[] = [];
    let fellBack = false;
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
          // iPhones never allow a video in a frame to start with sound, so
          // start muted there and offer "tap for sound".
          mute: isIOS ? 1 : 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (e) => {
            setDuration(e.target.getDuration());
            if (isIOS) setMuted(true);
            e.target.playVideo();
            // Sound on by default. A browser that refuses to start with sound
            // (Safari on Mac, some phones) leaves the player paused or
            // unstarted, so fall back to muted playback with "tap for sound".
            const fallBack = () => {
              if (cancelled || startedRef.current) return;
              if (fellBack) {
                // Already tried muted and it still won't start.
                setNeedsTap(true);
                return;
              }
              fellBack = true;
              e.target.mute();
              e.target.playVideo();
              setMuted(true);
              timers.push(window.setTimeout(fallBack, 2500));
            };
            fallbackRef.current = fallBack;
            timers.push(
              window.setTimeout(() => {
                // Still loading counts as allowed; give it longer.
                if (stateRef.current !== BUFFERING) fallBack();
              }, 1500),
              window.setTimeout(fallBack, 4000),
            );
          },
          onStateChange: (e) => {
            stateRef.current = e.data;
            // Paused before it ever played means the browser blocked it.
            if (e.data === PAUSED && !startedRef.current) fallbackRef.current?.();
            if (e.data === PLAYING) startedRef.current = true;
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
              setNeedsTap(true);
            }
          },
        },
      });
    });

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      playerRef.current?.destroy();
      playerRef.current = null;
      frame.replaceChildren();
    };
  }, [id, isIOS]);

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
        // Finished: show the play button to watch again, not a loading ring.
        setNeedsTap(true);
      } else {
        setTime(t);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const onChange = () => {
      const isFull = document.fullscreenElement === shellRef.current;
      setFullscreen(isFull);
      if (!isFull) lockableOrientation()?.unlock?.();
    };
    document.addEventListener("fullscreenchange", onChange);
    const media = window.matchMedia("(orientation: portrait)");
    const onOrientation = () => setPortrait(media.matches);
    media.addEventListener("change", onOrientation);
    return () => {
      document.removeEventListener("fullscreenchange", onChange);
      media.removeEventListener("change", onOrientation);
    };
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
    if (expanded) {
      setExpanded(false);
    } else if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (!canFullscreen || !shellRef.current) {
      setExpanded(true);
    } else {
      shellRef.current.requestFullscreen().then(
        // On Android, turn a landscape video sideways to fill the screen.
        () => {
          if (ratio > 1)
            lockableOrientation()
              ?.lock?.("landscape")
              .catch(() => {});
        },
        // Refused (some embedded browsers): fill the screen ourselves instead.
        () => setExpanded(true),
      );
    }
  }, [canFullscreen, ratio, expanded]);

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
      if (key === "escape" && expanded) {
        // Leave the filled screen without closing the video.
        e.stopPropagation();
        setExpanded(false);
        return;
      }
      if (key === "k" || (key === " " && !target.closest("button"))) {
        e.preventDefault();
        togglePlay();
      } else if (key === "arrowright" || key === "arrowleft") {
        e.preventDefault();
        const t = playerRef.current?.getCurrentTime() ?? 0;
        seek(Math.min(Math.max(t + (key === "arrowright" ? 5 : -5), 0), duration));
      } else if (key === "m") {
        toggleMute();
      } else if (key === "f") {
        toggleFullscreen();
      }
    };
    // Capture on the document so Escape is handled before the popup's own
    // Escape-to-close listener on the window.
    document.addEventListener("keydown", onKeyDown, true);
    return () => document.removeEventListener("keydown", onKeyDown, true);
  }, [togglePlay, toggleMute, toggleFullscreen, seek, duration, expanded]);

  // Controls fade out while playing and come back on movement.
  const showControls = useCallback(() => {
    setControlsVisible(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setControlsVisible(false), 2500);
  }, []);
  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  // Nothing to control until the video is playing.
  const controlsShown = started && (paused || controlsVisible);
  const loading = !started && !needsTap;
  const full = fullscreen || expanded;
  // Filling a portrait phone screen with a landscape video: turn the player
  // sideways, so it fills the screen once the phone is turned.
  const rotate = expanded && portrait && ratio > 1;
  // The area the video fits into, and the video's width within it.
  const [areaW, areaH] = rotate ? ["100dvh", "100dvw"] : ["100vw", "100dvh"];
  const fitWidth = `min(${areaW}, calc(${areaH} * ${ratio.toFixed(4)}))`;
  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div
      ref={shellRef}
      onPointerMove={showControls}
      className={`bg-black ${
        full ? "fixed inset-0 z-[70] flex items-center justify-center" : "h-full w-full"
      } ${controlsShown ? "" : "cursor-none"}`}
    >
      <div
        className={full ? "flex shrink-0 items-center justify-center" : "contents"}
        style={
          full
            ? { width: areaW, height: areaH, transform: rotate ? "rotate(90deg)" : undefined }
            : undefined
        }
      >
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: ratio, ...(full ? { width: fitWidth } : {}) }}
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
            {/* Opening a video plays it straight away: a quiet loading ring
                until the first frame, and a play button only once paused. */}
            {loading && (
              <span
                aria-hidden="true"
                className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-white/80"
              />
            )}
            {!loading && paused && (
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

            {
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={full ? "Exit fullscreen" : "Fullscreen"}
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
                  {full ? (
                    <path d="M6 1v5H1M10 1v5h5M6 15v-5H1M10 15v-5h5" />
                  ) : (
                    <path d="M1 6V1h5M15 6V1h-5M1 10v5h5M15 10v5h-5" />
                  )}
                </svg>
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  );
}

// Screen orientation lock (Android, in fullscreen). Not in every TS DOM lib.
function lockableOrientation() {
  return screen.orientation as
    (ScreenOrientation & { lock?: (o: string) => Promise<void>; unlock?: () => void }) | undefined;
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
