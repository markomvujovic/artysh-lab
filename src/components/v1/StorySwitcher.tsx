import Link from "next/link";

import { storyVariants } from "@/content/story-variants";

/* Privremeni prekidač za poređenje varijanti sekcije „Naša priča“. Linkovi vode pravo na sekciju. */
export function StorySwitcher({ current }: { current: string }) {
  return (
    <nav
      aria-label="Varijante sekcije Naša priča"
      className="fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-16px)] -translate-x-1/2 gap-1 overflow-x-auto rounded-full border-2 border-pink bg-paper p-1 text-[0.875rem] font-bold shadow-[0_12px_30px_-12px_rgb(0_0_0/0.35)]"
    >
      {storyVariants.map((o) => (
        <Link
          key={o.id}
          href={`${o.href}#nasa-prica`}
          aria-current={o.id === current ? "page" : undefined}
          className={`rounded-full px-3 py-2 whitespace-nowrap transition-colors ${
            o.id === current ? "bg-pink text-paper" : "hover:bg-pink-soft"
          }`}
        >
          {o.label}
        </Link>
      ))}
    </nav>
  );
}
