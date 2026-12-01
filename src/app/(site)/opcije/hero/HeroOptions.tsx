import type { Metadata } from "next";

import { Hero } from "@/components/sections/Hero";
import { HeroCollage } from "@/components/sections/hero/HeroCollage";
import { HeroNextConcert } from "@/components/sections/hero/HeroNextConcert";
import { placeholderEvents } from "@/content/landing";

import { OptionSwitcher } from "../OptionSwitcher";

/* Privremene stranice za poređenje opcija hero sekcije (/opcije/hero/a|b|c). Brišemo ih kada izaberemo jednu. */

const variants = {
  a: { label: "Figma", render: () => <Hero /> },
  b: { label: "Kolaž", render: () => <HeroCollage /> },
  c: { label: "Sledeći koncert", render: () => <HeroNextConcert nextEvent={placeholderEvents[0]} /> },
};

type Variant = keyof typeof variants;

export const metadata: Metadata = { title: "Hero opcije", robots: { index: false } };

export function HeroOptions({ current }: { current: Variant }) {
  return (
    <>
      {variants[current].render()}

      <OptionSwitcher
        label="Opcije hero sekcije"
        current={current}
        options={(Object.keys(variants) as Variant[]).map((key) => ({
          key,
          label: variants[key].label,
          href: `/opcije/hero/${key}`,
        }))}
      />
    </>
  );
}
