import { Container } from "@/components/ui/Container";
import { FaqAccordion, type FaqItem } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <section id="faq" className="scroll-mt-8 pt-section">
      <Container>
        <SectionHeading>Često postavljana pitanja</SectionHeading>
      </Container>

      <Container size="narrow" className="mt-heading">
        <FaqAccordion items={items} />
      </Container>
    </section>
  );
}
