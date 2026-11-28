import type { Metadata } from "next";
import HomePage from "@/components/HomePage";

export const metadata: Metadata = {
  title: "Alexander Guo | Director & Actor",
  description:
    "Alexander Guo is a director and actor based in Los Angeles working across narrative film, national commercials, and VFX.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <HomePage />;
}
