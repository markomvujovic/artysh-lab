/**
 * Varijante sekcije „Zašto muzika“. Izabrana je 3 (nakrivljene kartice), ostale su sačuvane.
 * Za ponovno poređenje: vratiti <MusicSwitcher current="…" /> na /verzija-1 i dodati rutu
 * src/app/verzija-1/muzika/[id]/page.tsx koja renderuje <LandingV1 music={id} /> + <MusicSwitcher current={id} />
 * (export const instant = false, generateStaticParams za id-jeve, robots noindex).
 */
export const musicVariants = [
  { id: "0", label: "Špil (trenutna)", href: "/verzija-1" },
  { id: "1", label: "Istaknute kartice", href: "/verzija-1/muzika/1" },
  { id: "2", label: "Izbor + slika", href: "/verzija-1/muzika/2" },
  { id: "3", label: "Nakrivljene", href: "/verzija-1/muzika/3" },
  { id: "4", label: "Širenje", href: "/verzija-1/muzika/4" },
  { id: "5", label: "Mreža 2×2", href: "/verzija-1/muzika/5" },
] as const;

export type MusicVariantId = (typeof musicVariants)[number]["id"];
