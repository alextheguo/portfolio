"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Drives the muted teaser clips behind the work lists. On a mouse, the hovered item
// plays; on touch screens, the item nearest the middle of the screen plays
// while the container is in view. Clips preload once the container is
// about a screen away, so playback starts the instant an item activates.
export function useTeaserPlayback(initialActive: number | null = 0) {
  const [active, setActive] = useState<number | null>(initialActive);
  // Index of the clip that is actually playing, so a clip only fades in
  // once it has frames to show.
  const [playing, setPlaying] = useState<number | null>(null);
  const activeRef = useRef<number | null>(initialActive);
  const reducedMotion = useRef(false);
  const containerRef = useRef<HTMLElement>(null);
  const targetRefs = useRef<(HTMLElement | null)[]>([]);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const activate = useCallback((i: number) => {
    activeRef.current = i;
    setActive(i);
    if (reducedMotion.current) return;
    videoRefs.current.forEach((v, j) => {
      if (!v) return;
      if (j === i) v.play().catch(() => {});
      else v.pause();
    });
  }, []);

  const stop = useCallback(() => {
    videoRefs.current.forEach((v) => v?.pause());
    setPlaying(null);
  }, []);

  useEffect(() => {
    reducedMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const container = containerRef.current;
    if (reducedMotion.current || !container) return;

    const preload = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        videoRefs.current.forEach((v) => {
          if (v && v.preload !== "auto") {
            v.preload = "auto";
            v.load();
          }
        });
        preload.disconnect();
      },
      { rootMargin: "100% 0px" },
    );
    preload.observe(container);

    if (!window.matchMedia("(hover: none)").matches) {
      return () => preload.disconnect();
    }

    let ticking = false;
    let inside = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const rect = container.getBoundingClientRect();
      if (!(rect.top < vh * 0.5 && rect.bottom > vh * 0.5)) {
        if (inside) {
          inside = false;
          stop();
        }
        return;
      }
      let nearest = 0;
      let best = Infinity;
      targetRefs.current.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      if (!inside || nearest !== activeRef.current) {
        inside = true;
        activate(nearest);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      preload.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [activate, stop]);

  return { active, playing, setPlaying, activate, stop, containerRef, targetRefs, videoRefs };
}
