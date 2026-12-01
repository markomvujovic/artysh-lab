import type { Metadata } from "next";

import { GridSite } from "@/components/mreza/GridSite";
import {
  BlogTile,
  ConcertsTile,
  HeroTile,
  PartnersTile,
  TeamTile,
  WhyTile,
} from "@/components/mreza/tiles";
import { FaqV1 } from "@/components/v1/FaqNewsletterV1";
import { ReservationContent } from "@/components/v1/ReservationV1";
import { VoicesV1 } from "@/components/v1/VoicesV1";

export const metadata: Metadata = {
  title: "Verzija mreža - ArtyshLab",
};

export default function GridPage() {
  return (
    <GridSite
      tiles={{
        hero: <HeroTile />,
        termini: <ConcertsTile />,
        rezervacija: (
          <div className="pt-16 pb-36 lg:pt-24">
            <ReservationContent surface="bg-pink-soft" />
          </div>
        ),
        "zasto-muzika": <WhyTile />,
        tim: <TeamTile />,
        utisci: (
          <div className="pb-36 [&>section]:pt-16 lg:[&>section]:pt-24">
            <VoicesV1 />
          </div>
        ),
        saradnje: <PartnersTile />,
        pitanja: (
          <div className="pb-36 [&>section]:pt-16 lg:[&>section]:pt-24">
            <FaqV1 />
          </div>
        ),
        blog: <BlogTile />,
      }}
    />
  );
}
