"use client";

import Image from "next/image";
import { useState } from "react";
import { youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import { EMAIL, INSTAGRAM, WORK, type WorkItem } from "./work";

const FILTERS = ["ALL", "COMMERCIAL", "NARRATIVE", "ACTING"] as const;
type Filter = (typeof FILTERS)[number];

// Concept 2: stark typographic index. Big mono categories on the left,
// a tiny right-aligned PROJECT // CLIENT list on the right.
export default function IndexConcept() {
  const { openVideo } = useVideoLightbox();
  const [filter, setFilter] = useState<Filter>("ALL");
  const [hovered, setHovered] = useState<WorkItem>(WORK[0]);

  const items = filter === "ALL" ? WORK : WORK.filter((w) => w.category === filter);
  const latest = filter === "ALL" ? items.slice(0, 3) : [];
  const rest = filter === "ALL" ? items.slice(3) : items;

  const row = (w: WorkItem, i: number) => (
    <li key={w.id}>
      <button
        type="button"
        onMouseEnter={() => setHovered(w)}
        onFocus={() => setHovered(w)}
        onClick={() => openVideo({ src: w.id, title: w.name, type: "youtube" })}
        className="group flex w-full items-baseline gap-3 py-[5px] text-left text-[12px] leading-[1.5] tracking-[0.5px] uppercase sm:justify-end sm:text-right"
      >
        <span className="w-6 shrink-0 text-[#111]/40 sm:order-last sm:w-auto">
          {String(i + 1).padStart(2, "0")}
        </span>
        <span className="font-bold transition-opacity group-hover:opacity-50">
          {w.name}
          <span className="font-normal text-[#111]/50">
            {" // "}
            {w.client ?? w.category}
          </span>
        </span>
      </button>
    </li>
  );

  return (
    <div className="min-h-screen bg-[#f4f3ef] text-[#111]">
      <style>{"body{background:#f4f3ef}"}</style>
      <header className="flex items-center justify-between px-5 py-5 sm:px-8 sm:py-7">
        <a href="#" className="flex items-center gap-3">
          <Image src="/logo-mark.png" alt="" width={34} height={34} />
          <span className="hidden text-[13px] font-bold tracking-[1px] sm:inline">ALEXANDER GUO</span>
        </a>
        <nav className="flex gap-5 text-[12px] font-medium tracking-[1px] sm:gap-8">
          <a href="#work" className="hover:underline">WORK</a>
          <a href="#about" className="hover:underline">ABOUT</a>
          <a href="#contact" className="hover:underline">CONTACT</a>
        </nav>
      </header>

      <section
        id="work"
        className="grid grid-cols-1 gap-12 px-5 pt-10 pb-24 sm:min-h-[calc(100svh-96px)] sm:grid-cols-[1.15fr_1fr] sm:gap-10 sm:px-8 sm:pt-16"
      >
        <div className="flex flex-col gap-10 sm:sticky sm:top-8 sm:self-start">
          <div className="flex flex-col">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`w-fit text-left text-[clamp(34px,5.4vw,84px)] leading-[0.98] font-bold tracking-[-0.05em] transition-colors duration-200 ${
                  filter === f ? "text-[#111]" : "text-[#111]/20 hover:text-[#111]/55"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => openVideo({ src: hovered.id, title: hovered.name, type: "youtube" })}
            className="hidden w-full max-w-[560px] text-left sm:block"
          >
            <div className="relative aspect-video w-full overflow-hidden bg-[#111]">
              <img
                key={hovered.id}
                src={youtubeThumb(hovered.id)}
                onError={handleThumbFallback}
                alt={hovered.name}
                className="concept-fade absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="mt-3 flex flex-col gap-1 text-[11px] tracking-[0.5px] uppercase">
              <span className="font-bold">{hovered.name}</span>
              <span className="text-[#111]/55">
                {hovered.description ?? hovered.category}
              </span>
            </div>
          </button>
        </div>

        <div className="flex flex-col gap-10">
          {latest.length > 0 && (
            <div>
              <div className="mb-3 text-[11px] text-[#111]/45 sm:text-right">latest</div>
              <ul>{latest.map((w, i) => row(w, i))}</ul>
            </div>
          )}
          <div>
            <div className="mb-3 text-[11px] text-[#111]/45 sm:text-right">
              {filter === "ALL" ? "archive" : filter.toLowerCase()}
            </div>
            <ul>{rest.map((w, i) => row(w, i + latest.length))}</ul>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="grid grid-cols-1 gap-10 border-t border-[#111] px-5 py-20 sm:grid-cols-[1.15fr_1fr] sm:gap-10 sm:px-8 sm:py-28"
      >
        <p className="text-[clamp(26px,3.2vw,46px)] leading-[1.1] font-bold tracking-[-0.04em]">
          DIRECTOR &amp; ACTOR. INTIMATE STORIES ON A CINEMATIC SCALE.
        </p>
        <div className="flex flex-col gap-5 text-[13px] leading-[1.7] sm:text-right">
          <p>
            Alexander Guo is a Chinese American filmmaker and actor based in Los Angeles. With a
            background in sketch comedy, his work lives between comedy and drama.
          </p>
          <p className="text-[#111]/60">
            Warner Bros. / Netflix / Zach King / Creed Bratton / Meta / Domino&apos;s
          </p>
        </div>
      </section>

      <footer
        id="contact"
        className="grid grid-cols-1 gap-6 border-t border-[#111] px-5 pt-8 pb-24 text-[12px] leading-[1.7] uppercase sm:grid-cols-3 sm:px-8 sm:pb-10"
      >
        <div>
          <div className="text-[#111]/45">contact</div>
          <a href={`mailto:${EMAIL}`} className="font-bold normal-case hover:underline">
            {EMAIL}
          </a>
        </div>
        <div>
          <div className="text-[#111]/45">representation</div>
          <div className="font-bold">Daniel Hoff Agency</div>
        </div>
        <div className="sm:text-right">
          <div className="text-[#111]/45">social</div>
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="font-bold hover:underline">
            Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}
