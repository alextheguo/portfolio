import InstagramIcon from "./InstagramIcon";
import { EMAIL, INSTAGRAM } from "../work";

export default function CinematicFooter() {
  return (
    <footer
      id="contact"
      className="flex flex-col gap-6 border-t border-white/12 px-5 pt-10 pb-24 text-[11px] font-bold tracking-[2px] sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-10"
    >
      <div className="flex flex-col gap-2">
        <a href={`mailto:${EMAIL}`} className="transition-opacity hover:opacity-60">
          {EMAIL.toUpperCase()}
        </a>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 transition-opacity hover:opacity-60"
        >
          <InstagramIcon size={15} />
          @ALEXTHEGUO
        </a>
      </div>
      <div className="text-white/50">
        REPRESENTED BY DANIEL HOFF AGENCY · © {new Date().getFullYear()} ALEXANDER GUO
      </div>
    </footer>
  );
}
