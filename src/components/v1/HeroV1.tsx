"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

import {
  heroChosen,
  type HeroAlign,
  type HeroPhoto,
} from "@/content/hero-photos";
import { v1Concerts, v1Hero } from "@/content/v1";

import { useReservation } from "./reservation-context";
import { ArrowIcon, btn, ClockIcon, parseDate, PinIcon } from "./ui";

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const url = (file: string) => `url(${BASE}/images/${file})`;
const FULL = "linear-gradient(#000 0 0)";

type MaskLayer = { image: string; size: string; position: string };

/** Isečak u preklopu: oblik se oduzima od pune maske (exclude / xor). */
const cutout = (outer: MaskLayer, inner: MaskLayer): CSSProperties => {
  const image = `${inner.image}, ${outer.image}`;
  const size = `${inner.size}, ${outer.size}`;
  const position = `${inner.position}, ${outer.position}`;
  return {
    maskImage: image,
    WebkitMaskImage: image,
    maskSize: size,
    WebkitMaskSize: size,
    maskPosition: position,
    WebkitMaskPosition: position,
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskComposite: "exclude",
    WebkitMaskComposite: "xor",
  };
};

const fullLayer: MaskLayer = {
  image: FULL,
  size: "100% 100%",
  position: "0 0",
};
const holeLayer: MaskLayer = {
  image: url("hero-shape.svg"),
  size: "var(--s) var(--s)",
  position: "var(--x) var(--y)",
};
const ringLayer: MaskLayer = {
  image: url("hero-shape-back.svg"),
  size: "calc(var(--s) * 1.2) calc(var(--s) * 1.2)",
  position: "calc(var(--x) - var(--s) * 0.1) var(--yb)",
};

/*
 * Raspored po strani isečka. Klase su napisane u celosti da bi ih Tailwind pronašao.
 * --s veličina isečka, --x/--y gornji levi ugao (cqw = širina sekcije).
 * Na telefonu i tabletu je isečak uvek dole, preko cele širine.
 */
const LAYOUT: Record<
  HeroAlign,
  {
    hole: string;
    overlay: string;
    swoosh: string;
    content: string;
    block: string;
    ticket: string;
  }
> = {
  right: {
    hole: "lg:[--s:min(52cqw,84svh,800px)] lg:[--x:calc(100cqw-var(--s)+4cqw)] lg:[--y:55%] lg:[--yb:55%]",
    overlay:
      "bg-[linear-gradient(100deg,rgb(255_247_232/0.95)_0%,rgb(255_247_232/0.9)_45%,rgb(253_225_156/0.88)_100%)]",
    swoosh: "left-0 lg:block",
    content: "lg:items-center",
    block: "lg:max-w-[min(560px,42vw)]",
    ticket: "lg:bottom-[9%] lg:left-[calc(var(--x)+var(--s)*0.02)]",
  },
  left: {
    hole: "lg:[--s:min(52cqw,84svh,800px)] lg:[--x:-4cqw] lg:[--y:55%] lg:[--yb:55%]",
    overlay:
      "bg-[linear-gradient(100deg,rgb(255_247_232/0.95)_0%,rgb(255_247_232/0.9)_45%,rgb(253_225_156/0.88)_100%)] lg:bg-[linear-gradient(260deg,rgb(255_247_232/0.95)_0%,rgb(255_247_232/0.9)_45%,rgb(253_225_156/0.88)_100%)]",
    swoosh: "right-0 -scale-x-100 lg:block",
    content: "lg:items-center lg:justify-end",
    block: "lg:max-w-[min(560px,42vw)]",
    ticket: "lg:bottom-[9%] lg:left-[calc(var(--x)+var(--s)*0.98-330px)]",
  },
  center: {
    hole: "lg:[--s:min(56cqw,60svh,660px)] lg:[--x:calc(50cqw-var(--s)/2)] lg:[--y:calc(100%+var(--s)*0.18)] lg:[--yb:calc(var(--y)+var(--s)*0.1)]",
    overlay:
      "bg-[linear-gradient(100deg,rgb(255_247_232/0.95)_0%,rgb(255_247_232/0.9)_45%,rgb(253_225_156/0.88)_100%)] lg:bg-[linear-gradient(180deg,rgb(255_247_232/0.95)_0%,rgb(255_247_232/0.9)_45%,rgb(253_225_156/0.88)_100%)]",
    swoosh: "",
    content: "lg:items-start lg:justify-center lg:pt-[124px] lg:text-center",
    block:
      "lg:max-w-[720px] lg:[&_h1]:text-[clamp(2.5rem,4.4vw,4rem)] lg:[&_p]:mx-auto",
    ticket: "lg:bottom-[9%] lg:left-[calc(var(--x)+var(--s)*0.82)]",
  },
};

/**
 * Hero: jedna fotografija koncerta u pozadini, preko nje nežan preklop u brend bojama
 * u kome je izrezan nepravilan oblik - kroz njega se koncert vidi jasno.
 * Isečak prati najzanimljiviji deo fotografije (desno, levo ili u sredini).
 * Statičan naslov, kratak tekst, glavni CTA i „karta“ za sledeći koncert.
 */
export function HeroV1({ photo = heroChosen }: { photo?: HeroPhoto }) {
  const { reserve, concertId } = useReservation();
  const next = v1Concerts[0];
  const date = parseDate(next.date);
  const layout = LAYOUT[photo.align];

  const photoVars = {
    "--pl": photo.desk.l,
    "--pt": photo.desk.t,
    "--ph": photo.desk.h,
    "--mt": photo.mob.top,
    "--mx": photo.mob.x,
  } as CSSProperties;

  return (
    <section
      aria-labelledby="hero-title"
      style={photoVars}
      className={`relative mx-auto -mt-[76px] flex w-[calc(100%-16px)] max-w-[1440px] min-h-[max(680px,100svh)] overflow-hidden rounded-b-[40px] bg-cream [container-type:inline-size] [--s:112cqw] [--x:calc(50cqw-var(--s)/2)] [--y:calc(100%+16cqw)] [--yb:calc(var(--y)+var(--s)*0.1)] sm:w-[calc(100%-24px)] sm:[--s:88cqw] sm:[--y:calc(100%+12cqw)] lg:min-h-[min(max(680px,100svh),940px)] lg:rounded-b-[64px] ${layout.hole}`}
    >
      <div aria-hidden className="absolute inset-0">
        {/* 1. Fotografija */}
        <div className="absolute inset-x-0 top-(--mt) bottom-0 [mask-image:linear-gradient(transparent,#000_18%)] lg:inset-auto lg:top-(--pt) lg:left-(--pl) lg:aspect-[3/2] lg:h-(--ph) lg:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <Image
            src={photo.src}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 1440px, 100vw"
            className="object-cover [object-position:var(--mx)_50%] lg:[object-position:50%_50%]"
          />
        </div>

        {/* 2. Preklop sa izrezanim oblikom */}
        <div
          className={`absolute inset-0 ${layout.overlay}`}
          style={cutout(fullLayer, ringLayer)}
        />

        {/* 3. Žuti rub oko isečka */}
        <div
          className="absolute inset-0 bg-yellow/75"
          style={cutout(ringLayer, holeLayer)}
        />

        {/* 4. Svetao talas iza naslova */}
        {layout.swoosh && (
          <div
            className={`absolute inset-y-0 hidden w-[60%] bg-paper/55 ${layout.swoosh}`}
            style={{
              maskImage: url("hero-swoosh.svg"),
              WebkitMaskImage: url("hero-swoosh.svg"),
              maskSize: "100% 100%",
              WebkitMaskSize: "100% 100%",
            }}
          />
        )}
      </div>

      {/* Sadržaj */}
      <div
        className={`relative mx-auto flex w-full max-w-[1240px] px-4 pt-[132px] pb-12 sm:px-6 lg:pt-[96px] lg:pb-16 ${layout.content}`}
      >
        <div className={`max-w-[560px] ${layout.block}`}>
          <h1
            id="hero-title"
            data-reveal
            className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.04] font-bold tracking-[-0.025em]"
          >
            {v1Hero.title}
            <span className="block text-pink">{v1Hero.titleAccent}</span>
          </h1>

          <p
            data-reveal
            className="mt-5 max-w-[500px] text-[1.125rem] leading-[1.6] text-ink/80 lg:mt-6"
          >
            {v1Hero.intro}
          </p>

          <div data-reveal className="mt-10 lg:mt-12">
            <a
              href="#rezervacija"
              onClick={(e) => {
                e.preventDefault();
                reserve(concertId);
              }}
              className={btn("pink")}
            >
              <span>Rezervišite mesto</span>
              <ArrowIcon className="size-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Sledeći koncert: „karta“ zakačena za ivicu isečka, unapred bira taj termin u formi */}
      <div
        className={`absolute bottom-5 left-4 z-10 sm:bottom-8 sm:left-6 ${layout.ticket}`}
      >
        <button
          type="button"
          data-reveal
          onClick={() => reserve(next.id)}
          aria-label={`Rezervišite sledeći koncert: ${date.weekday} ${date.day}. ${date.month}, ${next.time}, ${next.city}`}
          className="group block -rotate-3 text-left transition-transform duration-300 ease-smooth hover:rotate-0"
        >
          <span className="flex overflow-hidden rounded-[20px] bg-paper shadow-[0_18px_40px_-16px_rgb(0_0_0/0.45)]">
            <span className="grid w-[74px] shrink-0 place-content-center bg-yellow text-center leading-none">
              <span className="text-[1.75rem] font-bold">{date.day}</span>
              <span className="mt-1 text-[0.75rem] font-bold uppercase">
                {date.monthShort}
              </span>
            </span>
            <span className="border-l-2 border-dashed border-ink/15 py-3 pr-5 pl-4">
              <span className="block text-[0.75rem] font-bold tracking-wide text-ink/55 uppercase">
                Sledeći koncert
              </span>
              <span className="mt-1 flex items-center gap-x-3 text-[0.9375rem] font-bold whitespace-nowrap">
                <span className="flex items-center gap-1">
                  <ClockIcon className="size-3.5 shrink-0 -translate-y-px" />
                  {date.weekday}, {next.time}
                </span>
                <span className="flex items-center gap-1">
                  <PinIcon className="size-3.5 shrink-0 -translate-y-px" />
                  {next.city}
                </span>
              </span>
              <span className="mt-1.5 flex items-center gap-1 text-[0.875rem] font-bold text-pink">
                Izaberite termin
                <ArrowIcon className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
