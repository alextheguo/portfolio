"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const CONCEPTS = ["/concepts/1", "/concepts/2", "/concepts/3"];

export default function ConceptSwitcher() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-1/2 z-[70] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#111111]/85 px-2 py-1.5 text-[11px] font-bold tracking-[1px] text-white shadow-lg backdrop-blur">
      <span className="px-2 text-white/60">CONCEPT</span>
      {CONCEPTS.map((href, i) => (
        <Link
          key={href}
          href={href}
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
            pathname === href || pathname?.startsWith(`${href}/`) ? "bg-[#ffd964] text-[#111111]" : "hover:bg-white/15"
          }`}
        >
          {i + 1}
        </Link>
      ))}
      <Link href="/" className="px-2 text-white/60 transition-colors hover:text-white">
        LIVE SITE
      </Link>
    </div>
  );
}
