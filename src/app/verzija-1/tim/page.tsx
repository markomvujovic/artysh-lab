import type { Metadata } from "next";

import { TeamGrid, TeamHeading } from "@/components/v1/TeamV1";
import { v1TeamSection } from "@/content/v1";

export const metadata: Metadata = {
  title: "Tim - ArtyshLab",
  description: "Muzičari i saradnici koji stoje iza ArtyshLab koncerata za bebe.",
};

/* Ceo tim. Varijanta kartice prati izbor sa početne (za sada 7, po Figmi: opis na kartici). */
export default function TeamPage() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-36 pb-block sm:px-6">
      <TeamHeading as="h1" />
      <div className="mt-heading">
        <TeamGrid variant="7" members={v1TeamSection.members} />
      </div>
    </section>
  );
}
