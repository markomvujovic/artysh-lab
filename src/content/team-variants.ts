/**
 * Varijante kartica u sekciji „Tim“ (privremeno, za poređenje). Sve su u TeamV1.tsx.
 * 1 = opis ispod slike, 2 = okretanje na klik, 3 = opis na klik (korisnik ih nije izabrao, sačuvane su),
 * 4 = obojen gornji deo + fotografija u luku, 5 = razbacane kartice sa zanimljivošću (i one odbačene),
 * 6 i 7 = po Figmi (stranica Tim, frejmovi 1026:3166 / 3187 / 3240): klik otvara prozor (6) ili opis na kartici (7).
 * Izabrana je 7 (opis na kartici; ime i titula se pojavljuju na hover). Ruta za poređenje je uklonjena.
 * Za ponovno poređenje: vratiti <TeamSwitcher current="…" /> i rutu src/app/verzija-1/tim-opcija/[id]/page.tsx
 * koja renderuje <LandingV1 team={id} /> (instant = false, generateStaticParams, robots noindex) - kao kod music-variants.ts.
 */
export const teamVariants = [
  { id: "7", label: "Figma · opis na kartici", href: "/verzija-1" },
  { id: "6", label: "Figma · prozor", href: "/verzija-1/tim-opcija/6" },
  { id: "4", label: "4 · Luk", href: "/verzija-1/tim-opcija/4" },
  { id: "5", label: "5 · Razbacane", href: "/verzija-1/tim-opcija/5" },
  { id: "1", label: "1 · Opis ispod", href: "/verzija-1/tim-opcija/1" },
  { id: "2", label: "2 · Okretanje", href: "/verzija-1/tim-opcija/2" },
  { id: "3", label: "3 · Opis na klik", href: "/verzija-1/tim-opcija/3" },
] as const;

/** Varijante koje se prikazuju u prekidaču (1-5 su odbačene, ali dostupne preko rute). */
export const teamSwitcherIds = ["6", "7"] as const;

export type TeamVariantId = (typeof teamVariants)[number]["id"];

export const defaultTeamVariant: TeamVariantId = "7";
