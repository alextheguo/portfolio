import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Narrative | Alexander Guo",
  description: "Short films and narrative work directed by Alexander Guo, including Veins.",
  alternates: { canonical: "/narrative" },
};

export default function NarrativePage() {
  return <CategoryPage category="NARRATIVE" />;
}
