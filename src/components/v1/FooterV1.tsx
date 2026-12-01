import Image from "next/image";

import {
  FacebookIcon,
  InstagramIcon,
  YoutubeIcon,
} from "@/components/ui/icons";
import { v1Nav } from "@/content/v1";

const socials = [
  { label: "Instagram", Icon: InstagramIcon },
  { label: "Facebook", Icon: FacebookIcon },
  { label: "YouTube", Icon: YoutubeIcon },
];

export function FooterV1() {
  return (
    <footer className="mt-section rounded-t-[40px] bg-cream lg:rounded-t-[64px]">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-4 py-16 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image
            src="/icons/logo.svg"
            alt="ArtyshLab"
            width={50}
            height={55}
            className="rounded-xl bg-paper p-1.5"
          />
          <p className="mt-5 max-w-[320px] text-base leading-[1.6] text-ink/70">
            Interaktivni koncerti za bebe, decu i njihove roditelje. Beograd i
            drugi gradovi.
          </p>
        </div>

        <nav aria-label="Podnožje">
          <p className="text-base font-bold text-ink/60">Sajt</p>
          <ul className="mt-4 space-y-2.5">
            {[...v1Nav, { label: "Rezervacija", href: "#rezervacija" }].map(
              (l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-base hover:text-pink"
                  >
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div>
          <p className="text-base font-bold text-ink/60">Pratite nas</p>
          {/* PLACEHOLDER linkovi - dodajemo kada stignu */}
          <ul className="mt-4 flex gap-2">
            {socials.map(({ label, Icon }) => (
              <li key={label}>
                <a
                  href="#"
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-full bg-paper transition-colors hover:bg-pink hover:text-paper"
                >
                  <Icon className="size-5" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-base text-ink/70">info@artyshlab.rs</p>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4 px-4 py-6 text-[0.875rem] text-ink/60 sm:px-6">
          <p>© 2026 ArtyshLab</p>
          <p>Srpski · English (uskoro)</p>
        </div>
      </div>
    </footer>
  );
}
