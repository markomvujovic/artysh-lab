"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import { v1Music } from "@/content/v1";

import { icons, MusicIntro, tones } from "./music-shared";

/* Rotacija svake kartice u špilu: sve stoje na istom mestu, pa se prethodne vide po ivicama. */
const ROTATE = [-2, 3, -2.5, 4];

/**
 * Zašto muzika od prvog dana: levo je tekst, desno špil kartica.
 * Na desktopu se zakači omotač visine ekrana u kome je sekcija centrirana po visini - sekcija stane na sredini
 * ekrana na svakoj visini monitora, a iznad i ispod je prazna pozadina, pa ništa ne klizi. Dok se skroluje, svaka sledeća kartica uleće sdesna i legne na isto mesto preko prethodne,
 * malo drugačije zarotirana, pa se ispod vide ivice prethodnih.
 * Na mobilnom i uz reduced-motion kartice su jedna ispod druge. NACRT teksta - vidi `v1Music`.
 */
export function MusicStack() {
  const wrap = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>("[data-card]");
          gsap.set(cards[0], { rotate: ROTATE[0] });

          // Svaka kartica dobija ~70% visine ekrana skrola, dovoljno da se pročita prethodna.
          const tl = gsap.timeline({
            defaults: { ease: "power2.out" },
            scrollTrigger: {
              trigger: wrap.current,
              start: "top top",
              end: () => `+=${window.innerHeight * 0.7 * (cards.length - 1)}`,
              pin: true,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
          cards.slice(1).forEach((card, j) => {
            const i = j + 1;
            tl.fromTo(
              card,
              { x: () => window.innerWidth * 0.7, rotate: ROTATE[i] + 10 },
              { x: 0, rotate: ROTATE[i], duration: 1 },
            );
          });
        },
      );
    },
    { scope: wrap },
  );

  return (
    <div
      ref={wrap}
      className="lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:justify-center"
    >
      <section
        id="zasto-muzika"
        aria-labelledby="music-title"
        className="relative mx-2 mt-block scroll-mt-24 overflow-hidden rounded-[40px] bg-cream lg:motion-safe:mt-0 py-16 sm:mx-3 lg:rounded-[64px] lg:py-24"
      >
        <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-24">
          <MusicIntro />

          {/* Špil kartica */}
          <div className="grid gap-4 lg:w-[460px] lg:motion-safe:relative lg:motion-safe:block lg:motion-safe:h-[280px]">
            {v1Music.points.map((p, i) => {
              const Icon = icons[p.icon];
              const tone = tones[p.tone];
              return (
                <article
                  key={p.title}
                  data-card
                  className={`flex flex-col rounded-[28px] p-7 lg:motion-safe:absolute lg:motion-safe:inset-0 lg:motion-safe:shadow-[0_24px_60px_-12px_rgb(0_0_0/0.18)] ${tone.card}`}
                  style={{ zIndex: i + 1 }}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`grid size-14 place-content-center rounded-[18px] ${tone.badge}`}
                    >
                      <Icon className="size-8" />
                    </span>
                    <span className="text-base font-bold opacity-40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-6 lg:mt-auto">
                    <h3 className="text-[1.5rem] leading-tight font-bold">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-base leading-[1.6]">{p.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
