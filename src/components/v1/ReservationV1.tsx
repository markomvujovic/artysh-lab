"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { v1Concerts, v1Prices } from "@/content/v1";

import { useReservation } from "./reservation-context";
import {
  ArrowIcon,
  CheckIcon,
  formatNumber,
  MailIcon,
  parseDate,
  PlaceholderTag,
} from "./ui";

const counts = [1, 2, 3, 4, 5, 6];

const field =
  "h-14 w-full rounded-2xl border-2 border-ink/10 bg-paper px-4 text-base transition-colors outline-none hover:border-ink/25 focus:border-pink";
const label = "mb-2 block text-base font-bold";
const selectArrow = "appearance-none pr-12";

function concertLabel(id: string) {
  const c = v1Concerts.find((x) => x.id === id) ?? v1Concerts[0];
  const d = parseDate(c.date);
  return {
    c,
    d,
    text: `${d.weekdayShort} ${d.day}. ${d.month} · ${c.time} · ${c.city}`,
  };
}

/**
 * Rezervacija: forma (termin, ime, prezime, mejl, broj dece i odraslih) i „karta“ sa kalkulatorom cene.
 * Inspiracija: Norma (porudžbina sa količinom i zbirom), Stripe Sessions (karta pored forme).
 * Slanje je za sada samo u browseru - povezujemo ga sa mejlom kada pređemo na Vercel.
 */
export function ReservationV1() {
  return (
    <section
      id="rezervacija"
      className="mx-2 mt-section scroll-mt-24 rounded-[40px] bg-cream py-section sm:mx-3 lg:rounded-[64px]"
    >
      <ReservationContent />
    </section>
  );
}

/**
 * Sadržaj rezervacije bez omotača sekcije (koristi ga i verzija sa mrežom).
 * `surface` je boja pozadine iza karte - zarezi na ulaznici je preuzimaju.
 */
export function ReservationContent({
  surface = "bg-cream",
}: {
  surface?: string;
}) {
  const { concertId, setConcertId } = useReservation();
  const [children, setChildren] = useState(1);
  const [adults, setAdults] = useState(1);
  const [sent, setSent] = useState<{ name: string; email: string } | null>(
    null,
  );
  const totalRef = useRef<HTMLSpanElement>(null);
  const shown = useRef({ value: v1Prices.child + v1Prices.adult });

  const total = children * v1Prices.child + adults * v1Prices.adult;
  const { c, d } = concertLabel(concertId);

  // Ukupan iznos se „odbrojava“ do nove vrednosti
  useGSAP(
    () => {
      const el = totalRef.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        el.textContent = formatNumber(total);
        shown.current.value = total;
        return;
      }
      gsap.to(shown.current, {
        value: total,
        duration: 0.5,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          el.textContent = formatNumber(Math.round(shown.current.value));
        },
      });
    },
    { dependencies: [total] },
  );

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSent({ name: String(data.get("ime")), email: String(data.get("mejl")) });
  }

  return (
    <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
      {/* Levo: poruka + karta sa kalkulatorom */}
      <div>
        <div data-reveal>
          <p className="text-base font-bold text-ink/60">Rezervacija</p>
          <h2 className="mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            Rezervišite mesto
          </h2>
          <p className="mt-5 max-w-[440px] text-[1.125rem] leading-[1.6]">
            Popunite formu, a potvrdu rezervacije šaljemo vam mejlom.
          </p>
        </div>

        <div
          data-reveal
          className="relative mt-10 rounded-[32px] bg-yellow p-7 text-ink lg:sticky lg:top-28"
        >
          {/* Zarezi kao na ulaznici */}
          <span
            aria-hidden
            className={`absolute top-[58%] -left-3 size-6 rounded-full ${surface}`}
          />
          <span
            aria-hidden
            className={`absolute top-[58%] -right-3 size-6 rounded-full ${surface}`}
          />

          <p className="text-[0.8125rem] font-bold tracking-wide text-ink/60 uppercase">
            Vaša ulaznica
          </p>
          <p className="mt-3 text-[1.5rem] leading-tight font-bold">
            Baby Artysh koncert
          </p>
          <p className="mt-2 text-base text-ink/80">
            {d.weekday}, {d.day}. {d.month} · {c.time}
            <br />
            {c.city}, {c.venue}
          </p>

          <div className="my-6 border-t-2 border-dashed border-ink/20" />

          <dl className="space-y-2 text-base" aria-live="polite">
            <div className="flex justify-between gap-4">
              <dt>{children} × dete</dt>
              <dd>{formatNumber(children * v1Prices.child)} RSD</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>{adults} × odrasli</dt>
              <dd>{formatNumber(adults * v1Prices.adult)} RSD</dd>
            </div>
            <div className="flex items-end justify-between gap-4 pt-3">
              <dt className="font-bold">Ukupno</dt>
              <dd className="text-[2.25rem] leading-none font-bold">
                <span ref={totalRef}>{formatNumber(total)}</span>{" "}
                <span className="text-lead">RSD</span>
              </dd>
            </div>
          </dl>
          <p className="mt-4 flex items-center gap-2 text-[0.875rem] text-ink/60">
            Cene su privremene <PlaceholderTag />
          </p>
        </div>
      </div>

      {/* Desno: forma */}
      <div
        data-reveal
        className="rounded-[32px] bg-paper p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)] sm:p-10"
      >
        {sent ? (
          <div
            role="status"
            className="grid min-h-[480px] place-content-center text-center"
          >
            <span className="mx-auto grid size-20 place-items-center rounded-full bg-yellow">
              <CheckIcon className="size-9" strokeWidth={2.5} />
            </span>
            <p className="mt-6 text-[2rem] leading-tight font-bold">
              Hvala, {sent.name}!
            </p>
            <p className="mx-auto mt-3 max-w-[380px] text-[1.125rem] leading-[1.6]">
              Rezervacija je poslata. Potvrdu šaljemo na{" "}
              <span className="font-bold">{sent.email}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSent(null)}
              className="mx-auto mt-8 text-base font-bold underline decoration-pink decoration-2 underline-offset-4"
            >
              Nova rezervacija
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="v1-concert" className={label}>
                Termin
              </label>
              <SelectWrap>
                <select
                  id="v1-concert"
                  name="termin"
                  value={concertId}
                  onChange={(e) => setConcertId(e.target.value)}
                  className={`${field} ${selectArrow}`}
                >
                  {v1Concerts.map((x) => (
                    <option key={x.id} value={x.id}>
                      {concertLabel(x.id).text}
                    </option>
                  ))}
                </select>
              </SelectWrap>
            </div>

            <div>
              <label htmlFor="v1-first-name" className={label}>
                Ime
              </label>
              <input
                id="v1-first-name"
                name="ime"
                required
                autoComplete="given-name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="v1-last-name" className={label}>
                Prezime
              </label>
              <input
                id="v1-last-name"
                name="prezime"
                required
                autoComplete="family-name"
                className={field}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="v1-email" className={label}>
                Mejl
              </label>
              <input
                id="v1-email"
                name="mejl"
                type="email"
                required
                autoComplete="email"
                aria-describedby="v1-email-hint"
                className={field}
              />
              <p
                id="v1-email-hint"
                className="mt-2 text-[0.875rem] text-ink/60"
              >
                Na ovu adresu stiže potvrda rezervacije.
              </p>
            </div>

            <CountPicker
              label="Broj dece"
              hint={`${formatNumber(v1Prices.child)} RSD po detetu`}
              value={children}
              onChange={setChildren}
            />
            <CountPicker
              label="Broj odraslih"
              hint={`${formatNumber(v1Prices.adult)} RSD po odraslom`}
              value={adults}
              onChange={setAdults}
            />

            <button
              type="submit"
              className="mt-2 inline-flex h-16 items-center justify-center gap-2 rounded-full bg-pink px-8 text-[1.125rem] font-bold text-paper transition-[background-color,translate] duration-300 hover:-translate-y-0.5 hover:bg-pink/85 sm:col-span-2"
            >
              Pošaljite rezervaciju · {formatNumber(total)} RSD
              <ArrowIcon className="size-5" />
            </button>
            <p className="flex items-center justify-center gap-2 text-[0.875rem] text-ink/60 sm:col-span-2">
              <MailIcon className="size-4" /> Plaćanje i potvrda za sada idu
              preko mejla.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

/** Padajuća lista za broj dece / odraslih. */
function CountPicker({
  label: text,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const id = `v1-${text.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <div>
      <label htmlFor={id} className={label}>
        {text}
      </label>
      <SelectWrap>
        <select
          id={id}
          name={text}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-describedby={`${id}-hint`}
          className={`${field} ${selectArrow}`}
        >
          {counts.map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </SelectWrap>
      <p id={`${id}-hint`} className="mt-2 text-[0.875rem] text-ink/60">
        {hint}
      </p>
    </div>
  );
}

function SelectWrap({ children }: { children: ReactNode }) {
  return (
    <div className="relative">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
