/**
 * Verzija „mreža“: početna strana kao mapa 3×3 - hero u sredini, sekcije okolo.
 * Redosled sekcija ide od gornje, u smeru kazaljke na satu.
 */

export type GridSectionId =
  | "hero"
  | "termini"
  | "rezervacija"
  | "zasto-muzika"
  | "tim"
  | "utisci"
  | "saradnje"
  | "pitanja"
  | "blog";

export type GridSection = {
  id: GridSectionId;
  label: string;
  row: 0 | 1 | 2;
  col: 0 | 1 | 2;
  /** Pozadina pločice */
  bg: string;
};

export const gridSections: GridSection[] = [
  { id: "hero", label: "Početna", row: 1, col: 1, bg: "bg-cream" },
  { id: "termini", label: "Naredni koncerti", row: 0, col: 1, bg: "bg-paper" },
  {
    id: "rezervacija",
    label: "Rezervacija",
    row: 0,
    col: 2,
    bg: "bg-pink-soft",
  },
  { id: "zasto-muzika", label: "Zašto muzika", row: 1, col: 2, bg: "bg-pink" },
  { id: "tim", label: "Ko stoji iza", row: 2, col: 2, bg: "bg-paper" },
  { id: "utisci", label: "Utisci", row: 2, col: 1, bg: "bg-yellow-light" },
  { id: "saradnje", label: "Saradnje", row: 2, col: 0, bg: "bg-pink-soft" },
  { id: "pitanja", label: "Česta pitanja", row: 1, col: 0, bg: "bg-paper" },
  { id: "blog", label: "Blog", row: 0, col: 0, bg: "bg-cream" },
];

/** Sekcije bez hero-a, redom u smeru kazaljke na satu (za „prethodna / sledeća“). */
export const gridTour = gridSections.filter((s) => s.id !== "hero");

/** PLACEHOLDER - tekst i izvore definišemo sa vlasnicom. */
export const gridWhy = {
  title: "Zašto muzika od prvog dana",
  intro:
    "Ovde ide kratko objašnjenje kako muzika i pokret utiču na razvoj bebe, iz ugla pijanistkinje i lekarke.",
  points: [
    {
      title: "Sluh i pažnja",
      text: "Mesto za objašnjenje - šta beba dobija slušanjem muzike uživo.",
    },
    {
      title: "Pokret i telo",
      text: "Mesto za objašnjenje - tapšanje, ples i rekviziti iz ugla fizijatra.",
    },
    {
      title: "Vreme sa roditeljem",
      text: "Mesto za objašnjenje - zajedničko iskustvo bebe i odraslog.",
    },
  ],
  facts: [
    "~40 minuta",
    "2 instrumenta uživo",
    "0-3 godine",
    "Rekviziti obezbeđeni",
  ],
};

/** PLACEHOLDER tekstovi za blog. */
export const gridPosts = [
  {
    title: "Naslov prvog teksta o muzici i razvoju bebe",
    tag: "Razvoj",
    image: "/images/program-baby.jpg",
    position: "50% 40%",
  },
  {
    title: "Šta da očekujete na prvom koncertu",
    tag: "Za roditelje",
    image: "/images/saradnje.jpg",
    position: "60% 60%",
  },
  {
    title: "Naslov trećeg teksta",
    tag: "Iza scene",
    image: "/images/program-kid.jpg",
    position: "50% 30%",
  },
];
