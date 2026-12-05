import type { ReactElement, SVGProps } from "react";

import { v1Music } from "@/content/v1";

/* Zajednički delovi svih varijanti sekcije „Zašto muzika“ (sadržaj je isti, menja se samo raspored). */

export type IconName = (typeof v1Music.points)[number]["icon"];

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Ikonice oblasti razvoja (linijske, 32px mreža). */
export const icons: Record<
  IconName,
  (p: SVGProps<SVGSVGElement>) => ReactElement
> = {
  ear: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <path
        {...stroke}
        d="M9 13a7 7 0 1 1 14 0c0 4-3 5-4 8s-2 6-5.5 6A3.5 3.5 0 0 1 10 23.5"
      />
      <path {...stroke} d="M13 13a3 3 0 1 1 6 0c0 1.6-1.2 2.4-2 3" />
      <path
        {...stroke}
        d="M26 9c1.3 1.6 2 3.6 2 5.6M4 9C2.7 10.6 2 12.6 2 14.6"
      />
    </svg>
  ),
  move: (p) => (
    <svg viewBox="0 0 32 32" aria-hidden {...p}>
      <circle {...stroke} cx="16" cy="6" r="3" />
      <path
        {...stroke}
        d="M7 13c3 1 6 1.5 9 1.5s6-.5 9-1.5M16 14.5V20l-4.5 8M16 20l4.5 8"
      />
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
      <path
        {...stroke}
        d="M16 27S4 19.8 4 11.6A6.1 6.1 0 0 1 16 9a6.1 6.1 0 0 1 12 2.6C28 19.8 16 27 16 27Z"
      />
    </svg>
  ),
};

export const tones = {
  yellow: { card: "bg-yellow", badge: "bg-paper" },
  pink: { card: "bg-pink-soft", badge: "bg-pink text-paper" },
};

/** Fotografije sa koncerata uz svaku oblast (za varijante koje imaju sliku). */
export const photos: Record<
  IconName,
  { src: string; alt: string; position: string }
> = {
  ear: {
    src: "/images/hero/zvecka.jpg",
    alt: "Beba sluša zvuk zvečke tokom koncerta",
    position: "60% 50%",
  },
  move: {
    src: "/images/hero/stapici.jpg",
    alt: "Roditelji i bebe igraju se štapićima u ritmu",
    position: "60% 45%",
  },
  spark: {
    src: "/images/hero/marama.jpg",
    alt: "Beba posmatra šarenu maramu iznad sebe",
    position: "50% 40%",
  },
  heart: {
    src: "/images/hero/tata-beba.jpg",
    alt: "Tata drži bebu tokom koncerta",
    position: "35% 40%",
  },
};

/** Naslov i uvod sekcije. `center` za varijante sa naslovom iznad kartica. */
export function MusicIntro({
  center = false,
  className = "",
}: {
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <h2
        id="music-title"
        data-reveal
        className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]"
      >
        {v1Music.title}
        <span className="block text-pink">{v1Music.titleAccent}</span>
      </h2>
      <p
        data-reveal
        className={`mt-5 max-w-[480px] text-[1.125rem] leading-[1.6] text-ink/80 lg:mt-6 ${center ? "mx-auto" : ""}`}
      >
        {v1Music.intro}
      </p>
    </div>
  );
}
