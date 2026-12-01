"use client";

import gsap from "gsap";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

import { ReservationProvider } from "@/components/v1/reservation-context";
import {
  gridSections,
  type GridSection,
  type GridSectionId,
} from "@/content/mreza";

import { GridNav } from "./GridNav";

/** Razmak između pločica (u pikselima sveta, pre skaliranja) */
const GAP = 56;
/** Koliko je „kamera“ udaljena u prikazu mape (1 = pločica preko celog ekrana) */
const OVERVIEW = 0.6;
/** Početni zum pri učitavanju - odatle se kamera blago primiče do mape */
const INTRO_START = 0.5;
/** Koliko se mapa vidi pre automatskog zumiranja na hero (sekunde) */
const INTRO_HOLD = 1.6;

export type Mode = "intro" | "moving" | "focused" | "overview";

type GoOptions = {
  push?: boolean;
  focusId?: string;
  /** Samo klizanje do susedne pločice, bez odmicanja kamere (prelaz na skrol) */
  slide?: boolean;
};

type GridContextValue = {
  active: GridSectionId;
  mode: Mode;
  go: (id: GridSectionId, options?: GoOptions) => void;
  overview: () => void;
};

const GridContext = createContext<GridContextValue | null>(null);

export function useGrid() {
  const ctx = useContext(GridContext);
  if (!ctx) throw new Error("useGrid mora biti unutar GridSite");
  return ctx;
}

const byId = (id: string) => gridSections.find((s) => s.id === id);
const idFromHash = () => byId(window.location.hash.slice(1))?.id;

/**
 * Početna kao mapa: 9 pločica veličine ekrana u mreži 3×3, a „kamera“ (transform na svetu)
 * se odmiče, prelazi na drugu pločicu i primiče se. Svaka pločica skroluje sama za sebe.
 */
export function GridSite({
  tiles,
}: {
  tiles: Record<GridSectionId, ReactNode>;
}) {
  const world = useRef<HTMLDivElement>(null);
  const size = useRef({ w: 0, h: 0 });
  // Tačka sveta u centru ekrana (x, y), zum (s) i zaobljenost pločica (r: 0-1)
  const cam = useRef({ x: 0, y: 0, s: INTRO_START, r: 1 });
  const tl = useRef<gsap.core.Animation | null>(null);
  const [active, setActive] = useState<GridSectionId>("hero");
  const [mode, setMode] = useState<Mode>("intro");
  const activeRef = useRef(active);

  const center = useCallback((s: GridSection) => {
    const { w, h } = size.current;
    return {
      x: s.col * (w + GAP) + w / 2,
      y: s.row * (h + GAP) + h / 2,
    };
  }, []);

  const render = useCallback((moving: boolean) => {
    const el = world.current;
    if (!el) return;
    const { w, h } = size.current;
    const { x, y, s, r } = cam.current;
    const tx = w / 2 - s * x;
    const ty = h / 2 - s * y;
    el.style.transform = moving
      ? `translate3d(${tx}px, ${ty}px, 0) scale(${s})`
      : `translate(${Math.round(tx)}px, ${Math.round(ty)}px) scale(${s})`;
    el.style.willChange = moving ? "transform" : "";
    el.style.setProperty("--tile-r", `${r * 40}px`);
  }, []);

  const reduced = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const arrive = useCallback((id: GridSectionId, focusId?: string) => {
    setMode("focused");
    const target = focusId
      ? document.getElementById(focusId)
      : document.getElementById(`tile-${id}`);
    target?.focus({ preventScroll: true });
  }, []);

  const go = useCallback(
    (
      id: GridSectionId,
      { push = true, focusId, slide = false }: GoOptions = {},
    ) => {
      const to = byId(id);
      if (!to) return;
      const from = byId(activeRef.current)!;
      tl.current?.kill();

      if (push) {
        const url = id === "hero" ? window.location.pathname : `#${id}`;
        if (url !== window.location.pathname + window.location.hash)
          window.history.pushState(null, "", url);
      }

      activeRef.current = id;
      setActive(id);
      setMode("moving");

      // Nova pločica uvek kreće od vrha
      document.getElementById(`tile-${id}`)?.scrollTo({ top: 0 });

      const c = center(to);
      if (reduced()) {
        Object.assign(cam.current, { ...c, s: 1, r: 0 });
        render(false);
        arrive(id, focusId);
        return;
      }

      const distance = Math.max(
        Math.abs(to.col - from.col),
        Math.abs(to.row - from.row),
      );
      // Dalji skok (preko hero-a) = kamera se odmakne malo više
      const far = distance > 1 ? 0.44 : OVERVIEW;
      const done = () => {
        render(false);
        arrive(id, focusId);
      };

      // Skrol: kamera ostaje blizu i samo klizi (uglovi se usput blago zaoble)
      if (slide && cam.current.s > 0.99) {
        tl.current = gsap
          .timeline({ onUpdate: () => render(true), onComplete: done })
          .to(cam.current, {
            x: c.x,
            y: c.y,
            duration: 0.85,
            ease: "power3.inOut",
          })
          .to(
            cam.current,
            {
              r: 0.6,
              duration: 0.3,
              ease: "power1.out",
              yoyo: true,
              repeat: 1,
            },
            0.12,
          );
        return;
      }

      const t = gsap.timeline({
        onUpdate: () => render(true),
        onComplete: done,
      });
      if (cam.current.s > far + 0.01) {
        t.to(cam.current, {
          s: far,
          r: 1,
          duration: 0.55,
          ease: "power2.inOut",
        });
      }
      const sameSpot =
        Math.abs(cam.current.x - c.x) < 1 && Math.abs(cam.current.y - c.y) < 1;
      if (!sameSpot) {
        t.to(
          cam.current,
          {
            x: c.x,
            y: c.y,
            duration: 0.65 + 0.15 * Math.max(0, distance - 1),
            ease: "power3.inOut",
          },
          t.duration() ? ">-0.12" : 0,
        );
      }
      t.to(
        cam.current,
        { s: 1, r: 0, duration: 0.6, ease: "power2.inOut" },
        t.duration() ? ">-0.12" : 0,
      );
      tl.current = t;
    },
    [arrive, center, render],
  );

  const overview = useCallback(() => {
    tl.current?.kill();
    setMode("overview");
    const c = center(byId(activeRef.current)!);
    if (reduced()) {
      Object.assign(cam.current, { ...c, s: OVERVIEW, r: 1 });
      render(false);
      return;
    }
    tl.current = gsap.to(cam.current, {
      ...c,
      s: OVERVIEW,
      r: 1,
      duration: 0.7,
      ease: "power2.inOut",
      onUpdate: () => render(true),
      onComplete: () => render(false),
    });
  }, [center, render]);

  // Merenje, uvod i praćenje veličine ekrana
  useEffect(() => {
    const measure = () => {
      size.current = { w: window.innerWidth, h: window.innerHeight };
      world.current?.style.setProperty("--w", `${size.current.w}px`);
      world.current?.style.setProperty("--h", `${size.current.h}px`);
    };
    measure();

    const hero = byId("hero")!;
    const target = idFromHash() ?? "hero";
    Object.assign(cam.current, center(hero));

    if (reduced()) {
      // Bez animacija: odmah na hero (ili sekciju iz linka), u sledećem frejmu
      tl.current = gsap.delayedCall(0, () => go(target, { push: false }));
    } else {
      render(true);
      // Blago primicanje do mape (kao „učitavanje“), pa zum na hero ili sekciju iz linka
      tl.current = gsap
        .timeline({ onUpdate: () => render(true) })
        .to(cam.current, {
          s: OVERVIEW,
          duration: 1.1,
          ease: "power2.out",
        })
        .call(() => go(target, { push: false }), [], INTRO_HOLD);
    }

    const onResize = () => {
      measure();
      tl.current?.progress(1);
      const c = center(byId(activeRef.current)!);
      Object.assign(cam.current, c);
      render(false);
    };
    const onPop = () => go(idFromHash() ?? "hero", { push: false });
    window.addEventListener("resize", onResize);
    window.addEventListener("popstate", onPop);
    return () => {
      tl.current?.kill();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("popstate", onPop);
    };
  }, [center, go, render]);

  // Esc = prikaz mape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mode === "focused") overview();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, overview]);

  // Skrol (točkić/trackpad) i prevlačenje prstom: kada je sekcija proskrolovana do kraja,
  // novi pokret u istom smeru vodi na sledeću (dole) ili prethodnu (gore) sekciju u krugu.
  useEffect(() => {
    if (mode !== "focused") return;
    const tile = () => document.getElementById(`tile-${activeRef.current}`);
    const atEdge = (dir: number) => {
      const el = tile();
      if (!el) return false;
      return dir > 0
        ? el.scrollTop + el.clientHeight >= el.scrollHeight - 2
        : el.scrollTop <= 1;
    };
    const step = (dir: number) => {
      const i = gridSections.findIndex((s) => s.id === activeRef.current);
      const n = gridSections.length;
      go(gridSections[(i + dir + n) % n].id, { slide: true });
    };

    // Pokret (gesture) = niz wheel događaja bez pauze duže od 200ms.
    // Računa se samo pokret koji je počeo dok je sekcija već bila na ivici,
    // da inercija skrolovanja kroz sadržaj ne preskoči sekciju slučajno.
    // Inercija pokreta koji je doveo do ove sekcije se ne računa (počinje „razoružano“)
    let lastEvent = performance.now();
    let armed = false;
    let sum = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const now = performance.now();
      const dir = Math.sign(e.deltaY);
      if (!dir) return;
      if (now - lastEvent > 200) {
        armed = atEdge(dir);
        sum = 0;
      }
      lastEvent = now;
      if (!armed || !atEdge(dir)) return;
      sum += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
      if (sum > 60) {
        armed = false;
        step(dir);
      }
    };

    let touchY = 0;
    let touchEdge = { up: false, down: false };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
      touchEdge = { up: atEdge(-1), down: atEdge(1) };
    };
    const onTouchEnd = (e: TouchEvent) => {
      const dy = touchY - e.changedTouches[0].clientY;
      if (Math.abs(dy) < 70) return;
      if (dy > 0 && touchEdge.down) step(1);
      else if (dy < 0 && touchEdge.up) step(-1);
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [mode, go]);

  const reserve = useCallback(
    () => go("rezervacija", { focusId: "v1-first-name" }),
    [go],
  );

  const map = mode === "intro" || mode === "overview";

  // Pre merenja (server) svet je već u početnom položaju, da nema skoka pri učitavanju
  const initial: CSSProperties = {
    ["--w" as string]: "100vw",
    ["--h" as string]: "100svh",
    ["--g" as string]: `${GAP}px`,
    ["--tile-r" as string]: "40px",
    transformOrigin: "0 0",
    transform: `translate(calc(50vw - ${INTRO_START} * (150vw + ${GAP}px)), calc(50svh - ${INTRO_START} * (150svh + ${GAP}px))) scale(${INTRO_START})`,
  };

  return (
    <GridContext value={{ active, mode, go, overview }}>
      <ReservationProvider onReserve={reserve}>
        <div className="fixed inset-0 overflow-clip bg-yellow">
          <div ref={world} className="absolute top-0 left-0" style={initial}>
            {gridSections.map((s) => {
              const isActive = s.id === active;
              return (
                <div
                  key={s.id}
                  className={`absolute overflow-hidden ${s.bg}`}
                  style={{
                    left: `calc(${s.col} * (var(--w) + var(--g)))`,
                    top: `calc(${s.row} * (var(--h) + var(--g)))`,
                    width: "var(--w)",
                    height: "var(--h)",
                    borderRadius: "var(--tile-r)",
                  }}
                >
                  <section
                    id={`tile-${s.id}`}
                    tabIndex={-1}
                    aria-label={s.label}
                    inert={map || !isActive}
                    className="h-full overflow-y-auto overscroll-contain outline-none"
                  >
                    {tiles[s.id]}
                  </section>

                  {/* U prikazu mape cela pločica je dugme */}
                  {map && (
                    <button
                      type="button"
                      onClick={() => go(s.id)}
                      aria-label={`Otvorite: ${s.label}`}
                      className="group absolute inset-0 grid cursor-pointer place-items-center transition-colors hover:bg-ink/5"
                    >
                      <span className="translate-y-3 rounded-full bg-paper px-10 py-5 text-[2.5rem] font-bold opacity-0 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.4)] transition-[opacity,translate] duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        {s.label}
                      </span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <GridNav />
      </ReservationProvider>
    </GridContext>
  );
}
