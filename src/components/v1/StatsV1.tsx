import Image from "next/image";

import { v1Stats } from "@/content/v1";

import { formatNumber } from "./ui";

/** Statistika odmah ispod hero-a (bez donjeg paddinga - razmak do termina daje sledeća sekcija, isti kao gore): tri broja sa ikonicama iz Figme, brojevi se odbrojavaju pri skrolu. */
export function StatsV1() {
  return (
    <section
      aria-label="ArtyshLab u brojkama"
      className="px-4 pt-block sm:px-6"
    >
      <dl
        data-reveal-group
        className="mx-auto grid max-w-[1240px] grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6"
      >
        {v1Stats.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-4 sm:justify-center lg:gap-5"
          >
            <span
              aria-hidden
              className="flex h-16 w-[68px] shrink-0 items-center justify-center lg:h-[76px] lg:w-20"
            >
              <Image
                src={s.icon}
                alt=""
                width={s.w}
                height={s.h}
                style={{ height: `${s.scale * 100}%` }}
                className="w-auto max-w-none"
              />
            </span>
            <div>
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-[clamp(2.25rem,4vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">
                  <span data-count={s.value}>{formatNumber(s.value)}</span>
                  <span className="text-pink">{s.suffix}</span>
                </span>
                <span className="mt-1.5 block text-[1.125rem] text-ink/70">
                  {s.label}
                </span>
              </dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
