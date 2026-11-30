"use client";

import Image from "next/image";
import Link from "next/link";
import { youtubeThumb, handleThumbFallback } from "@/data/projects";
import { useVideoLightbox } from "@/components/VideoLightboxProvider";
import PlayReelButton from "@/components/PlayReelButton";
import InDevelopment from "@/components/InDevelopment";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useTeaserPlayback } from "@/components/useTeaserPlayback";
import { WORK, categoryHref, workVideo } from "@/data/work";

const CATEGORIES = (["COMMERCIAL", "SHORT FILMS", "ACTING"] as const).map((c) => ({
  label: c,
  href: categoryHref(c),
  count: WORK.filter((w) => w.category === c).length,
}));

// Directing and acting are the headline; these are the other hats he wears.
const ALSO_ROLES = ["Writer", "Editor", "Creative Director", "VFX"];

// Homepage: the name with the reel playing inside the letters, then a full-bleed index of huge stacked titles over the work,
// with a short muted teaser clip of the active project playing behind them.
export default function HomePage() {
  const { openVideo } = useVideoLightbox();
  const { active, playing, setPlaying, activate, stop, containerRef, targetRefs, videoRefs } =
    useTeaserPlayback(0);

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white">
      {/* HERO: reel masked inside the name */}
      <section className="relative flex h-[100svh] min-h-[560px] flex-col overflow-hidden">
        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          src="/hero-reel.mp4"
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          tabIndex={-1}
          aria-hidden="true"
        />
        <div className="absolute inset-0 flex items-center bg-[#0b0b0b] mix-blend-multiply">
          <h1 className="w-full px-3 text-center text-[15.8vw] leading-[0.8] font-black tracking-[-0.06em] whitespace-nowrap text-white sm:px-6 sm:text-[min(16.4vw,236px)]">
            ALEXANDER
            <br />
            GUO
          </h1>
        </div>

        <SiteHeader />

        <div className="page-frame relative z-10 mt-auto flex items-end justify-between px-5 pb-20 sm:px-8 sm:pb-8">
          <div className="flex flex-col gap-1 text-[11px] font-bold tracking-[2px] text-white/60">
            {/* What he does: directing and acting lead, the rest supports. */}
            <span className="text-[13px] font-black text-white">DIRECTOR &amp; ACTOR</span>
            {/* Wraps between roles only, never inside "Creative Director". */}
            <span className="mb-2 flex max-w-[240px] flex-wrap gap-x-[0.5em] leading-[1.6] sm:max-w-none">
              {ALSO_ROLES.map((role, i) => (
                <span key={role} className="whitespace-nowrap">
                  {role.toUpperCase()}
                  {i < ALSO_ROLES.length - 1 && " ·"}
                </span>
              ))}
            </span>
            <span>LOS ANGELES</span>
            <span className="hidden gap-3 sm:flex">
              {CATEGORIES.map((c) => (
                <Link key={c.href} href={c.href} className="transition-colors hover:text-[#ffd964]">
                  {c.label}
                </Link>
              ))}
            </span>
          </div>
          <PlayReelButton className="text-white" />
        </div>
      </section>

      {/* WORK: huge stacked titles over the active project */}
      <section
        id="work"
        ref={containerRef}
        onPointerLeave={(e) => e.pointerType !== "touch" && stop()}
        className="relative min-h-[100svh] overflow-hidden"
      >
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
        {WORK.map((w, i) => (
          <video
            key={w.id}
            ref={(el) => {
              videoRefs.current[i] = el;
            }}
            src={w.teaser}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            disablePictureInPicture
            disableRemotePlayback
            tabIndex={-1}
            onPlaying={() => setPlaying(i)}
            className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-200 ${
              i === active && playing === i ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />

        <div className="page-frame relative z-10 flex min-h-[100svh] flex-col justify-center gap-10 px-5 py-24 sm:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 text-[11px] font-bold tracking-[2px]">
            <span className="text-white/60">
              SELECTED WORK ({String(WORK.length).padStart(2, "0")})
            </span>
            <span className="flex gap-5 sm:gap-7">
              {CATEGORIES.map((c) => (
                <Link key={c.href} href={c.href} className="transition-colors hover:text-[#ffd964]">
                  {c.label} <span className="text-white/45">({c.count})</span>
                </Link>
              ))}
            </span>
          </div>
          <ul className="flex flex-col gap-3 sm:gap-5">
            {WORK.map((w, i) => (
              <li key={w.id}>
                <button
                  ref={(el) => {
                    targetRefs.current[i] = el;
                  }}
                  type="button"
                  onPointerEnter={(e) => e.pointerType !== "touch" && activate(i)}
                  onFocus={() => activate(i)}
                  onClick={() => openVideo(workVideo(w))}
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
                      i === active ? "text-[#ffd964] opacity-100" : "opacity-0"
                    }`}
                  >
                    {w.category}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <InDevelopment />

      {/* ABOUT */}
      <section
        id="about"
        className="page-frame grid grid-cols-1 items-start gap-10 px-5 py-28 sm:grid-cols-[minmax(0,1fr)_2fr] sm:gap-14 sm:px-8 sm:py-40"
      >
        <div className="flex flex-col gap-6">
          <div className="text-[11px] font-bold tracking-[2px] text-white/60">ABOUT</div>
          <div className="relative aspect-[4/5] w-full max-w-[420px] overflow-hidden bg-[#1a1a1a]">
            <Image
              src="/headshot.jpg"
              alt="Alexander Guo"
              fill
              sizes="(min-width: 640px) 420px, 100vw"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </div>
        <div className="flex flex-col gap-10 sm:pt-11">
          <p className="text-[clamp(28px,3.6vw,54px)] leading-[1.08] font-extrabold tracking-[-0.03em]">
            Deeply human stories in larger&#8209;than&#8209;life worlds.
          </p>
          <div className="max-w-[620px] border-t border-white/12 pt-7">
            <div className="text-[clamp(26px,3vw,40px)] leading-[0.95] font-black tracking-[-0.04em] uppercase">
              Director <span className="text-white/30">&amp;</span> Actor
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[14px] font-medium text-white/70">
              <li className="text-[11px] font-bold tracking-[2px] text-white/50 self-center">
                ALSO
              </li>
              {ALSO_ROLES.map((role) => (
                <li key={role} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full bg-[#ffd964]" aria-hidden="true" />
                  {role}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex max-w-[620px] flex-col gap-5 text-[15px] leading-[1.75] font-medium text-white/65">
            <p>
              Alexander Guo is a Chinese American filmmaker and actor based in Los Angeles and a
              graduate of USC’s School of Cinematic Arts. Coming from a background in sketch comedy,
              he loves finding humor in uncomfortable situations and sincerity in the absurd. His
              work often lives somewhere between comedy and drama.
            </p>
            <p>
              As a filmmaker, Alexander is drawn to telling deeply human stories in larger-than-life
              worlds. Whether it’s a period piece, a futuristic cyberpunk city, or something
              completely fantastical, he’s most interested in the people who inhabit those worlds
              and the relationships they share. He loves making things that feel epic in scale but
              intimate at heart.
            </p>
            <p>
              His work spans independent films, commercials, and visual effects, with collaborations
              including Warner Bros., Netflix, and Zach King. He has had the opportunity to direct
              talent such as Creed Bratton, and his commercial work has reached millions of viewers
              across social media. His VFX work has also been featured at the National Film Festival
              for Talented Youth and on platforms like ALTER.
            </p>
            <p>
              Outside of directing, Alexander is also an actor represented by the Daniel Hoff Agency
              and has appeared in numerous short films and national commercials. When he’s not on
              set, you’ll probably find him at the gym. He previously competed in collegiate boxing
              at USC and is currently developing his first independent feature film.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
