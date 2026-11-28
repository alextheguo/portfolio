import { ACTING, COMMERCIAL, NARRATIVE } from "@/data/projects";

export type WorkItem = {
  id: string;
  name: string;
  client?: string;
  category: "COMMERCIAL" | "NARRATIVE" | "ACTING";
  description?: string;
};

// "“TARS’ First Day” | Hypercard Expense" -> name "TARS' First Day", client "Hypercard Expense"
function split(title: string) {
  const [name, client] = title.split(" | ");
  return {
    name: name.replace(/[“”]/g, "").replace(/’/g, "'").trim(),
    client: client?.trim(),
  };
}

export const WORK: WorkItem[] = [
  ...COMMERCIAL.map((p) => ({
    id: p.id,
    ...split(p.title),
    category: "COMMERCIAL" as const,
    description: p.description,
  })),
  ...NARRATIVE.map((p) => ({
    id: p.id,
    ...split(p.title),
    category: "NARRATIVE" as const,
    description: p.description,
  })),
  { id: ACTING.dramatic.id, name: ACTING.dramatic.title, category: "ACTING" as const },
  { id: ACTING.comedic.id, name: ACTING.comedic.title, category: "ACTING" as const },
];

export const EMAIL = "alextheguo@gmail.com";
export const INSTAGRAM = "https://www.instagram.com/alextheguo/";
