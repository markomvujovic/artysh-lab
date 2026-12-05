"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { v1Music } from "@/content/v1";

import { icons, MusicIntro, photos, tones } from "./music-shared";

/*
 * Varijante sekcije „Zašto muzika“ za poređenje (isti sadržaj, različit raspored):
 *  1 MusicFeature  - istaknute kartice u nizu, ilustracija gore desno
 *  2 MusicTabs     - levo se bira oblast, desno se otvara fotografija
 *  3 MusicTilted   - četiri blago nakrivljene kartice sa fotografijom
 *  4 MusicExpand   - paneli koji se šire na hover
 *  5 MusicGrid     - klasična 2×2 mreža
 */

const points = v1Music.points;
const num = (i: number) => String(i + 1).padStart(2, "0");

function Shell({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id="zasto-muzika"
      aria-labelledby="music-title"
      className={`scroll-mt-24 pt-block ${className}`}
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------- 1 */

/** Istaknute roze kartice u nizu (kao „Why Tines“), saksofon iz Figme gore desno lagano lebdi. */
export function MusicFeature() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to("[data-float]", {
          y: -14,
          rotate: 4,
          duration: 2.6,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
        gsap.from("[data-feature]", {
          y: 48,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: "[data-feature]",
            start: "top 85%",
            once: true,
          },
        });
      });
    },
    { scope: root },
  );

  return (
    <Shell>
      <div ref={root}>
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <MusicIntro />
          <div aria-hidden className="hidden justify-end pr-6 lg:flex">
            <Image
              data-float
              src="/icons/stat-instrument.svg"
              alt=""
              width={73}
              height={58}
              className="h-auto w-[240px]"
            />
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {points.map((p) => {
            const Icon = icons[p.icon];
            return (
              <li
                key={p.title}
                data-feature
                className="group flex min-h-[320px] flex-col justify-between rounded-[28px] bg-pink p-7 transition-transform duration-500 ease-smooth hover:-translate-y-1.5 lg:min-h-[400px]"
              >
                <p className="text-[1.25rem] leading-[1.45]">
                  <strong className="font-bold">{p.title}.</strong> {p.text}
                </p>
                <span className="mt-8 grid size-20 place-content-center rounded-full bg-paper transition-transform duration-500 ease-smooth group-hover:-rotate-12 group-hover:scale-110">
                  <Icon className="size-10" />
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------------- 2 */

/** Levo lista oblasti, desno fotografija izabrane. Menja se sama na 6 s dok korisnik ne izabere. */
export function MusicTabs() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(
      () => setActive((a) => (a + 1) % points.length),
      6000,
    );
    return () => window.clearInterval(t);
  }, [auto]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <Shell>
      <MusicIntro />

      <div className="mt-12 grid gap-4 lg:mt-14 lg:grid-cols-2 lg:gap-6">
        {/* Fotografija */}
        <div
          data-reveal
          className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-cream lg:order-2 lg:aspect-auto"
        >
          {points.map((p, i) => {
            const ph = photos[p.icon];
            return (
              <Image
                key={p.title}
                src={ph.src}
                alt={i === active ? ph.alt : ""}
                fill
                sizes="(min-width: 1024px) 600px, 100vw"
                style={{ objectPosition: ph.position }}
                className={`object-cover transition-[opacity,scale] duration-700 ease-smooth ${
                  i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            );
          })}
        </div>

        {/* Lista */}
        <div className="grid gap-3" role="group" aria-label="Oblasti razvoja">
          {points.map((p, i) => {
            const on = i === active;
            const Icon = icons[p.icon];
            return (
              <button
                key={p.title}
                type="button"
                data-reveal
                aria-pressed={on}
                onClick={() => pick(i)}
                onMouseEnter={() => pick(i)}
                onFocus={() => pick(i)}
                className={`flex items-start gap-5 rounded-[24px] border-2 p-6 text-left transition-colors duration-300 sm:p-7 ${
                  on
                    ? "border-yellow bg-yellow"
                    : "border-ink/10 hover:border-ink/25"
                }`}
              >
                <span
                  className={`grid size-12 shrink-0 place-content-center rounded-[16px] transition-colors duration-300 ${
                    on ? "bg-paper" : "bg-cream"
                  }`}
                >
                  <Icon className="size-7" />
                </span>
                <span>
                  <span className="block text-[0.8125rem] font-bold tracking-wide text-ink/50">
                    {num(i)}
                  </span>
                  <span className="mt-1 block text-[1.5rem] leading-tight font-bold">
                    {p.title}
                  </span>
                  <span className="mt-2 block text-base leading-[1.6] text-ink/75">
                    {p.text}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------------- 3 */

const TILT = [-4, 1.5, -1.5, 4];
const LIFT = [18, 0, 0, 18];

/** Četiri bele kartice sa fotografijom, blago nakrivljene. Pri ulasku se raspoređuju iz sredine kao lepeza. */
export function MusicTilted() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-tilt]");
          cards.forEach((card, i) => {
            const toCenter = (1.5 - i) * 110;
            gsap.fromTo(
              card,
              { x: toCenter, y: 80, rotate: 0, autoAlpha: 0 },
              {
                x: 0,
                y: LIFT[i],
                rotate: TILT[i],
                autoAlpha: 1,
                duration: 1.1,
                delay: i * 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: root.current,
                  start: "top 70%",
                  once: true,
                },
              },
            );
          });
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      id="zasto-muzika"
      aria-labelledby="music-title"
      className="mx-2 mt-block scroll-mt-24 rounded-[40px] bg-cream py-16 sm:mx-3 lg:rounded-[64px] lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <MusicIntro center />

        <div
          ref={root}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:pb-6"
        >
          {points.map((p) => {
            const ph = photos[p.icon];
            return (
              <div key={p.title} data-tilt>
                <article className="h-full rounded-[28px] bg-paper p-3 shadow-[0_24px_50px_-24px_rgb(0_0_0/0.3)] transition-[translate,scale] duration-500 ease-smooth hover:-translate-y-2 hover:scale-[1.02]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[20px]">
                    <Image
                      src={ph.src}
                      alt={ph.alt}
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                      style={{ objectPosition: ph.position }}
                      className="object-cover"
                    />
                  </div>
                  <div className="px-3 pt-5 pb-4">
                    <h3 className="text-[1.375rem] leading-tight font-bold">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-base leading-[1.6] text-ink/75">
                      {p.text}
                    </p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- 4 */

/** Paneli u nizu: aktivan (hover / fokus) se raširi i pokaže tekst, ostali pokazuju samo naslov. */
export function MusicExpand() {
  const [active, setActive] = useState(0);

  return (
    <Shell>
      <MusicIntro />

      <div
        data-reveal
        className="mt-12 grid gap-3 lg:mt-14 lg:flex lg:h-[480px]"
      >
        {points.map((p, i) => {
          const on = i === active;
          const ph = photos[p.icon];
          const Icon = icons[p.icon];
          return (
            <article
              key={p.title}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`relative flex min-h-[420px] cursor-pointer flex-col overflow-hidden rounded-[28px] outline-pink transition-[flex-grow] duration-700 ease-smooth focus-visible:outline-2 focus-visible:outline-offset-2 lg:min-h-0 lg:basis-0 ${
                tones[p.tone].card
              } ${on ? "lg:grow-[2.6]" : "lg:grow"}`}
            >
              <div className="relative z-10 p-7">
                <div className="flex items-center justify-between">
                  <span className="text-base font-bold opacity-40">
                    {num(i)}
                  </span>
                  <Icon className="size-7" />
                </div>
                <h3 className="mt-4 text-[1.5rem] leading-tight font-bold">
                  {p.title}
                </h3>
                <p
                  className={`mt-2 text-base leading-[1.6] transition-[opacity,translate] duration-500 ease-smooth lg:w-[min(340px,100%)] ${
                    on
                      ? "opacity-100 lg:translate-y-0 lg:delay-200"
                      : "lg:pointer-events-none lg:translate-y-3 lg:opacity-0"
                  }`}
                >
                  {p.text}
                </p>
              </div>

              {/* Fotografija u donjem delu panela */}
              <div className="relative mx-3 mt-auto mb-3 h-[180px] overflow-hidden rounded-[20px] lg:h-[46%]">
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  style={{ objectPosition: ph.position }}
                  className={`object-cover transition-[scale] duration-700 ease-smooth ${on ? "scale-100" : "scale-110"}`}
                />
              </div>
            </article>
          );
        })}
      </div>
    </Shell>
  );
}

/* ---------------------------------------------------------------- 5 */

/** Klasična 2×2 mreža: uvod levo, kartice desno. Kartice ulaze jedna za drugom, ikonice „iskoče“. */
export function MusicGrid() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: "top 78%",
            once: true,
          },
        });
        tl.from("[data-grid-card]", {
          y: 40,
          scale: 0.96,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
        }).from(
          "[data-grid-icon]",
          {
            scale: 0,
            rotate: -30,
            duration: 0.6,
            ease: "back.out(2)",
            stagger: 0.12,
          },
          0.25,
        );
      });
    },
    { scope: root },
  );

  return (
    <Shell>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <MusicIntro className="lg:sticky lg:top-28 lg:self-start" />

        <div ref={root} className="grid gap-4 sm:grid-cols-2">
          {points.map((p, i) => {
            const Icon = icons[p.icon];
            const tone = tones[p.tone];
            return (
              <article
                key={p.title}
                data-grid-card
                className={`rounded-[28px] p-7 transition-transform duration-500 ease-smooth hover:-translate-y-1 ${tone.card}`}
              >
                <div className="flex items-start justify-between">
                  <span
                    data-grid-icon
                    className={`grid size-14 place-content-center rounded-[18px] ${tone.badge}`}
                  >
                    <Icon className="size-8" />
                  </span>
                  <span className="text-base font-bold opacity-40">
                    {num(i)}
                  </span>
                </div>
                <h3 className="mt-8 text-[1.5rem] leading-tight font-bold">
                  {p.title}
                </h3>
                <p className="mt-2 text-base leading-[1.6]">{p.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}
