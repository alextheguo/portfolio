import { IBM_Plex_Mono } from "next/font/google";
import IndexConcept from "@/components/concepts/IndexConcept";

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "700"] });

export default function ConceptTwo() {
  return (
    <div className={mono.className}>
      <IndexConcept />
    </div>
  );
}
