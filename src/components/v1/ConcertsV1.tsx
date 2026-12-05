"use client";

import { useMemo, useState } from "react";

import { v1Concerts } from "@/content/v1";

import { useReservation } from "./reservation-context";
import {
  ArrowIcon,
  btnMotion,
  ClockIcon,
  MusicIcon,
  parseDate,
  PinIcon,
} from "./ui";

const ALL = "Svi gradovi";

/**
 * Termini visoko na strani: lista grupisana po mesecima (inspiracija: Apollo / TheyDo event liste),
 * filter po gradu, a „Rezervišite“ bira termin u formi i skroluje do nje.
 */
export function ConcertsV1() {
  const { reserve, concertId } = useReservation();
  const cities = useMemo(
    () => [ALL, ...new Set(v1Concerts.map((c) => c.city))],
    [],
  );
  const [city, setCity] = useState(ALL);

  const groups = useMemo(() => {
    const list = v1Concerts.filter((c) => city === ALL || c.city === city);
    const map = new Map<string, { label: string; items: typeof list }>();
    for (const c of list) {
      const d = parseDate(c.date);
      const group = map.get(d.monthKey) ?? {
        label: `${d.month} ${d.year}`,
        items: [],
      };
      group.items.push(c);
      map.set(d.monthKey, group);
    }
    return [...map.values()];
  }, [city]);

  return (
    <section id="termini" className="scroll-mt-24 pt-block">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div data-reveal>
            <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
              Predstojeći koncerti
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter po gradu"
            data-reveal
            className="flex flex-wrap gap-2"
          >
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={city === c}
                onClick={() => setCity(c)}
                className={`h-11 rounded-full px-5 text-base font-bold transition-colors ${
                  city === c ? "bg-ink text-paper" : "bg-ink/5 hover:bg-ink/10"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-heading space-y-10">
          {groups.map((group) => (
            <div key={group.label}>
              <h3 className="flex items-center gap-4 text-base font-bold capitalize">
                {group.label}
                <span className="h-px flex-1 bg-ink/10" />
              </h3>

              <ul data-reveal-group className="mt-4 grid gap-3">
                {group.items.map((c) => {
                  const d = parseDate(c.date);
                  const selected = c.id === concertId;
                  return (
                    <li
                      key={c.id}
                      className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 rounded-[28px] bg-yellow-light/80 p-4 sm:p-5 md:grid-cols-[auto_1fr_auto]"
                    >
                      <div className="grid size-[76px] place-content-center rounded-[22px] bg-paper text-center leading-none sm:size-[88px]">
                        <span className="text-[0.75rem] font-bold text-ink/60 uppercase">
                          {d.weekdayShort}
                        </span>
                        <span className="mt-1 text-[2rem] font-bold sm:text-[2.25rem]">
                          {d.day}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p className="text-[1.25rem] font-bold sm:text-[1.375rem]">
                          Baby Artysh koncert{" "}
                          <span className="font-normal text-ink/60">
                            (0-3 godine)
                          </span>
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-base">
                          <li className="flex items-center gap-1.5">
                            <ClockIcon className="size-4 shrink-0 -translate-y-px" />{" "}
                            {c.time}
                          </li>
                          <li className="flex items-center gap-1.5">
                            <PinIcon className="size-4 shrink-0 -translate-y-px" />{" "}
                            {c.city}, {c.venue}
                          </li>
                          <li className="flex items-center gap-1.5">
                            <MusicIcon className="size-4 shrink-0 -translate-y-px" />{" "}
                            {c.duo}
                          </li>
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => reserve(c.id)}
                        aria-label={`Rezervišite mesto: ${d.weekday} ${d.day}. ${d.month}, ${c.time}, ${c.city}`}
                        aria-pressed={selected}
                        className={`col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pink px-6 text-base font-bold text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink md:col-span-1 ${btnMotion}`}
                      >
                        <span>Rezervišite</span>
                        <ArrowIcon className="size-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-8 text-base">
          Nove termine objavljujemo nekoliko puta mesečno.{" "}
          <a
            href="#newsletter"
            className="font-bold underline decoration-pink decoration-2 underline-offset-4"
          >
            Prijavite se na newsletter
          </a>{" "}
          i saznajte prvi.
        </p>
      </div>
    </section>
  );
}
