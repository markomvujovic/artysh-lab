"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Word = { word: string; image: string; position: string; tilt: number };

/**
 * Naslov čija se poslednja reč smenjuje (inspiracija: 21st.dev „Animated Sticker Headline“):
 * okrugla fotografija-nalepnica iskoči, reč se odmota nagore, nova reč dođe odozdo i nalepnica se vrati.
 * Klik/Enter na reč odmah prebacuje na sledeću. Čitači ekrana dobijaju ceo naslov kao tekst.
 */
export function RollingHeadline({
  lead,
  words,
  interval = 2600,
  sticker: showSticker = true,
}: {
  lead: string[];
  words: Word[];
  interval?: number;
  /** Okrugla fotografija ispred reči (dekor) */
  sticker?: boolean;
}) {
  const root = useRef<HTMLHeadingElement>(null);
  const word = useRef<HTMLButtonElement>(null);
  const sticker = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const busy = useRef(false);
  const first = useRef(true);
  const current = words[index];

  // Ulazak nove reči (i prvi prikaz celog naslova)
  useGSAP(
    () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const done = () => (busy.current = false);
      if (reduce) {
        gsap.set([word.current, sticker.current], { clearProps: "all" });
        gsap.set(sticker.current, { rotate: current.tilt });
        done();
        return;
      }
      const tl = gsap.timeline({ onComplete: done });
      if (first.current) {
        first.current = false;
        tl.from(root.current!.querySelectorAll("[data-line]"), {
          yPercent: 40,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        });
      } else {
        tl.fromTo(
          word.current,
          { yPercent: 105, autoAlpha: 0.2 },
          { yPercent: 0, autoAlpha: 1, duration: 0.45, ease: "power3.out" },
        );
      }
      tl.fromTo(
        sticker.current,
        { scale: 0, rotate: current.tilt - 28 },
        {
          scale: 1,
          rotate: current.tilt,
          duration: 0.5,
          ease: "back.out(2.4)",
        },
        "-=0.2",
      );
    },
    { dependencies: [index], scope: root },
  );

  const count = words.length;
  const advance = useCallback(() => {
    if (busy.current) return;
    busy.current = true;
    const next = () => setIndex((i) => (i + 1) % count);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return next();
    gsap
      .timeline({ onComplete: next })
      .to(sticker.current, { scale: 0, duration: 0.16, ease: "power2.in" })
      .to(
        word.current,
        { yPercent: -105, autoAlpha: 0, duration: 0.32, ease: "power3.in" },
        "<0.04",
      );
  }, [count]);

  // Automatska smena samo dok je naslov vidljiv i tab aktivan
  useEffect(() => {
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) io.observe(root.current);
    const id = window.setInterval(() => {
      if (visible && !document.hidden) advance();
    }, interval);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [advance, interval]);

  return (
    <h1
      ref={root}
      className="text-[clamp(2.75rem,6.4vw,5.75rem)] leading-[1.04] font-bold tracking-[-0.03em]"
    >
      <span className="sr-only">
        {lead.join(" ")} {words.map((w) => w.word).join(", ")}
      </span>
      <span aria-hidden>
        {lead.map((line) => (
          <span key={line} data-line className="block">
            {line}
          </span>
        ))}
        <span data-line className="flex items-center gap-[0.18em]">
          <span
            ref={sticker}
            hidden={!showSticker}
            className="relative inline-block size-[0.92em] shrink-0 overflow-hidden rounded-full bg-yellow ring-[0.06em] ring-paper shadow-[0_0.08em_0.2em_rgb(0_0_0/0.18)]"
            style={{ rotate: `${current.tilt}deg` }}
          >
            <Image
              key={current.image}
              src={current.image}
              alt=""
              fill
              sizes="96px"
              className="object-cover"
              style={{ objectPosition: current.position }}
            />
          </span>
          <span className="inline-block overflow-hidden pt-[0.04em] pb-[0.16em]">
            <button
              ref={word}
              type="button"
              tabIndex={-1}
              onClick={advance}
              className="inline-block cursor-pointer text-pink"
            >
              {current.word}
            </button>
          </span>
        </span>
      </span>
    </h1>
  );
}
