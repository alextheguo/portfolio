"use client";

import { useEffect, useRef } from "react";
import { youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import PlayReelButton from "./PlayReelButton";
import { EMAIL, INSTAGRAM, WORK } from "./work";

const STATEMENT =
  "Alexander Guo is a director and actor in Los Angeles. Rooted in sketch comedy, his work finds the human moment inside larger than life worlds, telling intimate stories on a cinematic scale.";

// Docked wordmark size; smaller on phones so it clears the nav pill.
const dockedFontPx = (vw: number) => (vw < 640 ? 15 : 18);

const NAV = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

// Concept 3: quiet and confident. A wordmark that starts centered and docks
// top-left on scroll, a statement that inks in word by word, rounded media.
export default function StatementConcept() {
  const { openVideo } = useVideoLightbox();
  const markRef = useRef<HTMLDivElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const mark = markRef.current;
    const statement = statementRef.current;
    if (!mark || !statement) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const words = Array.from(statement.querySelectorAll<HTMLSpanElement>("span"));

    let ticking = false;
    const update = () => {
      ticking = false;
      const vw = window.innerWidth;
      const vh = window.innerHeight;

      // Wordmark: 0 = centered and large, 1 = docked top-left.
      let p = Math.min(window.scrollY / (vh * 0.6), 1);
      if (reduced) p = p > 0.5 ? 1 : 0;
      const eased = 1 - Math.pow(1 - p, 3);
      const w = mark.offsetWidth;
      const h = mark.offsetHeight;
      const fontPx = parseFloat(getComputedStyle(mark).fontSize);
      const endScale = dockedFontPx(vw) / fontPx;
      const x0 = (vw - w) / 2 - mark.offsetLeft;
      const y0 = (vh - h) / 2 - mark.offsetTop;
      const scale = 1 + (endScale - 1) * eased;
      mark.style.transform = `translate(${x0 * (1 - eased)}px, ${y0 * (1 - eased)}px) scale(${scale})`;
      // Frosted pill fades in as it docks so it stays legible over content.
      mark.style.backgroundColor = `rgba(255,255,255,${0.85 * eased})`;
      mark.style.opacity = "1";

      // Statement: words ink in as the paragraph moves up the screen.
      const rect = statement.getBoundingClientRect();
      const progress = reduced
        ? 1
        : Math.min(Math.max((vh * 0.8 - rect.top) / (rect.height + vh * 0.25), 0), 1);
      const lit = Math.round(progress * words.length);
      words.forEach((span, i) => {
        span.style.color = i < lit ? "#111" : "rgba(17,17,17,.18)";
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#e9e9e6] text-[#111]">
      <style>{"body{background:#e9e9e6}"}</style>
      <div
        ref={markRef}
        style={{ opacity: 0 }}
        className="pointer-events-none fixed top-4 left-4 z-40 origin-top-left rounded-full px-[0.7em] py-[0.62em] text-[11vw] leading-[0.9] font-black tracking-[-0.055em] whitespace-nowrap backdrop-blur-md will-change-transform sm:top-5 sm:left-8"
      >
        Alexander Guo
      </div>

      <nav className="fixed top-4 right-4 z-40 flex rounded-full bg-white/70 p-1 text-[11px] font-semibold sm:gap-1 sm:text-[12px] backdrop-blur-md sm:top-5 sm:right-8">
        {NAV.map(([label, href]) => (
          <a
            key={href}
            href={href}
            className="rounded-full px-2.5 py-2 transition-colors sm:px-3.5 hover:bg-[#111] hover:text-white"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* First screen is just the wordmark. */}
      <section className="relative h-[100svh]">
        <div className="absolute inset-x-0 bottom-20 text-center text-[11px] font-semibold tracking-[2px] text-[#111]/45 sm:bottom-8">
          DIRECTOR &amp; ACTOR · LOS ANGELES
        </div>
      </section>

      <section id="about" className="px-5 pt-[20vh] pb-[24vh] sm:px-8">
        <p
          ref={statementRef}
          className="mx-auto max-w-[1100px] text-center text-[clamp(28px,4.2vw,60px)] leading-[1.12] font-extrabold tracking-[-0.035em]"
        >
          {STATEMENT.split(" ").map((word, i) => (
            <span key={i} className="transition-colors duration-300">
              {word}{" "}
            </span>
          ))}
        </p>
      </section>

      <section className="px-3 sm:px-5">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#111] sm:aspect-[21/9] sm:rounded-[32px]">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/hero-reel.mp4"
            autoPlay
            muted
            loop
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between sm:right-8 sm:bottom-8 sm:left-8">
            <div className="text-[clamp(28px,4vw,56px)] leading-none font-black tracking-[-0.04em] text-white">
              2026 Reel
            </div>
            <PlayReelButton className="text-white" />
          </div>
        </div>
      </section>

      <section id="work" className="px-3 pt-28 pb-24 sm:px-5 sm:pt-40">
        <div className="mb-10 flex items-end justify-between px-2 sm:mb-14 sm:px-3">
          <h2 className="text-[clamp(40px,7vw,104px)] leading-[0.9] font-black tracking-[-0.05em]">
            Work
          </h2>
          <span className="pb-2 text-[12px] font-semibold text-[#111]/50">
            {WORK.length} projects
          </span>
        </div>
        <div className="grid grid-cols-1 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-y-14">
          {WORK.map((w, i) => (
            <button
              key={w.id}
              type="button"
              onClick={() => openVideo({ src: w.id, title: w.name, type: "youtube" })}
              className={`group text-left ${i === 0 ? "sm:col-span-2" : ""}`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-[18px] bg-[#111] sm:rounded-[24px] ${
                  i === 0 ? "aspect-video sm:aspect-[21/9]" : "aspect-video"
                }`}
              >
                <img
                  src={youtubeThumb(w.id)}
                  onError={handleThumbFallback}
                  alt={w.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-6 px-2 sm:px-3">
                <div className="text-[clamp(20px,1.8vw,26px)] leading-tight font-extrabold tracking-[-0.03em]">
                  {w.name}
                </div>
                <div className="shrink-0 text-[12px] font-semibold text-[#111]/50">
                  {w.client ?? w.category.charAt(0) + w.category.slice(1).toLowerCase()}
                </div>
              </div>
              {w.description && (
                <p className="mt-1 px-2 text-[14px] font-medium text-[#111]/60 sm:px-3">
                  {w.description}
                </p>
              )}
            </button>
          ))}
        </div>
      </section>

      <footer id="contact" className="px-5 pt-24 pb-28 text-center sm:px-8 sm:pb-16">
        <div className="text-[11px] font-semibold tracking-[2px] text-[#111]/45">GET IN TOUCH</div>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-5 inline-block text-[clamp(26px,5vw,72px)] leading-none font-black tracking-[-0.045em] break-all transition-opacity hover:opacity-60"
        >
          {EMAIL}
        </a>
        <div className="mt-14 flex flex-col items-center justify-center gap-2 text-[12px] font-semibold text-[#111]/55 sm:flex-row sm:gap-8">
          <span>Represented by Daniel Hoff Agency</span>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#111]">
            Instagram
          </a>
          <span>© {new Date().getFullYear()} Alexander Guo</span>
        </div>
      </footer>
    </div>
  );
}
