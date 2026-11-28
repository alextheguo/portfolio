import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Acting | Alexander Guo",
  description:
    "Dramatic and comedic acting reels for Alexander Guo, represented by the Daniel Hoff Agency.",
  alternates: { canonical: "/acting" },
};

export default function ActingPage() {
  return <CategoryPage category="ACTING" />;
}
