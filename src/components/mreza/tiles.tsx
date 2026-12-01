"use client";

import Image from "next/image";
import { useMemo, useState, type ReactNode } from "react";

import { useReservation } from "@/components/v1/reservation-context";
import { RollingHeadline } from "@/components/v1/RollingHeadline";
import {
  ArrowIcon,
  btn,
  ClockIcon,
  formatNumber,
  MusicIcon,
  parseDate,
  PinIcon,
  PlaceholderTag,
} from "@/components/v1/ui";
import {
  gridPosts,
  gridSections,
  gridWhy,
  type GridSectionId,
} from "@/content/mreza";
import { v1Concerts, v1Hero, v1PartnerTypes, v1Stats, v1Team } from "@/content/v1";

import { useGrid } from "./GridSite";

/* ---------- Zajedničko ---------- */

/** Unutrašnji okvir pločice: ostavlja mesta za plutajuću navigaciju na dnu. */
export function TileFrame({
  children,
  className = "",
  compact = false,
}: {
  children: ReactNode;
  className?: string;
  /** Manji gornji/donji razmak, da sadržaj stane u ekran bez skrola */
  compact?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 ${
        compact
          ? "pt-12 pb-28 lg:pt-16 [@media(max-height:820px)]:pt-8 [@media(max-height:820px)]:pb-24"
          : "pt-16 pb-36 lg:pt-24"
      } ${className}`}
    >
      {children}
    </div>
  );
}

function TileHeading({
  kicker,
  title,
  children,
  className = "",
}: {
  kicker: string;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="flex items-center gap-3 text-base font-bold opacity-60">
        {kicker}
      </p>
      <h2 className="mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
        {title}
      </h2>
      {children}
    </div>
  );
}

/* ---------- Hero ---------- */

/** Ugao strelice za svaku okolnu sekciju (0° = desno) */
const arrows: {
  id: GridSectionId;
  angle: number;
  place: string;
  vertical?: "right" | "left";
}[] = [
  { id: "termini", angle: -90, place: "top-6 left-1/2 -translate-x-1/2" },
  { id: "rezervacija", angle: -45, place: "top-6 right-6" },
  {
    id: "zasto-muzika",
    angle: 0,
    place: "top-1/2 right-6 -translate-y-1/2",
    vertical: "right",
  },
  { id: "tim", angle: 45, place: "right-6 bottom-6" },
  { id: "utisci", angle: 90, place: "bottom-6 left-1/2 -translate-x-1/2" },
  { id: "saradnje", angle: 135, place: "bottom-6 left-6" },
  {
    id: "pitanja",
    angle: 0,
    place: "top-1/2 left-6 -translate-y-1/2",
    vertical: "left",
  },
  { id: "blog", angle: -135, place: "top-6 left-6" },
];

/** Hero: samo logo, naslov, CTA, slika i sledeći koncert + strelice ka svim sekcijama. */
export function HeroTile() {
  const { go } = useGrid();
  const { reserve } = useReservation();
  const next = v1Concerts[0];
  const date = parseDate(next.date);

  return (
    <div className="relative h-full min-h-[620px]">
      {arrows.map((a) => {
        const s = gridSections.find((x) => x.id === a.id)!;
        const iconFirst = Math.abs(a.angle) >= 90;
        return (
          <div key={a.id} className={`absolute z-10 ${a.place}`}>
            <button
              type="button"
              onClick={() => go(a.id)}
              className={`group inline-flex items-center gap-2 rounded-full bg-paper text-base font-bold shadow-[0_10px_30px_-14px_rgb(0_0_0/0.35)] transition-colors hover:bg-yellow ${
                a.vertical
                  ? `px-2.5 py-5 [writing-mode:vertical-rl] ${a.vertical === "left" ? "rotate-180" : ""}`
                  : "h-11 px-4"
              }`}
            >
              {iconFirst && !a.vertical && <Arrow angle={a.angle} />}
              {s.label}
              {(!iconFirst || a.vertical) && <Arrow angle={a.angle} />}
            </button>
          </div>
        );
      })}

      <div className="mx-auto grid h-full max-w-[1400px] items-center gap-10 px-[clamp(80px,9vw,150px)] py-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Image
            src="/icons/logo.svg"
            alt="ArtyshLab"
            width={46}
            height={51}
            priority
          />
          <div className="mt-8">
            <RollingHeadline
              lead={v1Hero.lead}
              words={[...v1Hero.words]}
              sticker={false}
            />
          </div>
          <button
            type="button"
            onClick={() => go("rezervacija", { focusId: "v1-first-name" })}
            className={btn("pink", "mt-10")}
          >
            Rezervišite mesto
            <ArrowIcon className="size-5" />
          </button>
        </div>

        <div className="relative hidden h-full max-h-[660px] lg:block">
          <div className="relative mx-auto aspect-[4/5] h-full max-w-full overflow-hidden rounded-t-full rounded-b-[48px] bg-yellow">
            <Image
              src="/images/program-baby.jpg"
              alt="Beba u maminom krilu drži zvečku na koncertu"
              fill
              priority
              sizes="560px"
              className="object-cover object-[50%_40%]"
            />
          </div>

          {/* Sledeći koncert - vodi pravo u rezervaciju sa izabranim terminom */}
          <button
            type="button"
            onClick={() => reserve(next.id)}
            className="group absolute -bottom-5 left-0 w-full max-w-[330px] rounded-[28px] bg-paper p-5 text-left shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)] xl:-left-8"
          >
            <span className="flex items-center gap-4">
              <span className="grid size-16 shrink-0 place-content-center rounded-2xl bg-pink text-center leading-none text-paper">
                <span className="text-[1.75rem] font-bold">{date.day}</span>
                <span className="mt-1 text-[0.75rem] font-bold uppercase">
                  {date.monthShort}
                </span>
              </span>
              <span className="min-w-0">
                <span className="block text-[0.8125rem] font-bold tracking-wide text-ink/60 uppercase">
                  Sledeći koncert
                </span>
                <span className="mt-1 flex items-center gap-1.5 text-base font-bold">
                  <ClockIcon className="size-4" /> {date.weekday}, {next.time}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 truncate text-base">
                  <PinIcon className="size-4 shrink-0" /> {next.city}
                </span>
              </span>
              <span className="ml-auto grid size-10 shrink-0 place-items-center rounded-full bg-yellow transition-transform duration-300 group-hover:translate-x-1">
                <ArrowIcon className="size-5" />
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Arrow({ angle }: { angle: number }) {
  return (
    <span className="grid size-6 place-items-center rounded-full bg-pink text-paper">
      <ArrowIcon
        className="size-3.5"
        strokeWidth={2.5}
        style={{ rotate: `${angle}deg` }}
      />
    </span>
  );
}

/* ---------- Naredni koncerti ---------- */

const ALL = "Svi gradovi";

export function ConcertsTile() {
  const { reserve, concertId } = useReservation();
  const cities = useMemo(
    () => [ALL, ...new Set(v1Concerts.map((c) => c.city))],
    [],
  );
  const [city, setCity] = useState(ALL);
  // Najviše 5 narednih termina - toliko staje u ekran bez skrola
  const list = v1Concerts
    .filter((c) => city === ALL || c.city === city)
    .slice(0, 5);

  return (
    <TileFrame compact>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <TileHeading kicker="Termini" title="Naredni koncerti" />
        <div
          role="group"
          aria-label="Filter po gradu"
          className="flex flex-wrap gap-2"
        >
          {cities.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={city === c}
              onClick={() => setCity(c)}
              className={`h-11 rounded-full px-5 text-base font-bold transition-colors ${
                city === c
                  ? "bg-pink text-paper"
                  : "bg-cream hover:bg-yellow-light"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid gap-2.5">
        {list.map((c) => {
          const d = parseDate(c.date);
          const selected = c.id === concertId;
          return (
            <li
              key={c.id}
              className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 rounded-[24px] bg-cream p-2.5 transition-colors hover:bg-yellow-light/60 md:grid-cols-[auto_1fr_auto] md:pr-4"
            >
              <div className="grid size-16 place-content-center rounded-[16px] bg-paper text-center leading-none">
                <span className="text-[0.75rem] font-bold text-ink/60 uppercase">
                  {d.weekdayShort}
                </span>
                <span className="text-[1.5rem] font-bold">{d.day}</span>
                <span className="mt-0.5 text-[0.75rem] font-bold uppercase">
                  {d.monthShort}
                </span>
              </div>
              <div className="min-w-0">
                <p className="text-[1.25rem] font-bold">Baby Artysh koncert</p>
                <ul className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1.5 text-base">
                  <li className="flex items-center gap-1.5">
                    <ClockIcon className="size-4" /> {c.time}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <PinIcon className="size-4" /> {c.city}, {c.venue}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <MusicIcon className="size-4" /> {c.duo}
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => reserve(c.id)}
                aria-label={`Rezervišite mesto: ${d.weekday} ${d.day}. ${d.month}, ${c.time}, ${c.city}`}
                className={`col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-bold transition-colors md:col-span-1 ${
                  selected
                    ? "bg-pink text-paper"
                    : "bg-yellow group-hover:bg-pink group-hover:text-paper"
                }`}
              >
                Rezervišite
                <ArrowIcon className="size-4" />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 flex items-center gap-2 text-[0.875rem] opacity-70">
        Termini su primer <PlaceholderTag />
      </p>
    </TileFrame>
  );
}

/* ---------- Zašto muzika ---------- */

export function WhyTile() {
  return (
    <TileFrame>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <p className="flex items-center gap-3 text-base font-bold">
            Zašto muzika <PlaceholderTag />
          </p>
          <h2 className="mt-3 text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05] font-bold tracking-[-0.02em] text-paper">
            {gridWhy.title}
          </h2>
          <p className="mt-6 max-w-[460px] text-[1.125rem] leading-[1.6]">
            {gridWhy.intro}
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {gridWhy.facts.map((f) => (
              <li
                key={f}
                className="rounded-full bg-paper px-4 py-2 text-base font-bold"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>

        <ol className="grid gap-3">
          {gridWhy.points.map((p, i) => (
            <li
              key={p.title}
              className="grid grid-cols-[auto_1fr] gap-5 rounded-[32px] bg-paper p-6 sm:p-8"
            >
              <span className="grid size-12 place-items-center rounded-full bg-yellow text-[1.25rem] font-bold">
                {i + 1}
              </span>
              <span>
                <span className="block text-[1.5rem] leading-tight font-bold">
                  {p.title}
                </span>
                <span className="mt-2 block text-base leading-[1.6]">
                  {p.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </TileFrame>
  );
}

/* ---------- Tim ---------- */

export function TeamTile() {
  return (
    <TileFrame>
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <TileHeading kicker="Ko stoji iza koncerata" title={v1Team.title}>
            <p className="mt-5 max-w-[460px] text-[1.125rem] leading-[1.6]">
              {v1Team.text}
            </p>
          </TileHeading>

          <dl className="mt-10 grid grid-cols-3 gap-2 rounded-[32px] bg-pink-soft p-6">
            {v1Stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-[clamp(1.75rem,3.4vw,3rem)] leading-none font-bold tracking-[-0.03em]">
                    {formatNumber(s.value)}
                    <span className="text-pink">{s.suffix}</span>
                  </span>
                  <span className="mt-2 block text-base text-ink/70">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 flex items-center gap-2 text-[0.875rem] opacity-60">
            Brojke ažuriramo <PlaceholderTag />
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {v1Team.founders.map((f, i) => (
            <li
              key={f.role}
              className={`rounded-[32px] p-6 ${i === 0 ? "bg-yellow" : "bg-pink-soft sm:mt-12"}`}
            >
              <div className="grid aspect-square place-items-center rounded-[24px] bg-paper/60 text-center">
                <span className="text-base font-bold opacity-50">
                  Fotografija uskoro
                </span>
              </div>
              <p className="mt-5 flex items-center gap-2 text-base font-bold">
                {f.name} <PlaceholderTag />
              </p>
              <p className="mt-1 text-[1.375rem] leading-tight font-bold">
                {f.role}
              </p>
              <p className="mt-2 text-base leading-[1.6]">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </TileFrame>
  );
}

/* ---------- Saradnje ---------- */

export function PartnersTile() {
  return (
    <TileFrame>
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <TileHeading
            kicker="Saradnje"
            title="Koncert za vaš vrtić, firmu, festival ili instituciju"
          >
            <p className="mt-5 max-w-[460px] text-[1.125rem] leading-[1.6]">
              Dolazimo sa koncertom kod vas - prilagođavamo program prostoru i
              grupi.
              <PlaceholderTag className="ml-2" />
            </p>
          </TileHeading>

          <ul className="mt-8 grid grid-cols-2 gap-2">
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

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="/saradnje" className={btn("pink")}>
              Saznajte više <ArrowIcon className="size-5" />
            </a>
            <a href="mailto:info@artyshlab.rs" className={btn("paper")}>
              Pišite nam
            </a>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[40px] lg:aspect-[4/5]">
          <Image
            src="/images/saradnje.jpg"
            alt="Roditelji i bebe na šarenoj podlozi tokom koncerta"
            fill
            sizes="(min-width: 1024px) 600px, 90vw"
            className="object-cover object-[60%_60%]"
          />
        </div>
      </div>
    </TileFrame>
  );
}

/* ---------- Blog ---------- */

export function BlogTile() {
  return (
    <TileFrame>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <TileHeading kicker="Blog" title="Muzika i razvoj, za roditelje" />
        <a href="/blog" className={btn("outline")}>
          Svi tekstovi
        </a>
      </div>

      <ul className="mt-heading grid gap-4 md:grid-cols-3">
        {gridPosts.map((p) => (
          <li key={p.title}>
            <a href="/blog" className="group block">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-[32px]">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 400px, 90vw"
                  className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
                  style={{ objectPosition: p.position }}
                />
              </span>
              <span className="mt-4 inline-flex rounded-full bg-paper px-3 py-1 text-[0.875rem] font-bold">
                {p.tag}
              </span>
              <span className="mt-3 block text-[1.375rem] leading-tight font-bold group-hover:text-pink">
                {p.title}
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 flex items-center gap-2 text-base opacity-70">
        Tekstovi su primer <PlaceholderTag />
      </p>
    </TileFrame>
  );
}
