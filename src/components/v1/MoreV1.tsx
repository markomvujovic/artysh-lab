import Image from "next/image";

import { DoubleNoteDoodle } from "@/components/ui/doodles";
import { v1MorePrograms, v1PartnerTypes } from "@/content/v1";

import { ArrowIcon } from "./ui";

/** Ostali programi (kratko) + saradnje sa linkom ka posebnoj strani. */
export function MoreV1() {
  const [kid, kindergarten] = v1MorePrograms;

  return (
    <section id="saradnje" className="scroll-mt-24 pt-section">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <h2
          data-reveal
          className="max-w-[640px] text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]"
        >
          Kada beba poraste, muzika ostaje
        </h2>

        <div
          data-reveal-group
          className="mt-heading grid gap-4 md:grid-cols-[1.2fr_0.8fr]"
        >
          {/* Artysh Kid */}
          <a
            href={kid.href}
            className="group relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden rounded-[32px] p-7 text-paper"
          >
            <Image
              src={kid.image!}
              alt=""
              fill
              sizes="(min-width: 768px) 700px, 90vw"
              className="-z-10 object-cover object-[50%_30%] transition-transform duration-700 ease-smooth group-hover:scale-105"
            />
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-t from-ink/75 via-ink/20 to-transparent"
            />
            <span className="w-fit rounded-full bg-paper px-3 py-1 text-[0.875rem] font-bold text-ink">
              {kid.age}
            </span>
            <span className="mt-3 flex items-center justify-between gap-4">
              <span>
                <span className="block text-[2rem] leading-tight font-bold">
                  {kid.title}
                </span>
                <span className="mt-1 block text-[1.125rem]">{kid.text}</span>
              </span>
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow text-ink transition-transform duration-300 group-hover:translate-x-1">
                <ArrowIcon className="size-5" />
              </span>
            </span>
          </a>

          {/* Vrtići */}
          <a
            href={kindergarten.href}
            className="group relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[32px] bg-yellow p-7"
          >
            <DoubleNoteDoodle className="h-16 text-ink transition-transform duration-500 ease-smooth group-hover:-rotate-12" />
            <span>
              <span className="w-fit rounded-full bg-paper px-3 py-1 text-[0.875rem] font-bold">
                {kindergarten.age}
              </span>
              <span className="mt-3 block text-[2rem] leading-tight font-bold">
                {kindergarten.title}
              </span>
              <span className="mt-1 flex items-center justify-between gap-4 text-[1.125rem]">
                {kindergarten.text}
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowIcon className="size-5" />
                </span>
              </span>
            </span>
          </a>
        </div>

        {/* Saradnje */}
        <div
          data-reveal
          className="mt-4 grid gap-8 rounded-[32px] bg-pink-soft p-7 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-center"
        >
          <div>
            <p className="text-base font-bold text-ink/60">Saradnje</p>
            <p className="mt-3 text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.15] font-bold">
              Koncert za vaš vrtić, firmu, festival ili instituciju
            </p>
            <a
              href="/saradnje"
              className="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-paper px-6 text-base font-bold text-ink transition-colors hover:bg-yellow"
            >
              Saznajte više o saradnjama <ArrowIcon className="size-4" />
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-2">
            {v1PartnerTypes.map((type, i) => (
              <li
                key={type}
                className="flex items-center gap-3 rounded-2xl bg-paper p-4 text-base font-bold"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-yellow text-[0.8125rem]">
                  {i + 1}
                </span>
                {type}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
