"use client";

import Image from "next/image";
import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";

import { type TeamMember, v1TeamSection } from "@/content/v1";
import type { TeamVariantId } from "@/content/team-variants";
import { cssUrl } from "@/lib/asset";

import { ArrowIcon, btn, PlaceholderTag } from "./ui";

/*
 * Sekcija „Tim“: 3 kartice, „Vidi još“ učitava još 3, posle toga „Pogledaj ceo tim“ vodi na /verzija-1/tim.
 * Tri varijante kartice:
 *   1  ime, uloga i opis odmah ispod slike
 *   2  ispod slike samo ime; klik okreće karticu, pozadi su uloga i opis
 *   3  ime i uloga ispod slike; klik na + otvara opis
 *   4  obojen gornji deo, fotografija u luku, uloga i ime ispod (inspiracija: Remote)
 *   5  razbacane nakrivljene kartice sa „zanimljivošću“ na krem pozadini (inspiracija: Founders)
 *   6  Figma (stranica Tim): fotografija preko cele kartice, žuti preliv dole sa imenom; klik otvara žuti prozor
 *   7  Figma, druga interakcija: klik otvara opis preko same kartice, ostale kartice izblede
 */

const STEP = 3;
const LIMIT = 6;

const blob = (file: string) =>
  ({
    maskImage: cssUrl(file),
    WebkitMaskImage: cssUrl(file),
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: "center",
    WebkitMaskPosition: "center",
  }) as const;

type CardProps = {
  member: TeamMember;
  index: number;
  /** Samo varijanta 7: otvorena kartica, izbledele ostale, klik. */
  active?: boolean;
  dimmed?: boolean;
  onSelect?: () => void;
};

const alt = (m: TeamMember) => (m.placeholder ? "" : `${m.name}, ${m.role.toLowerCase()}`);

/** Kadriranje: tačka fokusa + uvećanje (portreti su u celoj figuri). */
const zoomStyle = (m: TeamMember, extra = 1) =>
  ({
    objectPosition: m.focus,
    transformOrigin: m.focus,
    "--z": m.placeholder ? m.zoom : m.zoom * extra,
  }) as CSSProperties;

/**
 * Fotografija: blag žuti preliv; na hover se razbistri i iskroji u nepravilan oblik kao u heroju
 * (maska oblika se sa 200% - kad pokriva celu karticu - skupi na 100%).
 */
function TeamPhoto({ member, className = "" }: { member: TeamMember; className?: string }) {
  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-[32px] bg-cream ${className}`}
    >
      {/* Oblik u pozadini, pojavljuje se kad se slika iskroji */}
      <div
        aria-hidden
        className="absolute inset-0 scale-90 bg-yellow opacity-0 transition-[opacity,scale] duration-700 ease-smooth [mask-size:100%_100%] group-hover:scale-100 group-hover:opacity-100"
        style={blob("/images/hero-shape-back.svg")}
      />
      <div
        className="absolute inset-0 transition-[mask-size] duration-700 ease-smooth [mask-size:200%_200%] group-hover:[mask-size:100%_100%] motion-reduce:transition-none"
        style={blob("/images/hero-shape.svg")}
      >
        <Image
          src={member.image}
          alt={alt(member)}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          style={zoomStyle(member)}
          className="object-cover saturate-[.7] transition-[filter,scale] duration-700 ease-smooth scale-(--z) group-hover:scale-[calc(var(--z)*1.05)] group-hover:saturate-100"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-yellow opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0"
        />
      </div>
    </div>
  );
}

const nameCls = "text-[1.25rem] leading-tight font-bold";
const roleCls = "mt-1 text-base font-bold text-pink";
const textCls = "text-base leading-[1.6] text-ink/80";

/* 1 - sve vidljivo */
function CardOpen({ member }: CardProps) {
  return (
    <article className="group">
      <TeamPhoto member={member} />
      <h3 className={`mt-6 ${nameCls}`}>{member.name}</h3>
      <p className={roleCls}>{member.role}</p>
      <p className={`mt-3 ${textCls}`}>{member.text}</p>
    </article>
  );
}

const RotateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden>
    <path d="M20 11a8 8 0 1 0-2.3 5.7" />
    <path d="M20 4v7h-7" />
  </svg>
);

/* 2 - okretanje na klik */
function CardFlip({ member }: CardProps) {
  const [flipped, setFlipped] = useState(false);
  return (
    <article className="group">
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={`${member.name} - ${flipped ? "prikaži fotografiju" : "prikaži opis"}`}
        onClick={() => setFlipped((f) => !f)}
        className="block w-full cursor-pointer rounded-[32px] text-left perspective-[1400px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink"
      >
        <div
          className={`relative grid transition-transform duration-700 ease-smooth transform-3d motion-reduce:duration-0 ${flipped ? "rotate-y-180" : ""}`}
        >
          <div className="relative col-start-1 row-start-1 backface-hidden">
            <TeamPhoto member={member} />
            <span className="absolute right-4 bottom-4 grid size-11 place-items-center rounded-full bg-paper text-pink shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)] transition-transform duration-300 group-hover:rotate-45">
              <RotateIcon />
            </span>
          </div>
          <div
            aria-hidden={!flipped}
            className="col-start-1 row-start-1 flex rotate-y-180 flex-col rounded-[32px] bg-yellow p-8 backface-hidden"
          >
            <p className={nameCls}>{member.name}</p>
            <p className="mt-2 text-[1.375rem] leading-tight font-bold">{member.role}</p>
            <p className="mt-5 text-base leading-[1.6]">{member.text}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[0.875rem] font-bold">
              <RotateIcon /> Nazad na fotografiju
            </span>
          </div>
        </div>
      </button>
      <h3 className={`mt-6 ${nameCls}`}>{member.name}</h3>
    </article>
  );
}

/* 3 - opis na klik */
function CardExpand({ member }: CardProps) {
  const [open, setOpen] = useState(false);
  const panel = `${member.id}-opis`;
  return (
    <article className="group">
      <div className="relative">
        <TeamPhoto member={member} />
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panel}
          aria-label={`${open ? "Sakrij" : "Prikaži"} opis: ${member.name}`}
          onClick={() => setOpen((o) => !o)}
          className="absolute right-4 bottom-4 grid size-11 cursor-pointer place-items-center rounded-full bg-paper text-pink shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)] transition-[background-color,color] duration-300 hover:bg-pink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink"
        >
          <svg viewBox="0 0 24 24" className={`size-5 transition-transform duration-300 ease-smooth ${open ? "rotate-45" : ""}`} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <path d="M12 5v14M5 12h14" />
          </svg>
        </button>
      </div>
      <h3 className={`mt-6 ${nameCls}`}>{member.name}</h3>
      <p className={roleCls}>{member.role}</p>
      <div
        id={panel}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-smooth ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <p className={`overflow-hidden ${textCls}`} inert={!open}>
          <span className="block pt-3">{member.text}</span>
        </p>
      </div>
    </article>
  );
}

/* 4 - obojen gornji deo, fotografija u luku sa oblikom iza (inspiracija: Remote) */
const archTones = [
  { panel: "bg-yellow-light", shape: "bg-pink" },
  { panel: "bg-pink-soft", shape: "bg-yellow" },
] as const;

function CardArch({ member, index }: CardProps) {
  const tone = archTones[index % 2];
  return (
    <article className="group overflow-hidden rounded-[32px] border-2 border-ink/10 bg-paper transition-[translate,box-shadow] duration-500 ease-smooth hover:-translate-y-1 hover:shadow-[0_24px_48px_-28px_rgb(0_0_0/0.35)]">
      <div className={`relative aspect-[5/4] overflow-hidden ${tone.panel}`}>
        {/* Oblik iza fotografije, malo pomeren udesno; na hover se zarotira */}
        <div
          aria-hidden
          className={`absolute bottom-[6%] left-[36%] aspect-square w-[50%] transition-transform duration-700 ease-smooth group-hover:rotate-12 ${tone.shape}`}
          style={blob("/images/hero-shape.svg")}
        />
        <div className="absolute bottom-0 left-[22%] aspect-[4/5] w-[48%] overflow-hidden rounded-t-full">
          <Image
            src={member.image}
            alt={alt(member)}
            fill
            sizes="(min-width: 1024px) 200px, 50vw"
            style={zoomStyle(member, 1.35)}
            className="object-cover scale-(--z) transition-[scale] duration-700 ease-smooth group-hover:scale-[calc(var(--z)*1.06)]"
          />
        </div>
      </div>
      <div className="px-7 pt-6 pb-7">
        <p className="text-[0.9375rem] font-bold text-ink/60">{member.role}</p>
        <h3 className="mt-1 text-[1.5rem] leading-tight font-bold">{member.name}</h3>
      </div>
    </article>
  );
}

/* 5 - razbacane kartice sa „zanimljivošću“ (inspiracija: Founders) */
const tilt = ["-rotate-2", "rotate-1", "-rotate-1"];
const noteSide = ["-right-6 rotate-3", "-left-6 -rotate-3", "-right-4 rotate-2"];

function CardScatter({ member, index }: CardProps) {
  return (
    <article
      className={`group relative rounded-[28px] bg-paper p-2 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)] transition-[rotate,translate] duration-500 ease-smooth hover:-translate-y-1 hover:rotate-0 ${tilt[index % 3]}`}
    >
      <p className="rounded-t-[22px] bg-pink px-4 py-2 text-[0.8125rem] font-bold text-paper">
        ArtyshLab · {member.role}
      </p>
      <div className="relative aspect-[4/5] overflow-hidden rounded-b-[22px]">
        <Image
          src={member.image}
          alt={alt(member)}
          fill
          sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
          style={zoomStyle(member)}
          className="object-cover scale-(--z)"
        />
      </div>
      <div className="px-4 pt-5 pb-4">
        <h3 className="inline rounded-lg bg-yellow px-2 py-0.5 text-[1.375rem] leading-[1.5] font-bold [box-decoration-break:clone]">
          {member.name}
        </h3>
        <p className={`mt-3 ${textCls}`}>{member.text}</p>
      </div>

      {/* Zanimljivost - zalepljena ceduljica preko ivice fotografije */}
      <aside
        className={`absolute top-[42%] w-[56%] max-w-[220px] rounded-2xl bg-yellow-light p-3 shadow-[0_12px_28px_-16px_rgb(0_0_0/0.45)] transition-[rotate] duration-500 ease-smooth group-hover:rotate-0 ${noteSide[index % 3]}`}
      >
        <p className="text-[0.75rem] font-bold tracking-wide text-pink uppercase">Zanimljivost</p>
        <p className="mt-1 text-[0.875rem] leading-snug">{member.fact}</p>
      </aside>
    </article>
  );
}

/* 6 i 7 - po Figmi (stranica Tim) */
const figmaPhoto = (member: TeamMember) => (
  <Image
    src={member.image}
    alt=""
    fill
    sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
    style={zoomStyle(member, 0.72)}
    className="object-cover scale-(--z)"
  />
);

const figmaCard =
  "group relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[24px] bg-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink";

/** Žuti preliv odozdo sa imenom i ulogom, centrirano. */
function FigmaCaption({
  member,
  hidden = false,
  reveal = false,
}: {
  member: TeamMember;
  hidden?: boolean;
  /** Pojavi se tek na hover (na telefonu je uvek vidljivo). */
  reveal?: boolean;
}) {
  return (
    <span
      className={`absolute inset-0 transition-[opacity,translate] duration-500 ease-smooth ${reveal ? "team-reveal" : ""} ${hidden ? "opacity-0" : ""}`}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[45%] bg-linear-to-t from-yellow from-15% via-yellow/70 to-transparent"
      />
      <span className="absolute inset-x-4 bottom-7 text-center">
        <span className="block text-[1.5rem] leading-tight font-bold">{member.name}</span>
        <span className="mt-1.5 block text-[0.9375rem] font-bold">{member.role}</span>
      </span>
    </span>
  );
}

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

function CardModal({ member }: CardProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = `${member.id}-ime`;
  return (
    <article>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`${member.name}, ${member.role} - više o članu tima`}
        onClick={() => dialog.current?.showModal()}
        className={figmaCard}
      >
        {figmaPhoto(member)}
        <FigmaCaption member={member} />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        data-lenis-prevent
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto w-[min(92vw,620px)] overflow-visible rounded-[32px] bg-yellow p-0 text-ink backdrop:bg-ink/50 open:animate-fade-in"
      >
        <div className="relative p-7 sm:p-10">
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Zatvori"
            className="absolute top-4 right-4 grid size-11 cursor-pointer place-items-center rounded-full transition-colors hover:bg-paper/60 focus-visible:outline-2 focus-visible:outline-pink"
          >
            <CloseIcon />
          </button>
          <div className="flex items-center gap-6 pr-10">
            <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-[20px] sm:w-40">
              <Image src={member.image} alt={alt(member)} fill sizes="160px" style={zoomStyle(member, 0.72)} className="object-cover scale-(--z)" />
            </div>
            <div>
              <h3 id={titleId} className="text-[1.5rem] leading-tight font-bold sm:text-[1.75rem]">
                {member.name}
              </h3>
              <p className="mt-2 text-base font-bold">{member.role}</p>
            </div>
          </div>
          <p className="mt-8 text-base leading-[1.6]">{member.text}</p>
        </div>
      </dialog>
    </article>
  );
}

function CardReveal({ member, active = false, dimmed = false, onSelect }: CardProps) {
  return (
    <article className={`transition-opacity duration-500 ${dimmed ? "opacity-35" : ""}`}>
      <button
        type="button"
        aria-expanded={active}
        aria-label={`${member.name}, ${member.role} - ${active ? "zatvori opis" : "prikaži opis"}`}
        onClick={onSelect}
        className={`${figmaCard} text-left`}
      >
        {figmaPhoto(member)}
        <FigmaCaption member={member} hidden={active} reveal />
        <span
          aria-hidden
          className="absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-paper text-pink shadow-[0_8px_20px_-10px_rgb(0_0_0/0.4)] transition-[background-color,color,scale] duration-300 group-hover:scale-110 group-hover:bg-pink group-hover:text-paper"
        >
          <svg viewBox="0 0 24 24" className={`size-5 transition-transform duration-300 ease-smooth ${active ? "rotate-45" : ""}`} stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <span
          aria-hidden={!active}
          className={`absolute inset-0 flex flex-col bg-yellow/90 p-7 pr-16 transition-opacity duration-500 ease-smooth ${active ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <span className="text-[1.5rem] leading-tight font-bold">{member.name}</span>
          <span className="mt-1.5 text-[0.9375rem] font-bold">{member.role}</span>
          <span className="mt-6 text-base leading-[1.6]">{member.text}</span>
        </span>
      </button>
    </article>
  );
}

const cards = { "1": CardOpen, "2": CardFlip, "3": CardExpand, "4": CardArch, "5": CardScatter, "6": CardModal, "7": CardReveal } as const;

/* Raspored mreže po varijanti; u 5 su kolone pomerene po visini kao razbacane */
const gridCls: Partial<Record<TeamVariantId, string>> = {
  "4": "grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-3",
  "6": "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
  "7": "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
  "5": "grid items-start gap-x-14 gap-y-16 px-4 sm:grid-cols-2 lg:grid-cols-3 lg:[&>li:nth-child(3n+2)]:mt-28 lg:[&>li:nth-child(3n+3)]:mt-12",
};

export function TeamGrid({
  variant = "7",
  members,
  animateFrom = Infinity,
}: {
  variant?: TeamVariantId;
  members: TeamMember[];
  /** Indeks od kog kartice ulaze animacijom (posle „Vidi još“). */
  animateFrom?: number;
}) {
  const Card = cards[variant];
  // Varijanta 7: jedna otvorena kartica; zatvara se Escape-om ili klikom van mreže
  const [active, setActive] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    const onDown = (e: PointerEvent) => {
      if (!list.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [active]);

  return (
    <ul
      ref={list}
      className={gridCls[variant] ?? "grid items-start gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"}>
      {members.map((m, i) => (
        <li
          key={m.id}
          className={i >= animateFrom ? "animate-rise-in motion-reduce:animate-none" : undefined}
          style={i >= animateFrom ? { animationDelay: `${(i - animateFrom) * 90}ms` } : undefined}
        >
          <Card
            member={m}
            index={i}
            active={active === m.id}
            dimmed={active !== null && active !== m.id}
            onSelect={() => setActive((a) => (a === m.id ? null : m.id))}
          />
        </li>
      ))}
    </ul>
  );
}

export function TeamHeading({ as: Tag = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <div className="max-w-[640px]">
      <p className="flex items-center gap-2 text-base font-bold text-ink/60">
        {v1TeamSection.eyebrow} <PlaceholderTag />
      </p>
      <Tag
        id="tim-naslov"
        className="mt-3 text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]"
      >
        {v1TeamSection.title}
      </Tag>
      <p className="mt-5 text-[1.125rem] leading-[1.6]">{v1TeamSection.text}</p>
    </div>
  );
}

export function TeamV1({ variant = "7" }: { variant?: TeamVariantId }) {
  const [count, setCount] = useState(STEP);
  const all = v1TeamSection.members;
  const done = count >= Math.min(LIMIT, all.length);

  return (
    <section
      id="tim"
      aria-labelledby="tim-naslov"
      className={
        variant === "5"
          ? "mx-2 mt-block scroll-mt-24 rounded-[40px] bg-cream py-20 sm:mx-3 lg:rounded-[64px] lg:py-28"
          : "scroll-mt-24 pt-block"
      }
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div data-reveal>
          <TeamHeading />
        </div>

        <div className="mt-heading">
          <TeamGrid
            variant={variant}
            members={all.slice(0, count)}
            animateFrom={count > STEP ? count - STEP : Infinity}
          />
        </div>

        <div className="mt-14 flex justify-center">
          {done ? (
            <Link href="/verzija-1/tim" className={btn("pink")}>
              <span>Pogledaj ceo tim</span>
              <ArrowIcon className="size-5" />
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => setCount((c) => c + STEP)}
              className={btn("pink", "cursor-pointer")}
            >
              <span>Vidi još</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
