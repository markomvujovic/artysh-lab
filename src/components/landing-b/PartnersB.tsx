import { BlobPhoto } from "@/components/ui/BlobPhoto";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { collaborations } from "@/content/landing";
import { partnersB } from "@/content/landing-b";

/** Saradnje: tamna sekcija - poruka i fotografija levo, numerisani tipovi partnera desno, mesta za logotipe ispod. */
export function PartnersB() {
  return (
    <section id="saradnje" className="mt-section scroll-mt-8 bg-ink py-section text-paper">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-base font-bold tracking-[0.2em] text-yellow uppercase">Saradnje</p>
            <h2 className="mt-4 text-h2 leading-[1.1] font-bold">{partnersB.title}</h2>
            <p className="mt-6 max-w-[460px] text-lead leading-[1.45] text-paper/75">{partnersB.text}</p>
            <ButtonLink href="#newsletter" className="mt-10">
              Pozovite nas
            </ButtonLink>

            <BlobPhoto
              src={collaborations.image}
              crop={collaborations.imageCrop}
              alt="Roditelji i deca na koncertu sede na šarenoj podlozi"
              shape="wide"
              shadow="bg-yellow"
              sizes="(min-width: 1024px) 480px, 90vw"
              className="mt-14 w-full max-w-[480px]"
            />
          </div>

          <ol className="grid gap-px self-start overflow-hidden rounded-[32px] bg-paper/15 sm:grid-cols-2">
            {partnersB.types.map((type, i) => (
              <li key={type.title} className="bg-ink p-7 sm:min-h-[220px]">
                <span className="block text-lead font-bold text-pink">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 text-[clamp(1.5rem,2.2vw,2rem)] leading-tight font-bold">{type.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-paper/70">{type.text}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* Mesta za logotipe partnera (ubacujemo kad stignu) */}
        <ul aria-label="Partneri" className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {Array.from({ length: partnersB.logosPlaceholder }, (_, i) => (
            <li
              key={i}
              className="grid h-20 place-items-center rounded-2xl border-2 border-dashed border-paper/20 text-base text-paper/40"
            >
              Logo partnera
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
