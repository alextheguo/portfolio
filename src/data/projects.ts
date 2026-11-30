import type { SyntheticEvent } from "react";

export type Project = {
  id: string;
  title: string;
  description?: string;
  // Alexander's roles on the project, shown beside the video when it opens.
  credits?: string[];
};

// Newest first.
export const COMMERCIAL: Project[] = [
  {
    id: "MNLG_Ar2ujQ",
    title: "“TARS’ First Day” | Hypercard Expense",
    description:
      "Partnered with celebrity actor Creed Bratton from the TV show The Office. Hypercard has since been acquired by American Express.",
    credits: ["Writer", "Director", "Producer", "Editor", "VFX"],
  },
  {
    id: "M5K1yRy69hs",
    title: "“Grandma’s Birthday”",
    description: "1.5+ million views across socials in less than 24 hours.",
    credits: ["Writer / Creative", "Director", "Editor", "VFX Supervisor"],
  },
  {
    id: "NQYnhVdDC2I",
    title: "BOTsession | LEMMA",
    description:
      "Made it to Twitter trending, over 2 million views in 24 hours.",
    credits: ["Writer", "Director", "Editor", "VFX"],
  },
  {
    id: "aIQLkbTeDBg",
    title: "“A Little Nudge” | Blinkko",
    credits: ["Writer", "Director", "VFX Supervisor", "VFX Artist"],
  },
  {
    id: "Opp97cZHprc",
    title: "Cheetos x Maruchan | Flamin’ Hot® Instant Lunch",
    credits: ["Editor", "VFX", "Sound Design"],
  },
  {
    id: "_Sr9eyDxCcM",
    title: "“All the Time in the World” | Truffle Pig",
    credits: ["Writer", "Director", "Producer", "Editor", "VFX"],
  },
  {
    id: "QVqXPH-w6Zk",
    title: "“Hot Nerd” | Ditto AI",
    description: "1+ million views across socials in less than 24 hours.",
    credits: ["Writer", "Director", "Producer", "Editor", "VFX"],
  },
  {
    id: "QQAs6t2i9LM",
    title: "Sublimity – Find Your Pair Campaign | Onitsuka Tiger",
    credits: ["Writer", "Director", "Producer", "Actor", "Editor", "VFX"],
  },
  {
    id: "FzzhmVvXbpA",
    title: "Raincheck – Find Your Pair Campaign | Onitsuka Tiger",
    credits: ["Writer", "Director", "Producer", "Actor", "Editor", "VFX"],
  },
  {
    id: "f2MCBnZUSPc",
    title: "Records – Find Your Pair Campaign | Onitsuka Tiger",
    credits: ["Writer", "Director", "Producer", "Actor", "Editor", "VFX"],
  },
];

// Newest first.
export const NARRATIVE: Project[] = [
  {
    id: "R-of3WR9EVg",
    title: "Veins",
    credits: ["Writer", "Director", "VFX", "Sound Design"],
  },
];

export const ACTING = {
  dramatic: { id: "RT6Xv8AAvLk", title: "Dramatic Reel", meta: "DRAMA" },
  comedic: { id: "6DOFRy-SYH0", title: "Comedic Reel", meta: "COMEDY" },
};

export const HOME_REEL_ID = "vpCQx8PgZYM";

// What's next: the project currently in development, shown on the homepage.
export const IN_DEVELOPMENT = {
  id: "EmhlCUrFKsU",
  title: "Neon Hearts",
  logline: "A suicide dark comedy meet-cute. Now in development.",
  videoLabel: "WATCH LAUNCH VIDEO",
};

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
