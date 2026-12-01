import type { SVGProps } from "react";

import { SparkleDoodle } from "@/components/ui/doodles";
import { v1Music } from "@/content/v1";

type IconName = (typeof v1Music.points)[number]["icon"];

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Ikonice oblasti razvoja (linijske, 32px mreža). */
const icons: Record<IconName, (p: SVGProps<SVGSVGElement>) => React.ReactElement> = {
  ear: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <path {...stroke} d="M9 13a7 7 0 1 1 14 0c0 4-3 5-4 8s-2 6-5.5 6A3.5 3.5 0 0 1 10 23.5" />
      <path {...stroke} d="M13 13a3 3 0 1 1 6 0c0 1.6-1.2 2.4-2 3" />
      <path {...stroke} d="M26 9c1.3 1.6 2 3.6 2 5.6M4 9C2.7 10.6 2 12.6 2 14.6" />
    </svg>
  ),
  move: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <circle {...stroke} cx="16" cy="6" r="3" />
      <path {...stroke} d="M7 13c3 1 6 1.5 9 1.5s6-.5 9-1.5M16 14.5V20l-4.5 8M16 20l4.5 8" />
    </svg>
  ),
  spark: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <circle {...stroke} cx="16" cy="16" r="12" />
      <path {...stroke} d="M11 19.5c1.3 1.6 3 2.5 5 2.5s3.7-.9 5-2.5" />
      <path {...stroke} d="M12 12.5v1M20 12.5v1" />
    </svg>
  ),
  heart: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <path {...stroke} d="M16 27S4 19.8 4 11.6A6.1 6.1 0 0 1 16 9a6.1 6.1 0 0 1 12 2.6C28 19.8 16 27 16 27Z" />
    </svg>
  ),
};

const tones = {
  yellow: { card: "bg-yellow-light", badge: "bg-yellow" },
  pink: { card: "bg-pink-soft", badge: "bg-pink text-paper" },
};

/**
 * Zašto muzika od prvog dana: naslov i uvod levo (na desktopu zakačeni dok se skroluje),
 * četiri oblasti razvoja u karticama desno. NACRT teksta - vidi `v1Music`.
 */
export function MusicV1() {
  return (
    <section id="zasto-muzika" aria-labelledby="music-title" className="scroll-mt-24 pt-section">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2
            id="music-title"
            data-reveal
            className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]"
          >
            {v1Music.title}
            <span className="block text-pink">{v1Music.titleAccent}</span>
          </h2>
          <p data-reveal className="mt-5 max-w-[460px] text-[1.125rem] leading-[1.6] text-ink/80 lg:mt-6">
            {v1Music.intro}
          </p>
        </div>

        <div>
          <ul data-reveal-group className="grid gap-4 sm:grid-cols-2">
            {v1Music.points.map((p, i) => {
              const Icon = icons[p.icon];
              const tone = tones[p.tone];
              return (
                <li
                  key={p.title}
                  className={`relative flex flex-col rounded-[32px] p-6 sm:p-7 ${tone.card} ${i % 2 ? "sm:translate-y-10" : ""}`}
                >
                  <span className={`grid size-14 place-content-center rounded-[18px] ${tone.badge}`}>
                    <Icon className="size-8" />
                  </span>
                  <h3 className="mt-6 text-[1.375rem] leading-tight font-bold">{p.title}</h3>
                  <p className="mt-2 text-base leading-[1.6] text-ink/80">{p.text}</p>
                </li>
              );
            })}
          </ul>

          <p
            data-reveal
            className="mt-6 flex items-start gap-3 rounded-[24px] border-2 border-dashed border-ink/10 p-5 text-base leading-[1.6] sm:mt-16"
          >
            <SparkleDoodle className="mt-1 size-5 shrink-0 text-yellow" />
            {v1Music.note}
          </p>
        </div>
      </div>
    </section>
  );
}
