import Link from "next/link";

import { heroPhotos } from "@/content/hero-photos";

/* Privremeni prekidač za poređenje varijanti hero-a po fotografiji. */
const options = [
  { id: "0", label: "Trenutna", href: "/verzija-1" },
  ...heroPhotos.map((p) => ({ id: p.id, label: p.label, href: `/verzija-1/hero/${p.id}` })),
];

export function HeroSwitcher({ current }: { current: string }) {
  return (
    <nav
      aria-label="Varijante hero sekcije"
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-16px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border-2 border-pink bg-paper p-1 text-[0.875rem] font-bold shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]"
    >
      {options.map((o) => (
        <Link
          key={o.id}
          href={o.href}
          aria-current={o.id === current ? "page" : undefined}
          className={`rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
            o.id === current ? "bg-pink text-paper" : "hover:bg-pink-soft"
          }`}
        >
          {o.id === "0" ? "0" : o.id.toUpperCase()}
          <span className="hidden md:inline"> · {o.label}</span>
        </Link>
      ))}
    </nav>
  );
}
