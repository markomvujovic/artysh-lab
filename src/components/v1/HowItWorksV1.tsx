"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

import { v1Steps } from "@/content/v1";

const tones = {
  paper: "bg-paper",
  yellow: "bg-yellow",
  soft: "bg-pink-soft",
  cream: "bg-cream",
  light: "bg-yellow-light",
};

/**
 * „Kako izgleda koncert“: na desktopu se sekcija zakači, a kartice klize horizontalno dok se skroluje
 * (GSAP ScrollTrigger pin + scrub), uz traku napretka. Na mobilnom i uz reduced-motion kartice su jedna ispod druge.
 */
export function HowItWorksV1({ flushTop = false }: { flushTop?: boolean }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const el = track.current!;
          const distance = () => el.scrollWidth - window.innerWidth;
          gsap.to(el, {
            x: () => -distance(),
            ease: "none",
            scrollTrigger: {
              trigger: section.current,
              start: "top top",
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              onUpdate: (self) =>
                gsap.set(bar.current, { scaleX: self.progress }),
            },
          });
          // Kartice se blago ljuljaju dok prolaze
          gsap.utils.toArray<HTMLElement>("[data-step]").forEach((card, i) => {
            gsap.fromTo(
              card,
              { rotate: i % 2 ? 3 : -3 },
              {
                rotate: i % 2 ? -2 : 2,
                ease: "none",
                scrollTrigger: {
                  trigger: section.current,
                  start: "top top",
                  end: () => `+=${distance()}`,
                  scrub: true,
                },
              },
            );
          });
        },
      );
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="kako-izgleda"
      aria-labelledby="kako-izgleda-naslov"
      className={`relative mx-2 mt-block scroll-mt-24 overflow-hidden rounded-[40px] bg-pink py-16 text-ink sm:mx-3 lg:flex lg:h-svh lg:items-center lg:rounded-[64px] lg:py-0 ${flushTop ? "lg:motion-safe:mt-0" : ""}`}
    >
      <div
        ref={track}
        className="flex flex-col gap-4 px-4 sm:px-6 lg:w-max lg:flex-row lg:items-center lg:gap-6 lg:pr-[10vw] lg:pl-[max(24px,calc((100vw-1240px)/2+24px))]"
      >
        {/* Uvod */}
        <div className="lg:w-[440px] lg:shrink-0 lg:pr-6">
          <p className="text-base font-bold">Kako izgleda koncert</p>
          <h2
            id="kako-izgleda-naslov"
            className="mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em] text-paper"
          >
            Bebe ne sede mirno. I ne treba.
          </h2>
          <p className="mt-5 max-w-[400px] text-[1.125rem] leading-[1.6]">
            Svaki koncert je zajednička igra beba, roditelja i muzičara - evo
            šta vas čeka.
          </p>
          <div className="relative mt-8 aspect-[3/2] max-w-[400px] overflow-hidden rounded-[28px]">
            <Image
              src="/images/saradnje.jpg"
              alt="Roditelji sa bebama sede na šarenoj podlozi i tapšu tokom koncerta"
              fill
              sizes="(min-width: 1024px) 400px, 90vw"
              className="object-cover"
            />
          </div>
        </div>

        {v1Steps.map((step, i) => (
          <article
            key={step.title}
            data-step
            className={`flex flex-col justify-between rounded-[32px] p-7 sm:p-8 lg:h-[min(480px,70svh)] lg:w-[360px] lg:shrink-0 ${tones[step.tone]}`}
          >
            <div className="flex items-start justify-between">
              <p className="leading-none font-bold">
                <span className="block text-[clamp(4rem,7vw,6rem)] tracking-[-0.04em]">
                  {step.big}
                </span>
                <span className="mt-2 block text-lead">{step.unit}</span>
              </p>
              <span className="text-base font-bold opacity-40">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-10">
              <h3 className="text-[1.5rem] leading-tight font-bold">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-[1.6]">{step.text}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Napredak (samo desktop) */}
      <div
        aria-hidden
        className="absolute inset-x-[max(24px,calc((100vw-1240px)/2+24px))] bottom-10 hidden h-1 rounded-full bg-paper/30 lg:block"
      >
        <div
          ref={bar}
          className="h-full origin-left scale-x-0 rounded-full bg-paper"
        />
      </div>
    </section>
  );
}
