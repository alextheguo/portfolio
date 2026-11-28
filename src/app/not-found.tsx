import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />

      <div className="page-frame flex flex-1 flex-col items-start gap-6 px-5 pt-14 pb-24 sm:px-8 sm:pt-20">
        <h1 className="text-[clamp(52px,13vw,187px)] leading-[0.82] font-black tracking-[-0.06em]">
          404
        </h1>
        <p className="max-w-[420px] text-[15px] leading-[1.65] font-medium text-white/65">
          This page doesn&apos;t exist. It might have been moved, or the link might be
          incorrect.
        </p>
        <Link
          href="/"
          className="mt-2 text-[11px] font-bold tracking-[2px] transition-colors hover:text-[#ffd964]"
        >
          BACK TO HOME →
        </Link>
      </div>

      <SiteFooter />
    </div>
  );
}
