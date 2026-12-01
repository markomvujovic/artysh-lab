"use client";

import Link from "next/link";
import { useState } from "react";

import { Container } from "@/components/ui/Container";
import { CroppedImage } from "@/components/ui/CroppedImage";
import { DoubleNoteDoodle } from "@/components/ui/doodles";
import type { ProgramB } from "@/content/landing-b";

const tones = {
  pink: { panel: "bg-pink text-paper", chip: "bg-paper/20" },
  yellow: { panel: "bg-yellow text-ink", chip: "bg-ink/10" },
  cream: { panel: "bg-pink-soft text-ink", chip: "bg-ink/10" },
};

/**
 * Programi kao paneli koji se šire: aktivan panel pokazuje fotografiju i detalje,
 * ostali su uske obojene trake sa uzrastom. Na mobilnom su svi otvoreni, jedan ispod drugog.
 */
export function ProgramsB({ programs }: { programs: ProgramB[] }) {
  const [active, setActive] = useState(0);

  return (
    <section id="programi" className="scroll-mt-8 pt-section">
      <Container>
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <h2 className="text-h2 leading-[1.1] font-bold">Tri programa, jedan cilj</h2>
          <p className="max-w-[420px] text-lead leading-[1.45] md:justify-self-end">
            Svaki uzrast sluša drugačije - zato su koncerti prilagođeni tome šta dete u tom periodu najviše voli.
          </p>
        </div>

        <div className="mt-heading flex flex-col gap-4 lg:h-[540px] lg:flex-row">
          {programs.map((program, i) => (
            <ProgramPanel
              key={program.id}
              program={program}
              expanded={active === i}
              onActivate={() => setActive(i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

function ProgramPanel({
  program,
  expanded,
  onActivate,
}: {
  program: ProgramB;
  expanded: boolean;
  onActivate: () => void;
}) {
  const tone = tones[program.tone];
  const hasPhoto = Boolean(program.image);

  return (
    <article
      onMouseEnter={onActivate}
      onFocusCapture={onActivate}
      onClick={onActivate}
      className={`group relative min-h-[460px] overflow-hidden rounded-[32px] transition-[flex-grow] duration-500 ease-smooth motion-reduce:transition-none lg:min-h-0 lg:cursor-pointer ${
        tone.panel
      } ${expanded ? "lg:flex-[3.4]" : "lg:flex-1"}`}
    >
      {/* Fotografija (samo u otvorenom stanju na desktopu) */}
      {hasPhoto && (
        <div
          className={`absolute inset-0 overflow-hidden transition-opacity duration-500 motion-reduce:transition-none ${
            expanded ? "" : "lg:opacity-0"
          }`}
        >
          <CroppedImage src={program.image!} alt="" crop={program.imageCrop} sizes="(min-width: 1024px) 700px, 100vw" />
          <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/25 to-transparent" />
        </div>
      )}
      {!hasPhoto && (
        <DoubleNoteDoodle
          className={`absolute top-10 right-10 h-28 text-pink transition-opacity duration-500 ${expanded ? "" : "lg:opacity-0"}`}
        />
      )}

      {/* Zatvoreno stanje (desktop): uzrast i naziv uspravno */}
      <div
        aria-hidden
        className={`absolute inset-0 hidden flex-col justify-between p-7 transition-opacity duration-300 lg:flex ${
          expanded ? "opacity-0" : "opacity-100"
        }`}
      >
        <span className="text-[44px] leading-none font-bold">{program.age}</span>
        <span className="rotate-180 text-lead font-bold whitespace-nowrap [writing-mode:vertical-rl]">
          {program.name}
        </span>
      </div>

      {/* Otvoreno stanje */}
      <div
        className={`relative flex h-full flex-col justify-end p-7 transition-opacity duration-500 md:p-9 ${
          expanded ? "" : "lg:pointer-events-none lg:opacity-0"
        } ${hasPhoto ? "text-paper" : ""}`}
      >
        <p className="flex items-baseline gap-3 font-bold">
          <span className="text-[clamp(4rem,7vw,6.5rem)] leading-none tracking-[-0.03em]">{program.age}</span>
          <span className="text-lead">{program.ageUnit}</span>
        </p>
        <h3 className="mt-4 text-[clamp(1.75rem,2.6vw,2.25rem)] leading-tight font-bold">{program.name}</h3>
        <p className="mt-3 max-w-[480px] text-base leading-relaxed">{program.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {program.facts.map((fact) => (
            <li key={fact} className={`rounded-full px-3 py-1.5 text-base font-bold ${hasPhoto ? "bg-paper/20" : tone.chip}`}>
              {fact}
            </li>
          ))}
        </ul>
        <Link
          href="#koncerti"
          className="mt-6 inline-flex w-fit items-center gap-2 text-base font-bold underline decoration-2 underline-offset-4"
        >
          Pogledaj termine →
        </Link>
      </div>
    </article>
  );
}
