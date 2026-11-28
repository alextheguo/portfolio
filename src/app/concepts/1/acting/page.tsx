import type { Metadata } from "next";
import CinematicCategory from "@/components/concepts/cinematic/CinematicCategory";

export const metadata: Metadata = { title: "Acting | Concept 1 | Alexander Guo" };

export default function ActingPage() {
  return <CinematicCategory category="ACTING" />;
}
