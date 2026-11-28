import type { Metadata } from "next";
import CategoryPage from "@/components/CategoryPage";

export const metadata: Metadata = {
  title: "Commercial | Alexander Guo",
  description:
    "Commercial directing work from Alexander Guo, including spots for Onitsuka Tiger, Maruchan, Hypercard Expense, and more.",
  alternates: { canonical: "/commercial" },
};

export default function CommercialPage() {
  return <CategoryPage category="COMMERCIAL" />;
}
