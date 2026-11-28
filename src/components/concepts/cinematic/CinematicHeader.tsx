"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const BASE = "/concepts/1";

export const CINEMATIC_LINKS = [
  { label: "COMMERCIAL", href: `${BASE}/commercial` },
  { label: "NARRATIVE", href: `${BASE}/narrative` },
  { label: "ACTING", href: `${BASE}/acting` },
  { label: "ABOUT", href: `${BASE}#about` },
  { label: "CONTACT", href: `${BASE}#contact` },
];

export default function CinematicHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-30">
      <div className="relative z-10 flex items-center justify-between px-5 py-5 text-[11px] font-bold tracking-[2px] text-white sm:px-8 sm:py-7">
        <Link href={BASE} onClick={() => setOpen(false)} className="transition-opacity hover:opacity-60">
          ALEXANDER GUO
        </Link>

        <nav className="hidden gap-7 sm:flex">
          {CINEMATIC_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-colors hover:text-white ${
                pathname === link.href ? "text-white" : "text-white/55"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="py-2 sm:hidden"
        >
          {open ? "CLOSE" : "MENU"}
        </button>
      </div>

      {open && (
        <nav className="menu-enter fixed inset-0 z-0 flex flex-col justify-center gap-1 bg-[#0b0b0b]/80 px-5 backdrop-blur-xl sm:hidden">
          {CINEMATIC_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ "--i": i } as React.CSSProperties}
              className={`menu-link py-1.5 text-[44px] leading-[1] font-black tracking-[-0.05em] ${
                pathname === link.href ? "text-white" : "text-white/45"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
