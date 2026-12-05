import type { Metadata } from "next";

import { LandingV1 } from "@/components/v1/LandingV1";

export const metadata: Metadata = {
  title: "Verzija 1 - ArtyshLab",
  description:
    "Interaktivni koncerti uživo za bebe od 0 do 3 godine i njihove roditelje.",
};

export default function Verzija1Page() {
  return <LandingV1 />;
}
