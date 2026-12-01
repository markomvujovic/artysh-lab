import Image from "next/image";

import { v1Voices } from "@/content/v1";

import { PlaceholderTag } from "./ui";

const photos = [
  {
    src: "/images/program-kid.jpg",
    alt: "Devojčica pleše držeći odraslog za ruku",
    position: "50% 30%",
  },
  {
    src: "/images/saradnje.jpg",
    alt: "Roditelji i bebe na šarenoj podlozi tokom koncerta",
    position: "60% 60%",
  },
];

/** Utisci roditelja izmešani sa fotografijama (slike se pomeraju unutar okvira - parallax). */
export function VoicesV1() {
  const [a, b, c] = v1Voices;

  return (
    <section className="pt-section">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div
          data-reveal
          className="flex flex-wrap items-end justify-between gap-4"
        >
          <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            Šta kažu roditelji
          </h2>
          <PlaceholderTag className="mb-2" />
        </div>

        <div className="mt-heading grid gap-4 md:grid-cols-3">
          <Quote {...a} className="bg-yellow md:mt-16" />
          <Photo {...photos[0]} className="aspect-[4/5] md:row-span-2" />
          <Quote {...b} className="bg-pink-soft" />
          <Photo {...photos[1]} className="aspect-[4/3] md:-mt-0" />
          <Quote {...c} className="bg-cream md:-mt-24" />
        </div>
      </div>
    </section>
  );
}

function Quote({
  quote,
  name,
  meta,
  className = "",
}: (typeof v1Voices)[number] & { className?: string }) {
  return (
    <figure
      data-reveal
      className={`flex flex-col justify-between gap-8 self-start rounded-[32px] p-7 ${className}`}
    >
      <span
        aria-hidden
        className="block text-[4rem] leading-[0.5] font-bold text-pink"
      >
        &ldquo;
      </span>
      <blockquote className="text-[1.25rem] leading-[1.5] font-bold">
        {quote}
      </blockquote>
      <figcaption className="text-base">
        <span className="font-bold">{name}</span> · {meta}
      </figcaption>
    </figure>
  );
}

function Photo({
  src,
  alt,
  position,
  className = "",
}: (typeof photos)[number] & { className?: string }) {
  return (
    <div
      data-reveal
      className={`relative overflow-hidden rounded-[32px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 768px) 400px, 90vw"
        className="scale-[1.18] object-cover"
        style={{ objectPosition: position }}
        data-parallax="7"
      />
    </div>
  );
}
