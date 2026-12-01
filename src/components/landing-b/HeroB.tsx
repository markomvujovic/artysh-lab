import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NoteDoodle } from "@/components/ui/doodles";
import { heroB } from "@/content/landing-b";
import { programs } from "@/content/landing";

import { RotatingBadge, StaffLines } from "./decor";

/**
 * Hero opcije B: žuta „plakat“ površina, ogroman naslov sa fotografijom utisnutom u tekst,
 * devojčica stoji na roze „bini“ i izlazi iz donje ivice. Odvojen od navigacije kao zasebna kartica.
 */
export function HeroB() {
  const baby = programs[0];

  return (
    <section className="relative mx-2 mt-6 overflow-hidden rounded-[32px] bg-yellow sm:mx-3 lg:mt-8 lg:rounded-[56px]">
      <StaffLines className="pointer-events-none absolute top-[48%] right-0 hidden h-20 w-1/2 text-ink/10 lg:block" />

      <Container className="relative grid items-end gap-8 pt-10 lg:grid-cols-[1.25fr_0.75fr] lg:pt-14">
        <div className="pb-14 lg:pb-24">
          <p className="inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-base font-bold">
            <NoteDoodle className="h-4 text-pink" />
            {heroB.eyebrow}
          </p>

          <h1 className="mt-8 text-mega font-bold">
            Moji{" "}
            <span className="relative inline-block h-[0.78em] w-[1.55em] translate-y-[0.08em] overflow-hidden rounded-full align-baseline ring-4 ring-paper">
              <Image
                src={baby.image}
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 180px, 30vw"
                className="object-cover object-[50%_35%]"
              />
            </span>{" "}
            prvi
            <br />
            <span className="text-pink">koncerti</span>
          </h1>

          <p className="mt-8 max-w-[460px] text-lead leading-[1.45] font-normal">{heroB.text}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="#koncerti" variant="ink">
              Pogledaj termine
            </ButtonLink>
            <ButtonLink href="#programi" variant="outlineInk">
              Programi
            </ButtonLink>
          </div>
        </div>

        {/* Devojčica na „bini“: roze krug iza, slika se oslanja na donju ivicu sekcije */}
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[420px] self-end lg:max-w-none">
          <div className="absolute inset-x-[2%] bottom-[-18%] aspect-square rounded-full bg-pink" />
          <div className="absolute inset-x-[16%] bottom-[-10%] aspect-square rounded-full border-2 border-dashed border-paper/60" />
          <Image
            src="/images/hero-child-trim.webp"
            alt="Devojčica svira marakas"
            fill
            priority
            sizes="(min-width: 1024px) 420px, 80vw"
            className="object-contain object-bottom"
          />
          <RotatingBadge text={heroB.badge} className="absolute top-[18%] left-[-4%] size-28 lg:size-32" />
        </div>
      </Container>
    </section>
  );
}
