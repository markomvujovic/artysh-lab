import { v1Team } from "@/content/v1";

import { ArrowIcon, PlaceholderTag } from "./ui";

/** Stara sekcija tima (sačuvana, zamenjena TeamV1 sa karticama). Poverenje: osnivačice, brojke (odbrojavaju se pri skrolu) i „zašto muzika“ beleška. */
export function TeamFoundersV1() {
  return (
    <section id="o-nama" className="scroll-mt-24 pt-block">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div data-reveal>
            <p className="text-base font-bold text-ink/60">
              Ko stoji iza koncerata
            </p>
            <h2 className="mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
              {v1Team.title}
            </h2>
            <p className="mt-5 max-w-[460px] text-[1.125rem] leading-[1.6]">
              {v1Team.text}
            </p>
            <a
              href="/o-nama"
              className="mt-8 inline-flex items-center gap-2 text-[1.125rem] font-bold underline decoration-pink decoration-2 underline-offset-[6px] hover:text-pink"
            >
              Upoznajte tim <ArrowIcon className="size-5" />
            </a>
          </div>

          <ul data-reveal-group className="grid gap-4 sm:grid-cols-2">
            {v1Team.founders.map((f, i) => (
              <li
                key={f.role}
                className={`rounded-[32px] p-6 ${i === 0 ? "bg-yellow" : "bg-pink-soft sm:mt-12"}`}
              >
                {/* Mesto za fotografiju */}
                <div className="grid aspect-square place-items-center rounded-[24px] bg-paper/60 text-center">
                  <span className="text-base font-bold opacity-50">
                    Fotografija uskoro
                  </span>
                </div>
                <p className="mt-5 flex items-center gap-2 text-base font-bold">
                  {f.name} <PlaceholderTag />
                </p>
                <p className="mt-1 text-[1.375rem] leading-tight font-bold">
                  {f.role}
                </p>
                <p className="mt-2 text-base leading-[1.6]">{f.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
