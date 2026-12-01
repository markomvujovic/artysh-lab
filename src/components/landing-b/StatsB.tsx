import { Container } from "@/components/ui/Container";
import { WaveDoodle } from "@/components/ui/doodles";
import { statsB } from "@/content/landing-b";

/** Dva ogromna broja kao tipografska kompozicija - bez ikonica i kartica. */
export function StatsB() {
  const [years, concerts] = statsB.items;

  return (
    <section aria-label="Brojke" className="pt-section">
      <Container>
        <p className="text-base font-bold tracking-[0.2em] text-pink uppercase">{statsB.eyebrow}</p>

        <div className="mt-6 grid gap-10 md:grid-cols-[auto_1fr_auto] md:items-end md:gap-12">
          <Stat value={years.value} label={years.label} />
          <WaveDoodle className="hidden w-full max-w-[220px] justify-self-center text-yellow md:block" />
          <Stat value={concerts.value} label={concerts.label} align="right" />
        </div>

        <p className="mt-10 border-t-2 border-ink/10 pt-6 text-lead md:text-right">{statsB.extra}</p>
      </Container>
    </section>
  );
}

function Stat({ value, label, align = "left" }: { value: string; label: string; align?: "left" | "right" }) {
  return (
    <div className={align === "right" ? "md:text-right" : ""}>
      <p className="text-numeral font-bold">
        {value.replace("+", "")}
        {value.endsWith("+") && <span className="text-pink">+</span>}
      </p>
      <p className={`mt-3 max-w-[260px] text-lead ${align === "right" ? "md:ml-auto" : ""}`}>{label}</p>
    </div>
  );
}
