import type { Metadata } from "next";
import ConceptSwitcher from "@/components/concepts/ConceptSwitcher";

export const metadata: Metadata = {
  title: "Redesign Concepts | Alexander Guo",
  robots: { index: false, follow: false },
};

export default function ConceptsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ConceptSwitcher />
    </>
  );
}
