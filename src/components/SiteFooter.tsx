import Link from "next/link";
import InstagramIcon from "@/components/InstagramIcon";
import { EMAIL, INSTAGRAM } from "@/data/work";

export default function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-white/12">
      <div className="page-frame flex flex-col gap-6 px-5 py-10 text-[11px] font-bold tracking-[2px] sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div className="flex flex-col gap-2">
          <a href={`mailto:${EMAIL}`} className="w-fit transition-colors hover:text-[#ffd964]">
            {EMAIL.toUpperCase()}
          </a>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-2 transition-colors hover:text-[#ffd964]"
          >
            <InstagramIcon size={15} />
            @ALEXTHEGUO
          </a>
        </div>
        <div className="flex flex-col gap-2 text-white/50 sm:items-end">
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-white">
              PRIVACY
            </Link>
            <Link href="/terms" className="transition-colors hover:text-white">
              TERMS
            </Link>
          </div>
          <div>REPRESENTED BY DANIEL HOFF AGENCY · © {new Date().getFullYear()} ALEXANDER GUO</div>
        </div>
      </div>
    </footer>
  );
}
