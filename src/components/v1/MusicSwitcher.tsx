import Link from "next/link";

import { musicVariants } from "@/content/music-variants";

/* Privremeni prekidač za poređenje varijanti sekcije „Zašto muzika“. Linkovi vode pravo na sekciju. */
const options = musicVariants;

export function MusicSwitcher({ current }: { current: string }) {
  return (
    <nav
      aria-label="Varijante sekcije Zašto muzika"
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-16px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border-2 border-pink bg-paper p-1 text-[0.875rem] font-bold shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]"
    >
      {options.map((o) => (
        <Link
          key={o.id}
          href={`${o.href}#zasto-muzika`}
          aria-current={o.id === current ? "page" : undefined}
          className={`rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
            o.id === current ? "bg-pink text-paper" : "hover:bg-pink-soft"
          }`}
        >
          {o.id}
          <span className="hidden md:inline"> · {o.label}</span>
        </Link>
      ))}
    </nav>
  );
}
