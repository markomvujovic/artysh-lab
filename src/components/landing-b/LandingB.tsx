import { faq, placeholderEvents } from "@/content/landing";
import { programsB } from "@/content/landing-b";

import { ConcertsB } from "./ConcertsB";
import { FaqB } from "./FaqB";
import { HeroB } from "./HeroB";
import { NewsletterB } from "./NewsletterB";
import { PartnersB } from "./PartnersB";
import { ProgramsB } from "./ProgramsB";
import { StatsB } from "./StatsB";

/** Početna strana, opcija B: „muzički plakat i ulaznica“. */
export function LandingB() {
  return (
    <>
      <HeroB />
      <StatsB />
      <ConcertsB events={placeholderEvents} />
      <ProgramsB programs={programsB} />
      <PartnersB />
      <FaqB items={faq} />
      <NewsletterB />
    </>
  );
}
