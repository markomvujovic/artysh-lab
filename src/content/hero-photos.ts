/**
 * Varijante hero-a po fotografiji. Za svaku je određeno gde je najzanimljiviji deo slike,
 * pa prema tome i raspored: isečak desno, levo ili u sredini (naslov ide na suprotnu stranu).
 *
 * desk (od 1024px): fotografija je visine sekcije puta `h`, širine 3:2, pomerena za `l` (levo) i `t` (gore),
 *   tako da zanimljiv deo pada u isečak. Podešeno na 1440×900.
 * mob (do 1024px): isečak je dole; `top` spušta fotografiju, `x` bira vodoravni kadar.
 */

export type HeroAlign = "right" | "left" | "center";

export type HeroPhoto = {
  id: string;
  label: string;
  src: string;
  align: HeroAlign;
  desk: { l: string; t: string; h: string };
  mob: { top: string; x: string };
};

/** Trenutna (prva) verzija na /verzija-1 */
export const heroDefault: HeroPhoto = {
  id: "0",
  label: "Grupa na podlozi",
  src: "/images/saradnje.jpg",
  align: "right",
  desk: { l: "12%", t: "0%", h: "100%" },
  mob: { top: "34%", x: "64%" },
};

export const heroPhotos: HeroPhoto[] = [
  {
    id: "a",
    label: "Zvečka",
    src: "/images/hero/zvecka.jpg",
    align: "right",
    desk: { l: "20%", t: "0%", h: "100%" },
    mob: { top: "41%", x: "60%" },
  },
  {
    id: "b",
    label: "Marama",
    src: "/images/hero/marama.jpg",
    align: "center",
    desk: { l: "-4.6%", t: "1%", h: "112%" },
    mob: { top: "19%", x: "53%" },
  },
  {
    id: "c",
    label: "Tata i beba",
    src: "/images/hero/tata-beba.jpg",
    align: "left",
    desk: { l: "-31%", t: "-20%", h: "140%" },
    mob: { top: "37%", x: "34%" },
  },
  {
    id: "d",
    label: "Štapići",
    src: "/images/hero/stapici.jpg",
    align: "right",
    desk: { l: "18%", t: "-5%", h: "110%" },
    mob: { top: "29%", x: "60%" },
  },
  {
    id: "e",
    label: "Devojčica sa maramom",
    src: "/images/hero/devojcica-marama.jpg",
    align: "left",
    desk: { l: "-29%", t: "-8%", h: "125%" },
    mob: { top: "41%", x: "40%" },
  },
];

/**
 * Izabrana fotografija (E). Ostale varijante su sačuvane gore - za ponovno poređenje vratiti
 * rutu /verzija-1/hero/[id] i HeroSwitcher iz commita 0febd70.
 */
export const heroChosen: HeroPhoto = heroPhotos.find((p) => p.id === "e")!;
