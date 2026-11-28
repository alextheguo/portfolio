import type { SyntheticEvent } from "react";

export type Project = {
  id: string;
  title: string;
  description?: string;
};

// Newest first.
export const COMMERCIAL: Project[] = [
  {
    id: "MNLG_Ar2ujQ",
    title: "“TARS’ First Day” | Hypercard Expense",
    description: "Partnered with celebrity actor Creed Bratton from the TV show The Office.",
  },
  {
    id: "M5K1yRy69hs",
    title: "“Grandma’s Birthday”",
    description: "1.5+ million views across socials in less than 24 hours.",
  },
  {
    id: "NQYnhVdDC2I",
    title: "BOTsession | LEMMA",
    description:
      "Made it to Twitter trending, over 2 million views in 24 hours.",
  },
  { id: "aIQLkbTeDBg", title: "“A Little Nudge” | Blinkko" },
  { id: "Opp97cZHprc", title: "Cheetos x Maruchan | Flamin’ Hot® Instant Lunch Commercial" },
  { id: "_Sr9eyDxCcM", title: "“All the Time in the World” | Truffle Pig" },
  { id: "QVqXPH-w6Zk", title: "“Hot Nerd” | Ditto AI" },
  { id: "QQAs6t2i9LM", title: "Onitsuka Tiger – Sublimity | Find Your Pair Campaign" },
  { id: "FzzhmVvXbpA", title: "Onitsuka Tiger – Raincheck | Find Your Pair Campaign" },
  { id: "f2MCBnZUSPc", title: "Onitsuka Tiger – Records | Find Your Pair Campaign" },
];

// Newest first.
export const NARRATIVE: Project[] = [
  { id: "R-of3WR9EVg", title: "Veins" },
];

export const ACTING = {
  dramatic: { id: "RT6Xv8AAvLk", title: "Dramatic Reel", meta: "DRAMA" },
  comedic: { id: "6DOFRy-SYH0", title: "Comedic Reel", meta: "COMEDY" },
};

export const HOME_REEL_ID = "vpCQx8PgZYM";

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
}

// maxresdefault isn't generated for every upload; fall back to the
// next-best size YouTube always has if it 404s.
export function handleThumbFallback(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  if (img.src.includes("maxresdefault")) {
    img.src = img.src.replace("maxresdefault", "sddefault");
  } else if (img.src.includes("sddefault")) {
    img.src = img.src.replace("sddefault", "hqdefault");
  }
}
