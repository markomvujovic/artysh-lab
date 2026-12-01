"use client";

import "lenis/dist/lenis.css";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const numberFormat = new Intl.NumberFormat("sr-Latn-RS");

/**
 * Lenis smooth scroll (pokreće ga GSAP ticker, pa su ScrollTrigger i scroll uvek usklađeni)
 * + globalne scroll animacije preko data atributa:
 *   data-reveal        element ulazi odozdo
 *   data-reveal-group  deca ulaze jedno za drugim
 *   data-count="600"   broj se odbrojava do vrednosti
 *   data-parallax="8"  slika se pomera unutar okvira dok se skroluje
 * Uz prefers-reduced-motion nema smooth scrolla ni animacija - sadržaj je odmah vidljiv.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lenisRef.current?.lenis?.destroy();
      return;
    }
    const update = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(update);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{ autoRaf: false, lerp: 0.11, anchors: { offset: -88 } }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}

function ScrollSync() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

/**
 * Scroll animacije za [data-*] elemente. Renderuje se na kraju stranice (ne u layoutu),
 * da bi se pokrenula tek kada je sadržaj stranice hidriran.
 */
export function ScrollEffects() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 28,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils
        .toArray<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          gsap.from(group.children, {
            autoAlpha: 0,
            y: 32,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const counter = { value: 0 };
        el.textContent = "0";
        gsap.to(counter, {
          value: end,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = numberFormat.format(Math.round(counter.value));
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 8;
        gsap.fromTo(
          el,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    });
  });

  return null;
}
