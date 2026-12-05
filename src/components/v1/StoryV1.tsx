"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import { useRef } from "react";

import { v1Story } from "@/content/v1";
import { cssUrl } from "@/lib/asset";
import type { StoryVariantId } from "@/content/story-variants";

/*
 * „Naša priča“ - hronologija ključnih momenata. Na desktopu se sekcija zakači (pin), naslov i uvod
 * stoje, a pomera se samo vremenska linija dok se ne prođe do kraja. Godine do kojih se stiglo
 * postaju pune, a linija se boji roze. Na mobilnom i uz reduced-motion sve je obična lista.
 */

const MOTION =
  "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

const shell =
  "relative mx-2 mt-block scroll-mt-24 overflow-hidden rounded-[40px] bg-pink-mid py-16 text-ink sm:mx-3 lg:rounded-[64px]";

function Intro({
  className = "",
  labelled = true,
}: {
  className?: string;
  /** Samo jedan naslov u sekciji nosi id (horizontalna ima i mobilnu kopiju) */
  labelled?: boolean;
}) {
  return (
    <div className={className}>
      <h2
        id={labelled ? "nasa-prica-naslov" : undefined}
        data-reveal
        className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]"
      >
        {v1Story.title}
      </h2>
      <p
        data-reveal
        className="mt-5 max-w-[440px] text-[1.125rem] leading-[1.6] text-ink/80 lg:mt-6"
      >
        {v1Story.intro}
      </p>
    </div>
  );
}

/** Tačka na liniji: na mobilnom uvek puna, na desktopu se popuni kada se stigne do te godine. */
const dot =
  "block size-4 rounded-full border-2 border-pink bg-pink transition-[background-color,scale] duration-300 lg:motion-safe:scale-75 lg:motion-safe:bg-pink-mid lg:motion-safe:group-data-active:scale-100 lg:motion-safe:group-data-active:bg-pink";
/** Stavke do kojih se još nije stiglo su prigušene (samo desktop). */
const fade =
  "transition-opacity duration-500 lg:motion-safe:opacity-35 lg:motion-safe:group-data-active:opacity-100";

/* ---------------- Vertikalna ---------------- */

function StoryVertical() {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const vp = viewport.current!;
        const ls = list.current!;
        const items = gsap.utils.toArray<HTMLElement>("[data-item]", ls);
        const distance = () => ls.offsetHeight - vp.clientHeight;

        // Sredina prozora je „sada“: sve iznad nje je prošlost
        const update = () => {
          const v = vp.getBoundingClientRect();
          const center = v.top + v.height / 2;
          const r = rail.current!.getBoundingClientRect();
          gsap.set(fill.current, {
            scaleY: gsap.utils.clamp(0, 1, (center - r.top) / r.height),
          });
          items.forEach((it) =>
            it.toggleAttribute(
              "data-active",
              it.getBoundingClientRect().top < center,
            ),
          );
        };

        gsap.to(ls, {
          y: () => -distance(),
          ease: "none",
          onUpdate: update,
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefresh: update,
          },
        });
        update();

        return () => items.forEach((it) => it.removeAttribute("data-active"));
      });
    },
    { scope: section },
  );

  return (
    <section
      ref={section}
      id="nasa-prica"
      aria-labelledby="nasa-prica-naslov"
      className={`${shell} lg:motion-safe:h-svh lg:motion-safe:py-0`}
    >
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 sm:px-6 lg:h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Intro className="lg:self-center" />

        <div
          ref={viewport}
          className="lg:motion-safe:h-full lg:motion-safe:overflow-hidden lg:motion-safe:[mask-image:linear-gradient(transparent,#000_14%,#000_86%,transparent)]"
        >
          <div ref={list} className="lg:motion-safe:py-[42svh]">
            <div ref={rail} className="relative">
              {/* Linija i njeno popunjavanje */}
              <div
                aria-hidden
                className="absolute top-2 bottom-2 left-[7px] w-0.5 rounded-full bg-pink lg:motion-safe:bg-ink/15"
              >
                <div
                  ref={fill}
                  className="hidden h-full origin-top scale-y-0 rounded-full bg-pink lg:motion-safe:block"
                />
              </div>

              <ol>
                {v1Story.items.map((item) => (
                  <li
                    key={item.year}
                    data-item
                    className="group relative pb-14 pl-10 last:pb-0 sm:pl-12"
                  >
                    <span aria-hidden className="absolute top-[14px] left-0">
                      <span className={dot} />
                    </span>
                    <div className={fade}>
                      <p className="text-[clamp(2rem,3vw,2.75rem)] leading-none font-bold tracking-[-0.02em]">
                        {item.year}
                      </p>
                      <div className="mt-5 grid gap-5 sm:grid-cols-[minmax(0,1fr)_200px] sm:gap-8">
                        <div>
                          <h3 className="text-[1.375rem] leading-tight font-bold">
                            {item.title}
                          </h3>
                          <p className="mt-3 max-w-[420px] text-base leading-[1.6] text-ink/80">
                            {item.text}
                          </p>
                        </div>
                        <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] sm:order-none">
                          <Image
                            src={item.image}
                            alt={item.alt}
                            fill
                            sizes="(min-width: 640px) 200px, 90vw"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Horizontalna ---------------- */

/** Talasasta linija (ista ruka kao razdelnik u listi termina), kao maska da može da se boji. */
const waveMask = {
  maskImage: cssUrl("/shapes/squiggle-solid.svg"),
  WebkitMaskImage: cssUrl("/shapes/squiggle-solid.svg"),
  maskSize: "940px 10px",
  WebkitMaskSize: "940px 10px",
  maskRepeat: "repeat-x",
  WebkitMaskRepeat: "repeat-x",
} as const;

/**
 * Naslov i uvod stoje levo. Desno je traka sa godinama: velika fotografija, a ispod nje godina,
 * tačka na talasastoj liniji, naslov i tekst - sve se pomera zajedno. Na skrol traka klizi ulevo,
 * fotografije se utapaju iza dela sa naslovom, a sledeća godina viri sa desne ivice.
 * Na početku sekcije prikazana je prva godina, a linija se puni od tačke do tačke.
 */
function StoryHorizontal() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const n = v1Story.items.length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const el = track.current!;
        const slides = gsap.utils.toArray<HTMLElement>("[data-slide]", el);
        const step = () => slides[1].offsetLeft - slides[0].offsetLeft;

        // Linija se nastavlja i posle poslednje tačke, do ivice ekrana (nema sledeće godine)
        const span = () => step() * (n - 1);
        const lineWidth = () => span() + window.innerWidth;
        const sizeLine = () => gsap.set(line.current, { width: lineWidth() });

        const render = (p: number) => {
          const at = p * (n - 1);
          gsap.set(el, { x: -at * step(), force3D: true });
          gsap.set(fill.current, {
            clipPath: `inset(0 ${(1 - (p * span()) / lineWidth()) * 100}% 0 0)`,
          });
          slides.forEach((s, i) => {
            s.toggleAttribute("data-active", i === Math.round(at));
            s.toggleAttribute("data-passed", i <= at + 0.5);
          });
        };

        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => render(state.p),
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${step() * (n - 1)}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onRefresh: () => {
              sizeLine();
              render(state.p);
            },
          },
        });
        sizeLine();
        render(0);

        return () => {
          gsap.set(el, { clearProps: "transform" });
          slides.forEach((s) => {
            s.removeAttribute("data-active");
            s.removeAttribute("data-passed");
          });
        };
      });
    },
    { scope: section },
  );

  const dim =
    "opacity-40 transition-opacity duration-500 group-data-active:opacity-100";

  return (
    <section
      ref={section}
      id="nasa-prica"
      aria-labelledby="nasa-prica-naslov"
      className={`${shell} lg:motion-safe:h-svh lg:motion-safe:pt-28 lg:motion-safe:pb-12`}
    >
      {/* Desktop: zakačen prikaz */}
      <div className="mx-auto hidden h-full max-w-[1240px] px-6 lg:motion-safe:flex">
        {/* Levi deo prekriva traku koja odlazi; desna ivica mu se postepeno utapa (bez grubog reza) */}
        <div className="relative z-10 w-5/12 shrink-0 bg-[linear-gradient(to_right,var(--color-pink-mid)_calc(100%-88px),transparent)] pr-24 before:absolute before:inset-y-0 before:right-full before:w-[50vw] before:bg-pink-mid">
          <Intro />
        </div>

        <div className="relative min-w-0 flex-1">
          <div
            ref={track}
            className="relative flex h-full gap-6 will-change-transform"
          >
            {/* Talasasta linija od prve tačke do ivice ekrana (širinu postavlja skripta) */}
            <div
              ref={line}
              aria-hidden
              className="absolute bottom-[143px] left-2 h-2.5"
            >
              <div className="absolute inset-0 bg-ink/20" style={waveMask} />
              <div
                ref={fill}
                className="absolute inset-0 bg-pink"
                style={{ ...waveMask, clipPath: "inset(0 100% 0 0)" }}
              />
            </div>

            {v1Story.items.map((item, i) => (
              <article
                key={item.year}
                data-slide
                className="group flex h-full w-[88%] shrink-0 flex-col"
              >
                <div className="relative min-h-0 flex-1 overflow-hidden rounded-[32px] opacity-60 transition-opacity duration-500 group-data-active:opacity-100">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="55vw"
                    priority={i === 0}
                    className="object-cover"
                  />
                </div>
                <p
                  className={`mt-6 flex h-11 items-end text-[1.75rem] leading-none font-bold tracking-[-0.02em] ${dim}`}
                >
                  {item.year}
                </p>
                <span aria-hidden className="relative z-10 mt-2 block size-4">
                  <span className="block size-4 scale-75 rounded-full border-2 border-pink bg-pink-mid transition-[background-color,scale] duration-300 group-data-passed:scale-100 group-data-passed:bg-pink" />
                </span>
                <div className={`mt-4 h-[124px] max-w-[440px] ${dim}`}>
                  <h3 className="text-[1.125rem] leading-snug font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.5] text-ink/75">
                    {item.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobilni i reduced-motion: obična lista */}
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:motion-safe:hidden">
        <Intro labelled={false} />
        <ol className="mt-10 grid gap-10 sm:grid-cols-2">
          {v1Story.items.map((item) => (
            <li key={item.year}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-5 text-[2rem] leading-none font-bold tracking-[-0.02em]">
                {item.year}
              </p>
              <h3 className="mt-3 text-[1.25rem] leading-tight font-bold">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-[1.6] text-ink/80">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** „Naša priča“: izabrana je horizontalna varijanta; vertikalna je sačuvana (variant="v"). */
export function StoryV1({ variant = "h" }: { variant?: StoryVariantId }) {
  return variant === "v" ? <StoryVertical /> : <StoryHorizontal />;
}
