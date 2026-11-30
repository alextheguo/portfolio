import { ACTING, COMMERCIAL, NARRATIVE } from "@/data/projects";

export type WorkItem = {
  id: string;
  name: string;
  client?: string;
  category: "COMMERCIAL" | "SHORT FILMS" | "ACTING";
  description?: string;
  credits?: string[];
  // Short muted clip played behind the title (public/teasers/<id>.mp4).
  teaser: string;
};

// "“TARS’ First Day” | Hypercard Expense" -> name "TARS' First Day", client "Hypercard Expense"
function split(title: string) {
  const [name, client] = title.split(" | ");
  return {
    name: name.replace(/[“”]/g, "").replace(/’/g, "'").trim(),
    client: client?.trim(),
  };
}

const ITEMS: Omit<WorkItem, "teaser">[] = [
  ...COMMERCIAL.map((p) => ({
    id: p.id,
    ...split(p.title),
    category: "COMMERCIAL" as const,
    description: p.description,
    credits: p.credits,
  })),
  ...NARRATIVE.map((p) => ({
    id: p.id,
    ...split(p.title),
    category: "SHORT FILMS" as const,
    description: p.description,
    credits: p.credits,
  })),
  { id: ACTING.dramatic.id, name: ACTING.dramatic.title, category: "ACTING" as const },
  { id: ACTING.comedic.id, name: ACTING.comedic.title, category: "ACTING" as const },
];

export const WORK: WorkItem[] = ITEMS.map((w) => ({ ...w, teaser: `/teasers/${w.id}.mp4` }));

// "SHORT FILMS" -> "/short-films"
export function categoryHref(category: WorkItem["category"]) {
  return `/${category.toLowerCase().replace(/ /g, "-")}`;
}

export const EMAIL = "alextheguo@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/alextheguo/";

// What the video popup shows for a project: the player plus its details panel.
export function workVideo(w: WorkItem) {
  return {
    src: w.id,
    title: w.name,
    type: "youtube" as const,
    details: {
      label: w.client ?? w.category,
      description: w.description,
      credits: w.credits,
    },
  };
}
