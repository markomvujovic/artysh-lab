/**
 * Verzija 1 početne strane - sadržaj iz intervjua (2026-11-27).
 * Sve što je označeno sa PLACEHOLDER čeka potvrdu vlasnice (upitnik) ili Sanity.
 */

export const v1Nav = [
  { label: "Termini", href: "#termini" },
  { label: "Naša priča", href: "#nasa-prica" },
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
      tone: "yellow",
    },
    {
      icon: "heart",
      title: "Bliskost sa roditeljem",
      text: "Zajedničko pevanje, dodir i pogled stvaraju trenutke koje beba i roditelj dele samo jedno sa drugim.",
      tone: "pink",
    },
  ],
} as const;

export const v1Team = {
  title: "Iza svakog koncerta stoje dve sestre",
  text: "ArtyshLab smo osnovale pre 11 godina, spajajući muziku i znanje o razvoju deteta.",
  founders: [
    {
      name: "Ime",
      role: "Pijanistkinja",
      text: "Danas se bavi razvojem dece kroz muziku i pokret.",
    },
    {
      name: "Ime",
      role: "Lekarka",
      text: "Specijalistkinja fizikalne medicine i rehabilitacije.",
    },
  ],
};

/**
 * Tim. Prvih šest su pravi članovi sa fotografijama; na karticama su samo imena (po želji klijenta). Opisi još nedostaju.
 * Ostali su PLACEHOLDER (slike sa koncerata). Za početak 12 članova; broj ćemo verovatno smanjiti.
 * `focus` = tačka na koju se kadrira (x% y%), `zoom` = uvećanje (portreti su snimljeni u celoj figuri).
 */
const teamPlaceholderPhotos = [
  "/images/hero/zvecka.jpg",
  "/images/hero/stapici.jpg",
  "/images/hero/tata-beba.jpg",
  "/images/hero/marama.jpg",
  "/images/program-kid.jpg",
  "/images/saradnje.jpg",
];

const placeholderText =
  "Ovde ide kratak opis: čime se bavi, šta svira i šta unosi u koncerte. Dve do tri rečenice.";

/** PLACEHOLDER zanimljivosti za varijantu 5 (kartice sa „zanimljivošću“). */
const placeholderFact = "Ovde ide neka zabavna sitnica, npr. prva pesma koju je naučio da svira.";

const teamReal = [
  { name: "Neda", role: "Osnivačica", image: "/images/tim/neda.jpg", focus: "48% 42%", zoom: 1.6 },
  { name: "Milica", role: "Voditeljka", image: "/images/tim/milica.jpg", focus: "48% 45%", zoom: 1.6 },
  { name: "Bojana", role: "Violinistkinja", image: "/images/tim/bojana.jpg", focus: "46% 40%", zoom: 1.6 },
  { name: "Miloš", role: "Harmonikaš", image: "/images/tim/milos.jpg", focus: "58% 40%", zoom: 1.6 },
  { name: "Luka", role: "Gitarista", image: "/images/tim/luka.jpg", focus: "58% 42%", zoom: 1.6 },
  { name: "Emilija", role: "Pijanistkinja", image: "/images/tim/emilija.jpg", focus: "32% 42%", zoom: 1.6 },
];

const teamPlaceholderRoles = [
  "Pevačica",
  "Perkusionista",
  "Flautistkinja",
  "Violončelistkinja",
  "Koordinatorka koncerata",
  "Fotografkinja",
];

export const v1TeamSection = {
  eyebrow: "Ko stoji iza koncerata",
  title: "Upoznajte naš tim",
  text: "ArtyshLab su pre 11 godina osnovale dve sestre. Danas uz njih na sceni i iza nje radi tim muzičara i saradnika koji svaki koncert prave sa pažnjom prema najmlađoj publici.",
  members: [
    ...teamReal.map((m) => ({ ...m, text: placeholderText, fact: placeholderFact, placeholder: false })),
    ...teamPlaceholderRoles.map((role, i) => ({
      name: "Ime",
      role,
      image: teamPlaceholderPhotos[i % teamPlaceholderPhotos.length],
      focus: "50% 50%",
      zoom: 1,
      text: placeholderText,
      fact: placeholderFact,
      placeholder: true,
    })),
  ].map((m, i) => ({ id: `clan-${i + 1}`, ...m })),
};

export type TeamMember = (typeof v1TeamSection.members)[number];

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

/**
 * „Naša priča“ - hronologija. PLACEHOLDER: godine između 2006 i 2026, naslovi, tekstovi i fotografije
 * su privremeni, menjaju se kada vlasnica odabere ključne momente.
 * Napomena: statistika kaže „11 godina“, a osnivanje je ovde 2006 - uskladiti.
 */
export const v1Story = {
  title: "Naša priča",
  intro:
    "Sve je počelo od jednog pitanja: kako muzika uživo može da pomogne bebama da rastu? Od prvog koncerta za nekoliko beba do stotina koncerata širom Srbije, ArtyshLab je rastao zajedno sa porodicama koje su nam se vraćale. Ovo su trenuci koji su nas oblikovali.",
  items: [
    {
      year: "2006",
      title: "Osnivanje ArtyshLaba",
      text: "Dve sestre, pijanistkinja i lekarka, spajaju muziku i znanje o razvoju deteta u jednu ideju.",
      image: "/images/saradnje.jpg",
      alt: "Roditelji sa bebama na šarenoj podlozi tokom koncerta",
    },
    {
      year: "2010",
      title: "Prvi Baby Artysh koncert",
      text: "Mala sala, nekoliko beba i roditelja - i prvi put da muzičari sviraju publici koja puzi.",
      image: "/images/hero/zvecka.jpg",
      alt: "Beba sa zvečkom na koncertu",
    },
    {
      year: "2014",
      title: "Program dobija naučnu osnovu",
      text: "Koncerti se oblikuju prema istraživanjima o uticaju muzike na sluh, pokret i pažnju beba.",
      image: "/images/hero/stapici.jpg",
      alt: "Deca sviraju štapićima",
    },
    {
      year: "2018",
      title: "Koncerti i van Beograda",
      text: "Prvi koncerti u drugim gradovima i u vrtićima, uz stalni tim muzičara.",
      image: "/images/program-kid.jpg",
      alt: "Deca na koncertu",
    },
    {
      year: "2022",
      title: "Artysh Kid za stariju decu",
      text: "Nastaje program za decu od 3,5 do 12 godina, kao nastavak za porodice koje su rasle sa nama.",
      image: "/images/hero/tata-beba.jpg",
      alt: "Tata i beba na koncertu",
    },
    {
      year: "2026",
      title: "Više od 600 koncerata",
      text: "Hiljade porodica, nove saradnje i isti cilj kao prvog dana - da muzika bude deo detinjstva.",
      image: "/images/hero/marama.jpg",
      alt: "Devojčica se igra maramom tokom koncerta",
    },
  ],
};
