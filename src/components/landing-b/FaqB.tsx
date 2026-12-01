import { Container } from "@/components/ui/Container";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { DoubleNoteDoodle } from "@/components/ui/doodles";
import { faqB } from "@/content/landing-b";

/** FAQ: naslov i kontakt kartica levo (lepe se pri skrolovanju), pitanja desno. */
export function FaqB({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className="scroll-mt-8 pt-section">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-10 lg:self-start">
          <h2 className="text-h2 leading-[1.1] font-bold">{faqB.title}</h2>
          <p className="mt-6 max-w-[380px] text-lead leading-[1.45] opacity-70">{faqB.text}</p>

          <div className="relative mt-10 max-w-[380px] overflow-hidden rounded-[28px] bg-pink-soft p-7">
            <DoubleNoteDoodle className="absolute -right-2 -bottom-3 h-20 rotate-12 text-pink/25" />
            <p className="text-lead font-bold">Niste našli odgovor?</p>
            <p className="mt-2 text-base opacity-70">Pišite nam na Instagramu ili Facebooku - rado ćemo odgovoriti.</p>
            <a href="#" className="mt-5 inline-flex font-bold underline decoration-pink decoration-2 underline-offset-4">
              Pošaljite poruku →
            </a>
          </div>
        </div>

        <FaqAccordion items={items} />
      </Container>
    </section>
  );
}
