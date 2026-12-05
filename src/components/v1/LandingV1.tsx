import type { MusicVariantId } from "@/content/music-variants";
import type { StoryVariantId } from "@/content/story-variants";
import type { TeamVariantId } from "@/content/team-variants";

import { ConcertsV1 } from "./ConcertsV1";
import { FaqV1, NewsletterV1 } from "./FaqNewsletterV1";
import { HeroV1 } from "./HeroV1";
import { ScrollEffects } from "./motion";
import { StatsV1 } from "./StatsV1";
import { StoryV1 } from "./StoryV1";
import { MoreV1 } from "./MoreV1";
import { MusicSection } from "./MusicSection";
import { ReservationProvider } from "./reservation-context";
import { ReservationV1 } from "./ReservationV1";
import { TeamV1 } from "./TeamV1";
import { VoicesV1 } from "./VoicesV1";

/**
 * Verzija 1 početne strane (iz intervjua sa klijentom), redosled je vođen rezervacijom:
 * hero → statistika → termini → zašto muzika → naša priča → tim → utisci → ostali programi i saradnje → rezervacija → FAQ → newsletter.
 */
export function LandingV1({
  music = "3",
  story = "h",
  team = "7",
}: { music?: MusicVariantId; story?: StoryVariantId; team?: TeamVariantId } = {}) {
  return (
    <ReservationProvider>
      <HeroV1 />
      <StatsV1 />
      <ConcertsV1 />
      <MusicSection variant={music} />
      {/* „Kako izgleda koncert“ (HowItWorksV1) je zamenjena „Našom pričom“; komponenta je sačuvana */}
      <StoryV1 variant={story} />
      {/* Stara sekcija sa osnivačicama je sačuvana kao TeamFoundersV1 */}
      <TeamV1 variant={team} />
      <VoicesV1 />
      <MoreV1 />
      <ReservationV1 />
      <FaqV1 />
      <NewsletterV1 />
      <ScrollEffects />
    </ReservationProvider>
  );
}
