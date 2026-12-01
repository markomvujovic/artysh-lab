import type { ComponentProps, SVGProps } from "react";

/* Zajednički delovi Verzije 1 (server-safe: bez hook-ova). */

type Tone = "pink" | "ink" | "paper" | "outline";

const tones: Record<Tone, string> = {
  pink: "bg-pink text-paper",
  ink: "bg-ink text-paper hover:bg-pink",
  paper: "bg-paper text-ink hover:bg-yellow",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-paper",
};

/**
 * Hover pokret dugmeta: dugme se blago podigne, a tekst i strelica pomere udesno.
 * Tekst ide u <span>, strelica je <svg> (direktna deca dugmeta).
 */
export const btnMotion =
  "group/btn transition-[background-color,color,translate,box-shadow] duration-300 ease-smooth hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-12px_rgb(236_31_114/0.7)] active:translate-y-0 [&>span]:transition-transform [&>span]:duration-300 [&>span]:ease-smooth hover:[&>span]:translate-x-0.5 [&>svg]:transition-transform [&>svg]:duration-300 [&>svg]:ease-smooth hover:[&>svg]:translate-x-1";

/** Dugme: 18px bold tekst (veliki tekst, pa i beli tekst na roze prolazi kontrast), visina 56px. */
export function btn(tone: Tone = "pink", className = "") {
  return `inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 text-[1.125rem] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink ${btnMotion} ${tones[tone]} ${className}`;
}

export function Eyebrow({ className = "", ...props }: ComponentProps<"p">) {
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-[0.875rem] font-bold ${className}`}
      {...props}
    />
  );
}

const numberFormat = new Intl.NumberFormat("sr-Latn-RS");
export const formatNumber = (value: number) => numberFormat.format(value);

const WEEKDAYS = [
  "nedelja",
  "ponedeljak",
  "utorak",
  "sreda",
  "četvrtak",
  "petak",
  "subota",
];
const WEEKDAYS_SHORT = ["ned", "pon", "uto", "sre", "čet", "pet", "sub"];
const MONTHS = [
  "januar",
  "februar",
  "mart",
  "april",
  "maj",
  "jun",
  "jul",
  "avgust",
  "septembar",
  "oktobar",
  "novembar",
  "decembar",
];

/** Datum bez Intl-a, da server i browser uvek daju isti tekst. */
export function parseDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  const month = d.getUTCMonth();
  return {
    day: d.getUTCDate(),
    weekday: WEEKDAYS[d.getUTCDay()],
    weekdayShort: WEEKDAYS_SHORT[d.getUTCDay()],
    month: MONTHS[month],
    monthShort: MONTHS[month].slice(0, 3),
    year: d.getUTCFullYear(),
    monthKey: `${d.getUTCFullYear()}-${month}`,
  };
}

/* Ikonice (stroke, nasleđuju boju teksta) */
type IconProps = SVGProps<SVGSVGElement>;
const icon = (props: IconProps) => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...props,
});

export const ClockIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const PinIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const MusicIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <path d="M9 18V5l11-2v13" />
    <circle cx="6" cy="18" r="3" />
    <circle cx="17" cy="16" r="3" />
  </svg>
);
export const ArrowIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const CheckIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const MailIcon = (p: IconProps) => (
  <svg {...icon(p)}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

/** Mala oznaka za sadržaj koji čeka pravi tekst/podatke. */
export function PlaceholderTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex rounded-full border border-dashed border-current px-2.5 py-0.5 text-[0.75rem] font-bold opacity-60 ${className}`}
    >
      placeholder
    </span>
  );
}
