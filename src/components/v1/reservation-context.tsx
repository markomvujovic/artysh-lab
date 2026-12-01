"use client";

import { useLenis } from "lenis/react";
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { v1Concerts } from "@/content/v1";

type ReservationContextValue = {
  concertId: string;
  setConcertId: (id: string) => void;
  /** Izabere termin i odskroluje do forme */
  reserve: (id: string) => void;
};

const ReservationContext = createContext<ReservationContextValue | null>(null);

/** Deli izabrani termin između liste termina i forme za rezervaciju. */
export function ReservationProvider({
  children,
  onReserve,
}: {
  children: ReactNode;
  /** Zamenjuje podrazumevano ponašanje (skrol do forme), npr. u verziji sa mrežom. */
  onReserve?: (id: string) => void;
}) {
  const [concertId, setConcertId] = useState(v1Concerts[0].id);
  const lenis = useLenis();

  const reserve = useCallback(
    (id: string) => {
      setConcertId(id);
      if (onReserve) return onReserve(id);
      const target = document.getElementById("rezervacija");
      if (!target) return;
      if (lenis) lenis.scrollTo(target, { offset: -88 });
      else target.scrollIntoView({ behavior: "smooth" });
      // Fokus na prvo polje posle skrola (za tastaturu i čitače ekrana)
      window.setTimeout(
        () =>
          document
            .getElementById("v1-first-name")
            ?.focus({ preventScroll: true }),
        900,
      );
    },
    [lenis, onReserve],
  );

  return (
    <ReservationContext value={{ concertId, setConcertId, reserve }}>
      {children}
    </ReservationContext>
  );
}

export function useReservation() {
  const ctx = useContext(ReservationContext);
  if (!ctx)
    throw new Error("useReservation mora biti unutar ReservationProvider");
  return ctx;
}
