import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Short Films | Alexander Guo",
  description: "Short films directed by Alexander Guo, including Veins.",
  alternates: { canonical: "/short-films" },
};

export default function ShortFilmsPage() {
  return <CategoryPage category="SHORT FILMS" />;
}
