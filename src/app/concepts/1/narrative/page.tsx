import type { Metadata } from "next";
import CinematicCategory from "@/components/concepts/cinematic/CinematicCategory";

export const metadata: Metadata = { title: "Narrative | Concept 1 | Alexander Guo" };

export default function NarrativePage() {
  return <CinematicCategory category="NARRATIVE" />;
}
