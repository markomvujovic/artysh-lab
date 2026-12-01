/**
 * Sadržaj za opciju B početne strane.
 * Tekstovi su radni predlog - činjenice (10 godina, 600 koncerata, 10.000 posetilaca,
 * trajanje 45–60 min, podloga na podu) preuzete su iz postojećeg sadržaja.
 */

export const heroB = {
  eyebrow: "Interaktivni koncerti za bebe i decu",
  text: "Prevodimo rezultate naučnih istraživanja u interaktivne i edukativne koncerte namenjene bebama, deci i njihovim roditeljima. Za nas je igra ozbiljna stvar!",
  badge: "moji prvi koncerti • za bebe i decu • ",
};

export const statsB = {
  eyebrow: "Iza nas je",
  items: [
    { value: "10", label: "godina koncerata za najmlađe" },
    { value: "600+", label: "održanih koncerata širom Srbije" },
  ],
  extra: "i više od 10.000 malih i velikih posetilaca",
};

export const programFilters = [
  { id: "all", label: "Svi termini" },
  { id: "baby-artysh", label: "Baby Artysh · 0–3" },
  { id: "artysh-kid", label: "Artysh Kid · 3,5–12" },
] as const;

export type ProgramB = {
  id: string;
  name: string;
  age: string;
  ageUnit: string;
  tone: "pink" | "yellow" | "cream";
  description: string;
  facts: string[];
  image?: string;
  imageCrop?: { x: number; y: number; width: number; height: number };
};

export const programsB: ProgramB[] = [
  {
    id: "baby-artysh",
    name: "Baby Artysh",
    age: "0–3",
    ageUnit: "godine",
    tone: "pink",
    description:
      "Prvi susret sa živom muzikom: bebe slušaju, pipaju instrumente i kreću se uz roditelje, na mekoj podlozi, u ritmu koji im prija.",
    facts: ["45–60 minuta", "Uz roditelje", "Sedimo na podu"],
    image: "/images/program-baby.jpg",
    imageCrop: { x: 0.016, y: 0.1836, width: 0.8477, height: 0.7515 },
  },
  {
    id: "artysh-kid",
    name: "Artysh Kid",
    age: "3,5–12",
    ageUnit: "godina",
    tone: "yellow",
    description:
      "Deca postaju deo koncerta: pevaju, plešu, sviraju i uče kako muzika nastaje - kroz igru, pitanja i zajedničko muziciranje.",
    facts: ["45–60 minuta", "Aktivno učešće", "Za vrtiće i škole"],
    image: "/images/program-kid.jpg",
    imageCrop: { x: 0.0403, y: 0.1884, width: 0.8477, height: 0.7515 },
  },
  {
    id: "bebe-u-stomaku",
    name: "Bebe u stomaku",
    age: "Pre",
    ageUnit: "rođenja",
    tone: "cream",
    description:
      "Mirni koncerti za buduće roditelje: muzika koju beba čuje još pre rođenja i trenutak zajedništva pred veliku promenu.",
    facts: ["Za trudnice i partnere", "Opuštena atmosfera"],
  },
];

export const partnersB = {
  title: "Dovodimo koncert do vas",
  text: "Gostujemo u vrtićima, školama, kompanijama i kulturnim centrima. Sve što nam treba je prostor u kom deca mogu slobodno da sede na podu - instrumente i podlogu donosimo mi.",
  types: [
    { title: "Vrtići i škole", text: "Koncert kao deo programa, prilagođen uzrastu grupe." },
    { title: "Kompanije", text: "Porodični dani i događaji za zaposlene i njihovu decu." },
    { title: "Kulturni centri", text: "Redovni termini u galerijama, muzejima i bibliotekama." },
    { title: "Festivali", text: "Programi za najmlađe na porodičnim i gradskim festivalima." },
  ],
  logosPlaceholder: 6,
};

export const faqB = {
  title: "Pitanja roditelja",
  text: "Sve što treba da znate pre prvog koncerta. Ako ne nađete odgovor, pišite nam - rado ćemo pomoći.",
};

export const newsletterB = {
  title: "Novi termini stižu prvo vama",
  text: "Prijavite se i javićemo vam čim otvorimo nove termine, pre nego što ih objavimo na mrežama.",
  placeholder: "vasa@email.adresa",
  submit: "Prijavi me",
  success: "Hvala! Proverite inbox i potvrdite prijavu.",
};
