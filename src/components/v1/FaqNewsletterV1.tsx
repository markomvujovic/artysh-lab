import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { v1Faq } from "@/content/v1";

import { NewsletterForm } from "./NewsletterForm";
import { MailIcon, PlaceholderTag } from "./ui";

export function FaqV1() {
  return (
    <section id="pitanja" className="scroll-mt-24 pt-section">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            Česta pitanja
          </h2>
          <p className="mt-5 max-w-[360px] text-[1.125rem] leading-[1.6]">
            Niste našli odgovor? Pišite nam.
          </p>
          <a
            href="mailto:info@artyshlab.rs"
            className="mt-6 inline-flex items-center gap-2 text-[1.125rem] font-bold underline decoration-pink decoration-2 underline-offset-[6px]"
          >
            <MailIcon className="size-5" /> info@artyshlab.rs
          </a>
          <PlaceholderTag className="ml-2" />
        </div>
        <div data-reveal>
          <FaqAccordion items={v1Faq} />
        </div>
      </div>
    </section>
  );
}

export function NewsletterV1() {
  return (
    <section id="newsletter" className="scroll-mt-24 px-2 pt-section sm:px-3">
      <div
        data-reveal
        className="relative mx-auto max-w-[1240px] overflow-hidden rounded-[40px] bg-yellow px-6 py-14 sm:px-12 lg:rounded-[56px] lg:py-20"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-pink"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-28 -bottom-10 size-32 rounded-full border-4 border-dashed border-ink/20"
        />

        <div className="relative max-w-[620px]">
          <h2 className="text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-bold tracking-[-0.02em]">
            Novi termini, pravo u inbox
          </h2>
          <p className="mt-5 max-w-[480px] text-[1.125rem] leading-[1.6]">
            Javljamo kada objavimo nove koncerte i šaljemo sadržaj za roditelje
            o muzici i razvoju.
          </p>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
