"use client";

import { useState, type FormEvent } from "react";

import { ArrowIcon, CheckIcon } from "./ui";

/** Prijava na newsletter (za sada bez slanja - povezujemo sa servisom kasnije). */
export function NewsletterForm() {
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <p
        role="status"
        className="mt-8 inline-flex items-center gap-3 rounded-full bg-paper px-5 py-3 text-base font-bold"
      >
        <CheckIcon className="size-5 text-pink" strokeWidth={3} /> Hvala!
        Prijava je uspela.
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-8 flex max-w-[520px] flex-col gap-2 rounded-[28px] bg-paper p-2 sm:flex-row sm:rounded-full"
    >
      <label htmlFor="v1-newsletter" className="sr-only">
        Mejl adresa
      </label>
      <input
        id="v1-newsletter"
        type="email"
        required
        autoComplete="email"
        placeholder="vasa@adresa.rs"
        className="h-14 min-w-0 flex-1 rounded-full bg-transparent px-5 text-base outline-none placeholder:text-ink/40"
      />
      <button
        type="submit"
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-ink px-7 text-[1.125rem] font-bold text-paper transition-colors hover:bg-pink"
      >
        Prijavite se <ArrowIcon className="size-5" />
      </button>
    </form>
  );
}
