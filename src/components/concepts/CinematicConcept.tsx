"use client";

import { useEffect, useRef, useState } from "react";
import { youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import PlayReelButton from "./PlayReelButton";
import TeaserVideo from "./TeaserVideo";
import { EMAIL, INSTAGRAM, WORK } from "./work";

// How long a title has to stay hovered before its teaser starts loading,
// so sweeping down the list doesn't spin up a player per row.
const TEASER_DELAY = 350;

// Concept 1: dark and cinematic. Name with the reel playing inside the
// letters, then a full-bleed index of huge stacked titles over the work.
export default function CinematicConcept() {
  const { openVideo } = useVideoLightbox();
  const [active, setActive] = useState(0);
  const [teaser, setTeaser] = useState<string | null>(null);
  const teaserTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const teasersEnabled = useRef(false);

  useEffect(() => {
    // Hover teasers only on devices with a real pointer, and never for
    // reduced-motion users. Touch devices keep the still thumbnails.
    teasersEnabled.current =
      window.matchMedia("(hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => clearTimeout(teaserTimer.current);
  }, []);

  const activate = (i: number) => {
    setActive(i);
    clearTimeout(teaserTimer.current);
    if (!teasersEnabled.current) return;
    teaserTimer.current = setTimeout(() => setTeaser(WORK[i].id), TEASER_DELAY);
  };

  const stopTeaser = () => {
    clearTimeout(teaserTimer.current);
    setTeaser(null);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      <style>{"body{background:#0b0b0b}"}</style>
      {/* HERO: reel masked inside the name */}
      <section className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src="/hero-reel.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 flex items-center bg-[#0b0b0b] mix-blend-multiply">
          <h1 className="w-full px-3 text-center text-[31vw] leading-[0.8] font-black tracking-[-0.06em] text-white sm:px-6 sm:text-[16.4vw]">
            <span className="sm:hidden">
              ALEX
              <br />
              ANDER
            </span>
            <span className="hidden sm:inline">ALEXANDER</span>
            <br />
            GUO
          </h1>
        </div>

        <header className="relative z-10 flex items-start justify-between px-5 py-5 text-[11px] font-bold tracking-[2px] sm:px-8 sm:py-7">
          <nav className="flex gap-5 sm:gap-7">
            <a href="#work" className="transition-opacity hover:opacity-60">WORK</a>
            <a href="#about" className="transition-opacity hover:opacity-60">ABOUT</a>
            <a href="#contact" className="transition-opacity hover:opacity-60">CONTACT</a>
          </nav>
          <span className="hidden text-white/60 sm:block">DIRECTOR / ACTOR</span>
        </header>

        <div className="relative z-10 mt-auto flex items-end justify-between px-5 pb-20 sm:px-8 sm:pb-8">
          <div className="text-[11px] leading-[1.7] font-bold tracking-[2px] text-white/60">
            LOS ANGELES
            <br />
            <span className="hidden sm:inline">NARRATIVE · COMMERCIAL · ACTING</span>
          </div>
          <PlayReelButton className="text-white" />
        </div>
      </section>

      {/* WORK: huge stacked titles over the active project */}
      <section id="work" onMouseLeave={stopTeaser} className="relative min-h-[100svh] overflow-hidden">
        {WORK.map((w, i) => (
          <img
            key={w.id}
            src={youtubeThumb(w.id)}
            onError={handleThumbFallback}
            alt=""
            aria-hidden="true"
            className={`absolute inset-0 h-full w-full scale-110 object-cover blur-[3px] transition-opacity duration-700 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {teaser && teaser === WORK[active].id && <TeaserVideo key={teaser} id={teaser} />}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

        <div className="relative z-10 flex min-h-[100svh] flex-col justify-center gap-10 px-5 py-24 sm:px-8">
          <div className="text-[11px] font-bold tracking-[2px] text-white/60">
            SELECTED WORK ({String(WORK.length).padStart(2, "0")})
          </div>
          <ul className="flex flex-col">
            {WORK.map((w, i) => (
              <li key={w.id}>
                <button
                  type="button"
                  onMouseEnter={() => activate(i)}
                  onFocus={() => activate(i)}
                  onClick={() => openVideo({ src: w.id, title: w.name, type: "youtube" })}
                  className="group flex w-full items-baseline gap-4 text-left"
                >
                  <span
                    className={`text-[clamp(30px,5.6vw,84px)] leading-[0.98] font-black tracking-[-0.045em] uppercase transition-colors duration-300 ${
                      i === active ? "text-white" : "text-white/30"
                    }`}
                  >
                    {w.name}
                  </span>
                  <span
                    className={`hidden shrink-0 text-[11px] font-bold tracking-[2px] transition-opacity duration-300 sm:inline ${
                      i === active ? "opacity-70" : "opacity-0"
                    }`}
                  >
                    {w.client ? w.client.toUpperCase() : w.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="grid grid-cols-1 gap-12 px-5 py-28 sm:grid-cols-[1fr_2fr] sm:px-8 sm:py-40">
        <div className="text-[11px] font-bold tracking-[2px] text-white/60">ABOUT</div>
        <div className="flex flex-col gap-10">
          <p className="text-[clamp(28px,3.6vw,54px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
            Chinese American filmmaker and actor based in Los Angeles, telling intimate stories on
            a cinematic scale.
          </p>
          <p className="max-w-[620px] text-[15px] leading-[1.75] font-medium text-white/65">
            Rooted in sketch comedy, the work lives between comedy and drama. Collaborations
            include Warner Bros., Netflix, Zach King, and Creed Bratton. Represented by the
            Daniel Hoff Agency. Currently leading a first independent feature.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <footer
        id="contact"
        className="flex flex-col gap-6 border-t border-white/12 px-5 pt-10 pb-24 text-[11px] font-bold tracking-[2px] sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-10"
      >
        <div className="flex flex-col gap-2">
          <a href={`mailto:${EMAIL}`} className="transition-opacity hover:opacity-60">
            {EMAIL.toUpperCase()}
          </a>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="transition-opacity hover:opacity-60">
            INSTAGRAM
          </a>
        </div>
        <div className="text-white/50">
          REPRESENTED BY DANIEL HOFF AGENCY · © {new Date().getFullYear()} ALEXANDER GUO
        </div>
      </footer>
    </div>
  );
}
