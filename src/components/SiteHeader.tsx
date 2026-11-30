"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import InstagramIcon from "@/components/InstagramIcon";
import { INSTAGRAM } from "@/data/work";

// Every page ends with the contact footer, so Contact jumps to it in place.
const NAV_LINKS = [
  { label: "COMMERCIAL", href: "/commercial" },
  { label: "SHORT FILMS", href: "/short-films" },
  { label: "ACTING", href: "/acting" },
  { label: "CONTACT", href: "#contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative z-30">
      <div className="page-frame relative z-10 flex items-center justify-between px-5 py-5 text-[11px] font-bold tracking-[2px] text-white sm:px-8 sm:py-7">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 transition-opacity hover:opacity-60"
        >
          {/* The mark is dark on transparent; invert it to white for the dark theme. */}
          <Image
            src="/logo-mark.png"
            alt=""
            width={34}
            height={34}
            priority
            className="h-[30px] w-[30px] brightness-0 invert sm:h-[34px] sm:w-[34px]"
          />
          ALEXANDER GUO
        </Link>

        <div className="flex items-center gap-5 sm:gap-7">
          <nav className="hidden gap-7 sm:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 transition-colors hover:text-[#ffd964] ${
                  pathname === link.href ? "text-white" : "text-white/55"
                }`}
              >
                {pathname === link.href && (
                  <span aria-hidden="true" className="h-[5px] w-[5px] rounded-full bg-[#ffd964]" />
                )}
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="-m-1 p-1 text-white/80 transition-colors hover:text-[#ffd964]"
          >
            <InstagramIcon size={17} />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="py-2 sm:hidden"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {open && (
        <nav className="menu-enter fixed inset-0 z-0 flex flex-col justify-center gap-1 bg-[#0b0b0b]/80 px-5 backdrop-blur-xl sm:hidden">
          {NAV_LINKS.map((link, i) => (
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
