import { useId } from "react";

import { NoteDoodle } from "@/components/ui/doodles";

/** Notno crtovlje sa nekoliko nota - prepoznatljiv motiv opcije B. Boja preko `text-*`. */
export function StaffLines({ className = "" }: { className?: string }) {
  const lines = [0, 1, 2, 3, 4].map((i) => 10 + i * 14);
  const notes: [number, number, boolean][] = [
    [140, 59, false],
    [260, 45, true],
    [420, 52, false],
    [610, 31, true],
    [790, 45, false],
    [960, 24, true],
    [1110, 52, false],
  ];
  return (
    <svg viewBox="0 0 1200 86" preserveAspectRatio="xMidYMid slice" aria-hidden className={className}>
      <g stroke="currentColor" strokeWidth="1.5">
        {lines.map((y) => (
          <line key={y} x1="0" x2="1200" y1={y} y2={y} />
        ))}
      </g>
      {notes.map(([x, y, up]) => (
        <g key={x} fill="currentColor">
          <ellipse cx={x} cy={y} rx="8.5" ry="6.5" transform={`rotate(-20 ${x} ${y})`} />
          <rect x={up ? x + 6.5 : x - 8} y={up ? y - 34 : y} width="2" height="34" />
        </g>
      ))}
    </svg>
  );
}

/** Okrugli pečat sa tekstom u krugu koji se polako okreće (staje uz „smanjeno kretanje“). */
export function RotatingBadge({ text, className = "" }: { text: string; className?: string }) {
  const id = useId();
  return (
    <div className={`relative grid place-items-center rounded-full bg-ink text-paper ${className}`}>
      <svg viewBox="0 0 120 120" aria-hidden className="absolute inset-0 animate-spin-slow motion-reduce:animate-none">
        <defs>
          <path id={id} d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
        </defs>
        {/* textLength = obim kruga (2π·46), pa tekst tačno popunjava krug */}
        <text className="fill-current text-[9.5px] font-bold uppercase">
          <textPath href={`#${id}`} textLength={289} lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <NoteDoodle className="h-8 text-yellow" />
    </div>
  );
}
