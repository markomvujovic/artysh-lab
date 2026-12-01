"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

import { NoteDoodle } from "@/components/ui/doodles";
import { v1Marquee } from "@/content/v1";

/** Dve trake reči koje se pomeraju u suprotnim smerovima dok se skroluje (GSAP scrub). */
export function MarqueeV1() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const [a, b] = gsap.utils.toArray<HTMLElement>("[data-row]");
        const st = {
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        };
        gsap.fromTo(
          a,
          { xPercent: 0 },
          { xPercent: -25, ease: "none", scrollTrigger: st },
        );
        gsap.fromTo(
          b,
          { xPercent: -25 },
          { xPercent: 0, ease: "none", scrollTrigger: st },
        );
      });
    },
    { scope: root },
  );

  const row = (words: string[]) =>
    [...words, ...words, ...words].map((w, i) => (
      <span key={i} className="flex shrink-0 items-center gap-6 px-3">
        {w}
        <NoteDoodle className="h-[0.6em]" />
      </span>
    ));

  return (
    <div
      ref={root}
      aria-hidden
      className="overflow-hidden py-12 text-[clamp(2rem,4.4vw,3.75rem)] font-bold lg:py-14"
    >
      <div className="-mx-4 -rotate-2 bg-yellow py-3">
        <div data-row className="flex w-max">
          {row(v1Marquee)}
        </div>
      </div>
      <div className="-mx-4 mt-2 rotate-1 bg-pink py-3 text-paper">
        <div data-row className="flex w-max">
          {row([...v1Marquee].reverse())}
        </div>
      </div>
    </div>
  );
}
