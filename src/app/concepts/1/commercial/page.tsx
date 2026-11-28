import type { Metadata } from "next";
import CinematicCategory from "@/components/concepts/cinematic/CinematicCategory";

export const metadata: Metadata = { title: "Commercial | Concept 1 | Alexander Guo" };

export default function CommercialPage() {
  return <CinematicCategory category="COMMERCIAL" />;
}
