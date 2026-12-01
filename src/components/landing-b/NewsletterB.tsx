"use client";

import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NoteDoodle, SparkleDoodle } from "@/components/ui/doodles";
import { newsletterB } from "@/content/landing-b";

import { StaffLines } from "./decor";

/** Prijava na newsletter: roze traka preko cele širine, notno crtovlje u pozadini, centriran sadržaj. */
export function NewsletterB() {
  const [sent, setSent] = useState(false);

  return (
    <section id="newsletter" className="mt-section scroll-mt-8 overflow-hidden bg-pink py-section text-paper">
      <div className="relative">
        <StaffLines className="pointer-events-none absolute inset-x-0 -bottom-24 h-24 w-full text-paper/20" />

        <Container className="relative text-center">
          <SparkleDoodle className="absolute top-0 left-[8%] hidden size-10 text-yellow md:block" />
          <NoteDoodle className="absolute right-[10%] bottom-0 hidden h-14 rotate-12 text-yellow md:block" />

          <h2 className="mx-auto max-w-[760px] text-h2 leading-[1.1] font-bold">{newsletterB.title}</h2>
          <p className="mx-auto mt-6 max-w-[520px] text-lead leading-[1.45] text-paper/85">{newsletterB.text}</p>

          {sent ? (
            <p role="status" className="mx-auto mt-10 w-fit rounded-full bg-paper px-6 py-4 text-base font-bold text-ink">
              {newsletterB.success}
            </p>
          ) : (
            /* Slanje povezujemo sa servisom za newsletter (npr. Mailchimp, Brevo) */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="mx-auto mt-10 flex max-w-[520px] flex-col gap-3 sm:flex-row sm:rounded-full sm:bg-paper sm:p-2"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email adresa
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                autoComplete="email"
                placeholder={newsletterB.placeholder}
                className="h-14 min-w-0 flex-1 rounded-full bg-paper px-6 text-base text-ink outline-none placeholder:text-ink/40 focus-visible:ring-2 focus-visible:ring-ink sm:h-auto sm:bg-transparent"
              />
              <Button type="submit">{newsletterB.submit}</Button>
            </form>
          )}
        </Container>
      </div>
    </section>
  );
}
