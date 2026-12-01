/**
 * Verzija 1 početne strane - sadržaj iz intervjua (2026-11-27).
 * Sve što je označeno sa PLACEHOLDER čeka potvrdu vlasnice (upitnik) ili Sanity.
 */

export const v1Nav = [
  { label: "Termini", href: "#termini" },
  { label: "Kako izgleda", href: "#kako-izgleda" },
  { label: "O nama", href: "/o-nama" },
  { label: "Saradnje", href: "/saradnje" },
  { label: "Blog", href: "/blog" },
];

export const v1Hero = {
  /** Statičan naslov hero sekcije (drugi deo u roze boji) */
  title: "Za nas je igra",
  titleAccent: "ozbiljna stvar",
  /** Paragraf ispod naslova (tekst vlasnice) */
  intro:
    "U našoj laboratoriji umetnosti i nauke igramo se najfinijim zvucima i otkrićima.",
  eyebrow: "Baby Artysh · koncerti za bebe od 0 do 3 godine",
  lead: ["Prvi koncerti", "na kojima se"],
  words: [
    {
      word: "sluša",
      image: "/images/program-baby.jpg",
      position: "50% 45%",
      tilt: -8,
    },
    {
      word: "tapše",
      image: "/images/saradnje.jpg",
      position: "45% 60%",
      tilt: 7,
    },
    {
      word: "pleše",
      image: "/images/program-kid.jpg",
      position: "50% 30%",
      tilt: -5,
    },
    {
      word: "smeje",
      image: "/images/hero-child.png",
      position: "50% 20%",
      tilt: 9,
    },
  ],
  text: "Interaktivni koncerti uživo za bebe i njihove roditelje. Oko 40 minuta muzike, tapšanja, plesa i igre sa rekvizitima - bebe ne samo da slušaju, već i učestvuju.",
  facts: ["0-3 godine", "~40 minuta", "Rekviziti obezbeđeni"],
};

export const v1Marquee = [
  "violina",
  "gitara",
  "harmonika",
  "klarinet",
  "klavir",
  "flauta",
  "tapšanje",
  "ples",
  "zvečke",
  "marame",
];

export type ConcertV1 = {
  id: string;
  /** ISO datum */
  date: string;
  time: string;
  city: string;
  venue: string;
  /** Instrumenti na tom koncertu (zavisi od izvođača) */
  duo: string;
};

/** PLACEHOLDER termini (koncerti su uglavnom nedeljom) - dolaze iz Sanity-ja kada napravimo šemu. */
export const v1Concerts: ConcertV1[] = [
  {
    id: "bg-1206-a",
    date: "2026-12-06",
    time: "10:00",
    city: "Beograd",
    venue: "Galerija u centru grada",
    duo: "Violina i gitara",
  },
  {
    id: "bg-1206-b",
    date: "2026-12-06",
    time: "11:30",
    city: "Beograd",
    venue: "Galerija u centru grada",
    duo: "Violina i gitara",
  },
  {
    id: "ns-1213",
    date: "2026-12-13",
    time: "10:30",
    city: "Novi Sad",
    venue: "Kulturni centar",
    duo: "Harmonika i klarinet",
  },
  {
    id: "bg-1220",
    date: "2026-12-20",
    time: "10:00",
    city: "Beograd",
    venue: "Muzička škola",
    duo: "Klavir i violina",
  },
  {
    id: "kg-1227",
    date: "2026-12-27",
    time: "11:00",
    city: "Kragujevac",
    venue: "Dom kulture",
    duo: "Flauta i harmonika",
  },
  {
    id: "bg-0110",
    date: "2027-01-10",
    time: "10:00",
    city: "Beograd",
    venue: "Galerija u centru grada",
    duo: "Violina i gitara",
  },
];

/** PLACEHOLDER cene (RSD) - cene još nisu definisane. */
export const v1Prices = { child: 1000, adult: 500 };

export const v1Steps = [
  {
    big: "~40",
    unit: "minuta",
    title: "Kratko i razigrano",
    text: "Koncert traje oko 40 minuta - muzika, pokret i igra smenjuju se bez pauze.",
    tone: "paper",
  },
  {
    big: "2",
    unit: "instrumenta",
    title: "Muzika uživo, iz blizine",
    text: "Violina i gitara, harmonika i klarinet, klavir i violina, flauta i harmonika. Izvođače najavljujemo uz svaki termin.",
    tone: "yellow",
  },
  {
    big: "1",
    unit: "voditelj",
    title: "Vodimo vas kroz koncert",
    text: "Voditelj programa uvodi bebe i roditelje u svaku pesmu i pokazuje šta zajedno radite.",
    tone: "soft",
  },
  {
    big: "∞",
    unit: "pokreta",
    title: "Tapšanje, ples i rekviziti",
    text: "Zvečke, marame i drugi rekviziti su obezbeđeni - ne morate ništa da ponesete.",
    tone: "cream",
  },
  {
    big: "0-3",
    unit: "godine",
    title: "Svi uzrasti zajedno",
    text: "Bez podele po uzrastu: na isti koncert mogu i beba od par meseci i dete od tri godine.",
    tone: "light",
  },
] as const;

/**
 * Statistika odmah ispod hero-a (ikonice iz Figme, okvir odsečen tačno po crtežu).
 * w/h su proporcije ikonice, scale je optička korekcija visine (saksofon je širok, pa je niži).
 */
export const v1Stats = [
  { value: 11, suffix: "", label: "godina", icon: "/icons/stat-growth.svg", w: 65.5, h: 78, scale: 1 },
  { value: 600, suffix: "+", label: "koncerata", icon: "/icons/stat-instrument.svg", w: 72.9, h: 57.8, scale: 0.86 },
  { value: 10000, suffix: "+", label: "posetilaca", icon: "/icons/stat-visitors.svg", w: 70.3, h: 80, scale: 1 },
];

/**
 * NACRT: sekcija o značaju muzike za razvoj deteta (posle termina).
 * Tekst je generisan kao polazna tačka - proveravamo i dopunjujemo sa osnivačicama, bez obećanja ishoda.
 */
export const v1Music = {
  title: "Zašto muzika",
  titleAccent: "od prvog dana",
  intro:
    "Bebe slušaju mnogo pre nego što progovore. Muzika uživo, pokret i igra sa roditeljem bude čula, telo i radoznalost - na način koji je bebama prirodan.",
  points: [
    {
      icon: "ear",
      title: "Sluh i govor",
      text: "Ritam, melodija i ponavljanje pomažu bebi da razlikuje zvukove i prepoznaje obrasce - iste one od kojih se kasnije gradi govor.",
      tone: "yellow",
    },
    {
      icon: "move",
      title: "Pokret i telo",
      text: "Tapšanje, ljuljanje i igra sa rekvizitima pokreću krupnu i finu motoriku i osećaj za ritam u sopstvenom telu.",
      tone: "pink",
    },
    {
      icon: "spark",
      title: "Pažnja i emocije",
      text: "Živa muzika privlači pažnju, smiruje i raduje. Beba uči da prepozna ono što oseća i da to pokaže.",
      tone: "pink",
    },
    {
      icon: "heart",
      title: "Bliskost sa roditeljem",
      text: "Zajedničko pevanje, dodir i pogled stvaraju trenutke koje beba i roditelj dele samo jedno sa drugim.",
      tone: "yellow",
    },
  ],
  note: "Program osmišljavaju pijanistkinja i lekarka specijalistkinja fizikalne medicine i rehabilitacije - muzika i znanje o razvoju deteta na istom mestu.",
} as const;

export const v1Team = {
  title: "Iza svakog koncerta stoje dve sestre",
  text: "ArtyshLab smo osnovale pre 11 godina, spajajući muziku i znanje o razvoju deteta.",
  founders: [
    {
      name: "Ime i prezime",
      role: "Pijanistkinja",
      text: "Danas se bavi razvojem dece kroz muziku i pokret.",
    },
    {
      name: "Ime i prezime",
      role: "Lekarka",
      text: "Specijalistkinja fizikalne medicine i rehabilitacije.",
    },
  ],
};

/** PLACEHOLDER utisci - zamenjujemo pravim utiscima roditelja. */
export const v1Voices = [
  {
    quote:
      "Ovde ide utisak roditelja - kratak, iskren i konkretan, o tome kako je beba reagovala na koncert.",
    name: "Ime roditelja",
    meta: "mama, beba 8 meseci",
  },
  {
    quote:
      "Drugi utisak: šta je roditelja iznenadilo ili zašto se vraćaju na koncerte.",
    name: "Ime roditelja",
    meta: "tata, dete 2 godine",
  },
  {
    quote: "Treći utisak, npr. od bake ili dadilje koja je dovela dete.",
    name: "Ime",
    meta: "baka, unuka 1 godina",
  },
];

export const v1MorePrograms = [
  {
    title: "Artysh Kid",
    age: "3,5-12 godina",
    text: "Koncerti za stariju decu, kada beba poraste.",
    image: "/images/program-kid.jpg",
    href: "/o-nama",
  },
  {
    title: "Koncerti u vrtićima",
    age: "za grupe",
    text: "Dolazimo sa koncertom u vaš vrtić.",
    href: "/saradnje",
  },
];

export const v1PartnerTypes = [
  "Vrtići i škole",
  "Kompanije",
  "Kulturne institucije",
  "Festivali i brendovi",
];

export const v1Faq = [
  {
    question: "Za koji uzrast su koncerti?",
    answer:
      "Baby Artysh koncerti su za decu od 0 do 3 godine, bez podele po uzrastu.",
  },
  { question: "Koliko traje koncert?", answer: "Oko 40 minuta." },
  {
    question: "Da li treba nešto da ponesemo?",
    answer: "Ne. Rekviziti kao što su zvečke i marame su obezbeđeni.",
  },
  {
    question: "Ko može da dođe sa detetom?",
    answer:
      "Mame, tate, bake, deke, dadilje - svi odrasli su dobrodošli. Broj odraslih upisujete u rezervaciji.",
  },
  {
    question: "Kako se potvrđuje rezervacija?",
    answer: "Kada pošaljete formu, potvrdu vam šaljemo mejlom.",
  },
  {
    question: "Koliko košta ulaznica?",
    answer:
      "Cene uskoro objavljujemo. Kalkulator u formi za rezervaciju pokazuje ukupan iznos.",
  },
];
