/**
 * Varijante sekcije „Naša priča“. Izabrana je horizontalna (h); vertikalna (v) je sačuvana u StoryV1.tsx.
 * Za ponovno poređenje: vratiti <StorySwitcher current="…" /> na /verzija-1 i rutu
 * src/app/verzija-1/prica/[id]/page.tsx (kao kod music-variants.ts).
 */
export const storyVariants = [
  { id: "h", label: "Horizontalna", href: "/verzija-1" },
  { id: "v", label: "Vertikalna", href: "/verzija-1/prica/v" },
] as const;

export type StoryVariantId = (typeof storyVariants)[number]["id"];
