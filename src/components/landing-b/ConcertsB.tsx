"use client";

import Image from "next/image";
import { useState } from "react";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { UpcomingEvent } from "@/content/landing";
import { programFilters } from "@/content/landing-b";

type FilterId = (typeof programFilters)[number]["id"];

const weekday = new Intl.DateTimeFormat("sr-Latn-RS", { weekday: "short", timeZone: "UTC" });
const day = new Intl.DateTimeFormat("sr-Latn-RS", { day: "numeric", timeZone: "UTC" });
const month = new Intl.DateTimeFormat("sr-Latn-RS", { month: "long", timeZone: "UTC" });

/** Koncerti kao ulaznice: odsečak sa datumom (boja = program), perforacija, detalji i rezervacija. */
export function ConcertsB({ events }: { events: UpcomingEvent[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const visible = filter === "all" ? events : events.filter((e) => e.program === filter);

  return (
    <section id="koncerti" className="mt-section scroll-mt-8 bg-cream py-section">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="text-h2 leading-[1.1] font-bold">
            Izaberite
            <br />
            svoj koncert
          </h2>

          <div role="group" aria-label="Filter po programu" className="flex flex-wrap gap-2">
            {programFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className={`rounded-full border-2 px-4 py-2 text-base font-bold transition-colors ${
                  filter === f.id ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-heading space-y-5">
          {visible.map((event) => (
            <li key={event.id}>
              <Ticket event={event} />
            </li>
          ))}
          {visible.length === 0 && (
            <li className="rounded-[28px] bg-paper p-8 text-center text-lead opacity-70">
              Trenutno nema zakazanih termina za ovaj program.
            </li>
          )}
        </ul>
      </Container>
    </section>
  );
}

function Ticket({ event }: { event: UpcomingEvent }) {
  const date = new Date(event.date);
  const kid = event.program === "artysh-kid";

  return (
    <article className="flex flex-col overflow-hidden rounded-[28px] bg-paper sm:flex-row">
      {/* Odsečak ulaznice */}
      <div
        className={`flex shrink-0 items-center gap-4 px-6 py-5 sm:w-[150px] sm:flex-col sm:justify-center sm:gap-0 sm:py-8 ${
          kid ? "bg-yellow text-ink" : "bg-pink text-paper"
        }`}
      >
        <span className="text-base font-bold uppercase">{weekday.format(date)}</span>
        <span className="text-[56px] leading-none font-bold">{day.format(date).replace(".", "")}</span>
        <span className="text-base">{month.format(date)}</span>
      </div>

      {/* Perforacija sa polukružnim zasecima */}
      <div aria-hidden className="relative hidden w-0 border-l-2 border-dashed border-ink/15 sm:block">
        <span className="absolute -top-3 -left-3 size-6 rounded-full bg-cream" />
        <span className="absolute -bottom-3 -left-3 size-6 rounded-full bg-cream" />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:gap-8 md:px-8">
        <div className="min-w-0">
          <p className="text-base font-bold text-pink">{kid ? "Artysh Kid · 3,5–12 godina" : "Baby Artysh · 0–3 godine"}</p>
          <h3 className="mt-1 text-lead leading-tight font-bold">{event.title}</h3>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base opacity-70">
            <li className="flex items-center gap-2">
              <Image src="/icons/clock.svg" alt="Vreme" width={20} height={20} />
              {event.time}
            </li>
            <li className="flex items-start gap-2">
              <Image src="/icons/location.svg" alt="Lokacija" width={20} height={20} className="mt-px shrink-0" />
              {event.location}
            </li>
          </ul>
        </div>
        <ButtonLink href={event.reservationHref} variant="ink" className="self-start md:self-auto">
          Rezerviši
        </ButtonLink>
      </div>
    </article>
  );
}
