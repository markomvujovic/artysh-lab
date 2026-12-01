"use client";

import Image from "next/image";

import { ArrowIcon } from "@/components/v1/ui";
import { gridSections, gridTour } from "@/content/mreza";

import { useGrid } from "./GridSite";

/**
 * Plutajuća navigacija na dnu: logo (nazad na hero), prethodna / sledeća sekcija u krugu,
 * mini-mapa 3×3 (klik na polje vodi pravo u tu sekciju), prikaz cele mape i dugme za rezervaciju.
 */
export function GridNav() {
  const { active, mode, go, overview } = useGrid();
  const current = gridSections.find((s) => s.id === active)!;
  const index = gridTour.findIndex((s) => s.id === active);
  // Sa hero-a „sledeća“ je prva sekcija, „prethodna“ poslednja
  const prev = gridTour[(index - 1 + gridTour.length) % gridTour.length];
  const next = gridTour[(index + 1) % gridTour.length];
  // Na hero-u strelice preuzimaju navigaciju
  const hidden = mode === "intro" || (active === "hero" && mode !== "overview");

  return (
    <nav
      aria-label="Navigacija kroz sekcije"
      inert={hidden}
      className={`fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 transition-[opacity,translate] duration-500 ease-smooth ${
        hidden ? "translate-y-6 opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-1.5 rounded-full bg-paper p-1.5 shadow-[0_18px_50px_-18px_rgb(0_0_0/0.45)]">
        <button
          type="button"
          onClick={() => go("hero")}
          aria-label="Početna"
          aria-current={active === "hero" ? "true" : undefined}
          className="grid size-12 place-items-center rounded-full bg-cream transition-colors hover:bg-yellow"
        >
          <Image src="/icons/logo.svg" alt="" width={24} height={27} />
        </button>

        <button
          type="button"
          onClick={() => go(prev.id)}
          aria-label={`Prethodna sekcija: ${prev.label}`}
          title={prev.label}
          className="grid size-12 place-items-center rounded-full transition-colors hover:bg-pink-soft"
        >
          <ArrowIcon className="size-5 rotate-180" />
        </button>

        {/* Mini-mapa */}
        <div className="flex items-center gap-3 px-2">
          <ul className="grid grid-cols-3 gap-[3px]" aria-label="Mapa sekcija">
            {[0, 1, 2].flatMap((row) =>
              [0, 1, 2].map((col) => {
                const s = gridSections.find(
                  (x) => x.row === row && x.col === col,
                )!;
                const on = s.id === active;
                return (
                  <li key={s.id} className="flex">
                    <button
                      type="button"
                      onClick={() => go(s.id)}
                      aria-label={s.label}
                      aria-current={on ? "true" : undefined}
                      title={s.label}
                      className={`size-[13px] rounded-[4px] transition-colors ${
                        on ? "bg-pink" : "bg-ink/12 hover:bg-ink/30"
                      }`}
                    />
                  </li>
                );
              }),
            )}
          </ul>
          <span
            aria-live="polite"
            className="hidden w-[150px] truncate text-base font-bold sm:block"
          >
            {current.label}
          </span>
        </div>

        <button
          type="button"
          onClick={() => go(next.id)}
          aria-label={`Sledeća sekcija: ${next.label}`}
          title={next.label}
          className="grid size-12 place-items-center rounded-full transition-colors hover:bg-pink-soft"
        >
          <ArrowIcon className="size-5" />
        </button>

        <button
          type="button"
          onClick={() => (mode === "overview" ? go(active) : overview())}
          aria-pressed={mode === "overview"}
          className="hidden h-12 rounded-full px-4 text-base font-bold transition-colors hover:bg-pink-soft md:block"
        >
          {mode === "overview" ? "Zatvorite mapu" : "Mapa"}
        </button>

        <button
          type="button"
          onClick={() => go("rezervacija", { focusId: "v1-first-name" })}
          className="hidden h-12 items-center gap-2 rounded-full bg-pink px-5 text-base font-bold text-paper transition-colors hover:bg-pink/85 sm:inline-flex"
        >
          Rezervišite
        </button>
      </div>
    </nav>
  );
}
