import type { HeroPhoto } from "@/content/hero-photos";

import { ConcertsV1 } from "./ConcertsV1";
import { FaqV1, NewsletterV1 } from "./FaqNewsletterV1";
import { HeroV1 } from "./HeroV1";
import { HowItWorksV1 } from "./HowItWorksV1";
import { ScrollEffects } from "./motion";
import { StatsV1 } from "./StatsV1";
import { MoreV1 } from "./MoreV1";
import { MusicV1 } from "./MusicV1";
import { ReservationProvider } from "./reservation-context";
import { ReservationV1 } from "./ReservationV1";
import { TeamV1 } from "./TeamV1";
import { VoicesV1 } from "./VoicesV1";

/**
 * Verzija 1 početne strane (iz intervjua sa klijentom), redosled je vođen rezervacijom:
 * hero → statistika → termini → zašto muzika → kako izgleda → tim → utisci → ostali programi i saradnje → rezervacija → FAQ → newsletter.
 */
export function LandingV1({ heroPhoto }: { heroPhoto?: HeroPhoto } = {}) {
  return (
    <ReservationProvider>
      <HeroV1 photo={heroPhoto} />
      <StatsV1 />
      <ConcertsV1 />
      <MusicV1 />
      <HowItWorksV1 />
      <TeamV1 />
      <VoicesV1 />
      <MoreV1 />
      <ReservationV1 />
      <FaqV1 />
      <NewsletterV1 />
      <ScrollEffects />
    </ReservationProvider>
  );
}
