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
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
  {
    id: "M5K1yRy69hs",
    title: "“Grandma’s Birthday”",
    description: "1.5+ million views across socials in less than 24 hours.",
    credits: ["Writer / Creative Director", "Director", "Editor", "VFX Supervisor", "VFX Artist"],
  },
  {
    id: "NQYnhVdDC2I",
    title: "BOTsession | LEMMA",
    description: "Made it to Twitter trending, over 2 million views in 24 hours.",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
  {
    id: "aIQLkbTeDBg",
    title: "“A Little Nudge” | Blinkko",
    credits: ["Writer / Creative Director", "Director", "VFX Supervisor", "VFX Artist"],
  },
  {
    id: "Opp97cZHprc",
    title: "Cheetos x Maruchan | Flamin’ Hot® Instant Lunch",
    credits: ["Editor", "VFX Supervisor", "Sole VFX Artist", "Sound Design"],
  },
  {
    id: "_Sr9eyDxCcM",
    title: "“All the Time in the World” | Truffle Pig",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Editor",
      "VFX Supervisor",
      "VFX Artist",
    ],
  },
  {
    id: "QVqXPH-w6Zk",
    title: "“Hot Nerd” | Ditto AI",
    description: "1+ million views across socials in less than 24 hours.",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
  {
    id: "QQAs6t2i9LM",
    title: "Sublimity – Find Your Pair Campaign | Onitsuka Tiger",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Actor",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
  {
    id: "FzzhmVvXbpA",
    title: "Raincheck – Find Your Pair Campaign | Onitsuka Tiger",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Actor",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
  {
    id: "f2MCBnZUSPc",
    title: "Records – Find Your Pair Campaign | Onitsuka Tiger",
    credits: [
      "Writer / Creative Director",
      "Director",
      "Producer",
      "Actor",
      "Editor",
      "VFX Supervisor",
      "Sole VFX Artist",
    ],
  },
];

// Newest first.
export const NARRATIVE: Project[] = [
  {
    id: "R-of3WR9EVg",
    title: "Veins",
    credits: ["Writer", "Director", "VFX Supervisor", "Sole VFX Artist", "Sound Design"],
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

// Each video's true shape (width / height), from its YouTube source, so the
// player shows the whole frame. Anything not listed is 16:9.
const VIDEO_ASPECT: Record<string, number> = {
  M5K1yRy69hs: 3840 / 1920, // Grandma's Birthday
  NQYnhVdDC2I: 3240 / 2160, // BOTsession
  aIQLkbTeDBg: 2880 / 2160, // A Little Nudge
  _Sr9eyDxCcM: 2960 / 2160, // All the Time in the World
  "QVqXPH-w6Zk": 1828 / 1332, // Hot Nerd
  "R-of3WR9EVg": 2048 / 1080, // Veins
  EmhlCUrFKsU: 2880 / 2160, // Neon Hearts launch video
};

export function videoAspect(id: string) {
  return VIDEO_ASPECT[id] ?? 16 / 9;
}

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
