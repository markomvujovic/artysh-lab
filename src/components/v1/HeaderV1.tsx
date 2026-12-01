"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { v1Nav } from "@/content/v1";


/** Lepljiva navigacija u obliku „pilule“; posle prvog skrola dobija belu pozadinu i senku. */
export function HeaderV1() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 px-2 pt-3 sm:px-3">
      <div
        className={`mx-auto flex max-w-[1240px] items-center justify-between gap-4 rounded-full py-2 pr-2 pl-5 transition-[background-color,box-shadow] duration-300 ${
          scrolled || open
            ? "bg-paper/90 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        <Link
          href="/verzija-1"
          aria-label="ArtyshLab - početna"
          className="shrink-0"
        >
          <Image
            src="/icons/logo.svg"
            alt="ArtyshLab"
            width={38}
            height={42}
            priority
          />
        </Link>

        <nav aria-label="Glavna navigacija" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {v1Nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2.5 text-base font-bold transition-colors hover:bg-ink/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div
            className="hidden items-center rounded-full bg-ink/5 p-1 text-[0.875rem] font-bold sm:flex"
            aria-label="Jezik"
          >
            <span
              className="rounded-full bg-paper px-3 py-1.5 shadow-sm"
              aria-current="true"
            >
              SR
            </span>
            <span
              className="px-3 py-1.5 opacity-50"
              title="Engleska verzija uskoro"
            >
              EN
            </span>
          </div>
          <a
            href="#rezervacija"
            className="inline-flex h-12 items-center rounded-full border-2 border-pink bg-paper px-5 text-base font-bold text-pink transition-colors duration-300 hover:bg-pink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink sm:px-6"
          >
            Rezervišite
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="v1-mobile-nav"
            aria-label={open ? "Zatvorite meni" : "Otvorite meni"}
            onClick={() => setOpen((v) => !v)}
            className="grid size-12 place-items-center rounded-full bg-ink text-paper lg:hidden"
          >
            <span className="relative block h-3 w-5" aria-hidden>
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-[top,rotate] duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-[top,rotate] duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobilni meni */}
      <div
        id="v1-mobile-nav"
        inert={!open}
        className={`mx-auto mt-2 max-w-[1240px] overflow-hidden rounded-[28px] bg-paper shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] transition-[opacity,translate] duration-300 lg:hidden ${
          open
            ? "translate-y-0 opacity-100"
            : "pointer-events-none absolute inset-x-2 -translate-y-2 opacity-0"
        }`}
      >
        <ul className="p-3">
          {v1Nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3.5 text-lead font-bold hover:bg-ink/5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
