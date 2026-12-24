"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useWedding, useWeddingSide } from "../WeddingContext";
import Temple from "../art/Temple";
import { Couple, Peacock } from "../art/Figures";
import { Diya, FlowerTree, Garland, GarlandBand } from "../art/Decor";

/** Absolutely-positioned depth layer. Outer node: scroll + pointer parallax. Inner node: intro animation. */
function Layer({
  depth,
  className = "",
  style,
  intro = "",
  children,
}: {
  depth: number;
  className?: string;
  style?: CSSProperties;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <div className={`hero-layer absolute ${className}`} data-depth={depth} style={style}>
      <div className={`h-full w-full ${intro}`}>{children}</div>
    </div>
  );
}

const trees = [
  { x: -6, b: 17, w: "min(34vw, 30svh, 260px)", v: "pink" as const, seed: 3 },
  { x: 9, b: 24, w: "min(22vw, 20svh, 180px)", v: "white" as const, seed: 7 },
  { x: 19, b: 27, w: "min(14vw, 14svh, 120px)", v: "mixed" as const, seed: 11 },
];

export default function Hero({ entered, onScrollCue }: { entered: boolean; onScrollCue: () => void }) {
  const wedding = useWedding();
  const side = useWeddingSide();
  const firstPerson = side === "groom" ? wedding.groom : wedding.bride;
  const secondPerson = side === "groom" ? wedding.bride : wedding.groom;
  const root = useRef<HTMLElement>(null);
  const intro = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      if (reduce) return;

      /* Intro: prepared now, played when the doors open */
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });
      tl.from(".h-sky", { scale: 1.25, duration: 2.4, ease: "power2.out" }, 0)
        .from(".h-sun", { opacity: 0, scale: 0.4, duration: 2 }, 0)
        .fromTo(".h-temple", { clipPath: "inset(100% 0% 0% 0%)", y: 80 }, { clipPath: "inset(0% 0% 0% 0%)", y: 0, duration: 2, ease: "expo.out" }, 0.15)
        .from(".h-mountain", { y: 60, opacity: 0, duration: 1.8 }, 0.1)
        .from(".h-tree", { y: 120, opacity: 0, duration: 1.4, stagger: 0.08, ease: "back.out(1.2)" }, 0.5)
        .from(".h-floor", { y: 60, opacity: 0, duration: 1.2 }, 0.4)
        .from(".h-diya", { scale: 0, opacity: 0, duration: 0.6, stagger: 0.06, ease: "back.out(2)" }, 1)
        .from(".h-peacock-l", { x: -120, opacity: 0, duration: 1.6 }, 0.8)
        .from(".h-peacock-r", { x: 120, opacity: 0, duration: 1.6 }, 0.8)
        .from(".h-couple", { y: 60, opacity: 0, scale: 0.9, duration: 1.6 }, 1)
        .from(".h-garland", { yPercent: -110, duration: 1.3, stagger: 0.06, ease: "back.out(1.3)" }, 0.6)
        .fromTo(".h-name", { clipPath: "inset(0% 100% 0% 0%)", opacity: 0 }, { clipPath: "inset(0% 0% 0% 0%)", opacity: 1, duration: 1.6, stagger: 0.35, ease: "power2.inOut" }, 0.9)
        .from(".h-amp", { scale: 0, rotate: -40, opacity: 0, duration: 0.8, ease: "back.out(2)" }, 1.5)
        .from(".h-cue", { opacity: 0, y: -10, duration: 0.8 }, 2.2);
      intro.current = tl;

      /* Scroll depth: far layers lag, near layers rush past */
      gsap.utils.toArray<HTMLElement>(".hero-layer").forEach((el) => {
        const d = parseFloat(el.dataset.depth || "0");
        gsap.to(el, {
          y: () => (1 - d) * window.innerHeight * 0.45,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true },
        });
      });
      gsap.to(".h-title", {
        y: () => window.innerHeight * 0.35,
        opacity: 0,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "60% top", scrub: true },
      });
      gsap.to(".h-temple-scale", {
        scale: 1.12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      /* Pointer depth on desktop */
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (pointer: fine)", () => {
        const layers = gsap.utils.toArray<HTMLElement>(".hero-layer").map((el) => ({
          d: parseFloat(el.dataset.depth || "0"),
          x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          layers.forEach((l) => l.x(nx * l.d * -40));
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: root },
  );

  useEffect(() => {
    if (entered) {
      intro.current?.play();
      ScrollTrigger.refresh();
    }
  }, [entered]);

  return (
    <section ref={root} id="home" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden" aria-label={`${wedding.bride.name} and ${wedding.groom.name}`}>
      {/* Sky */}
      <Layer depth={0} className="inset-0" intro="h-sky">
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #f7dca8 0%, #fdebc9 28%, #fff6e4 52%, #fde3b6 72%, #f3cf96 100%)" }} />
        <div className="h-sun absolute top-[50%] left-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,251,232,1) 0%, rgba(255,226,160,.75) 30%, rgba(255,200,120,0) 70%)" }} />
        <div className="absolute inset-x-0 top-[10%] h-[80%]">
          <div className="light-rays opacity-70" />
        </div>
      </Layer>

      {/* Clouds */}
      <Layer depth={0.1} className="inset-x-0 top-[18%] h-[40%]">
        {[
          { t: "4%", w: "46vw", h: "11vh", d: 95, delay: -20 },
          { t: "22%", w: "34vw", h: "8vh", d: 120, delay: -70 },
          { t: "40%", w: "56vw", h: "13vh", d: 140, delay: -40 },
          { t: "10%", w: "28vw", h: "7vh", d: 80, delay: -55 },
          { t: "55%", w: "40vw", h: "9vh", d: 110, delay: -90 },
        ].map((c, i) => (
          <div key={i} className="cloud opacity-90" style={{ top: c.t, width: c.w, height: c.h, animationDuration: `${c.d}s`, animationDelay: `${c.delay}s` }} />
        ))}
      </Layer>

      {/* Distant hills */}
      <Layer depth={0.15} className="inset-x-0 bottom-[26%] h-[22%]" intro="h-mountain">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <path d="M0 200V120l120-50 110 40 140-80 130 70 120-40 150 60 140-90 130 70 160-30v130z" fill="#e8cfae" opacity=".65" />
          <path d="M0 200v-50l160-40 140 40 160-30 180 40 140-50 160 40 140-30 120 20v60z" fill="#dcc09a" opacity=".7" />
        </svg>
      </Layer>

      {/* Temple */}
      <Layer
        depth={0.35}
        className="left-1/2 bottom-[21%] -translate-x-1/2"
        style={{ width: "min(94vw, 50svh, 760px)" }}
        intro="h-temple"
      >
        <div className="h-temple-scale relative origin-bottom">
          <div className="pointer-events-none absolute -inset-[15%] rounded-full" style={{ background: "radial-gradient(circle at 50% 55%, rgba(255,240,200,.9), transparent 60%)" }} />
          <Temple className="relative h-auto w-full drop-shadow-[0_20px_30px_rgba(130,80,40,.25)]" />
        </div>
      </Layer>

      {/* Garden floor + walkway */}
      <Layer depth={0.6} className="inset-x-0 bottom-0 h-[22%]" intro="h-floor">
        <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="h-full w-full" aria-hidden>
          <defs>
            <linearGradient id="g-hero-lawn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a9b97a" />
              <stop offset="1" stopColor="#6f8f5a" />
            </linearGradient>
            <linearGradient id="g-walk" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f6e3c4" />
              <stop offset="1" stopColor="#fff6e6" />
            </linearGradient>
          </defs>
          <rect width="1000" height="200" fill="url(#g-hero-lawn)" />
          <path d="M385 0h230l300 200H85z" fill="url(#g-walk)" />
          <path d="M385 0L85 200M615 0l300 200" stroke="#d9ad78" strokeWidth="6" />
          <path d="M500 0v200" stroke="#ead2ac" strokeWidth="3" strokeDasharray="14 12" />
          {[40, 90, 150].map((y, i) => (
            <path key={y} d={`M${385 - y * 1.5} ${y}H${615 + y * 1.5}`} stroke="#ecd6b3" strokeWidth={1 + i} opacity=".7" />
          ))}
        </svg>
      </Layer>

      {/* Flower trees, left & right */}
      {trees.map((t, i) => (
        <Layer key={`l${i}`} depth={0.5 + i * 0.05} className="h-tree-wrap" style={{ left: `${t.x}%`, bottom: `${t.b}%`, width: t.w }} intro="h-tree">
          <FlowerTree variant={t.v} seed={t.seed} className="h-auto w-full" />
        </Layer>
      ))}
      {trees.map((t, i) => (
        <Layer key={`r${i}`} depth={0.5 + i * 0.05} style={{ right: `${t.x}%`, bottom: `${t.b}%`, width: t.w }} intro="h-tree">
          <FlowerTree variant={t.v} seed={t.seed + 20} className="h-auto w-full" />
        </Layer>
      ))}

      {/* Diyas along the walkway */}
      {Array.from({ length: 4 }).map((_, i) => {
        const t = i / 3;
        const size = `calc(${22 + t * 26}px + 1vw)`;
        return (
          <div key={i}>
            <Layer depth={0.7} style={{ left: `${36 - t * 25}%`, bottom: `${19 - t * 15}%`, width: size }} intro="h-diya">
              <Diya className="h-auto w-full" delay={i * 0.3} />
            </Layer>
            <Layer depth={0.7} style={{ right: `${36 - t * 25}%`, bottom: `${19 - t * 15}%`, width: size }} intro="h-diya">
              <Diya className="h-auto w-full" delay={i * 0.3 + 0.15} />
            </Layer>
          </div>
        );
      })}

      {/* The couple */}
      <Layer depth={0.8} className="left-1/2 bottom-[8%] -translate-x-1/2" style={{ width: "min(30vw, 19svh, 190px)" }} intro="h-couple">
        <Couple className="h-auto w-full drop-shadow-[0_12px_14px_rgba(80,40,20,.25)]" />
      </Layer>

      {/* Peacocks */}
      <Layer depth={0.9} className="-left-[3%] bottom-[1%]" style={{ width: "min(34vw, 32svh, 320px)" }} intro="h-peacock-l">
        <Peacock className="h-auto w-full" />
      </Layer>
      <Layer depth={0.9} className="-right-[3%] bottom-[1%]" style={{ width: "min(34vw, 32svh, 320px)" }} intro="h-peacock-r">
        <Peacock flip className="h-auto w-full" />
      </Layer>

      {/* Garlands & bells framing the top */}
      <Layer depth={1} className="inset-x-0 top-0" intro="h-garland">
        <GarlandBand height={88} count={16} />
      </Layer>
      <Layer depth={1} className="inset-x-0 top-0" intro="h-garland">
        <div className="flex items-start justify-between px-[2vw]">
        <div className="flex items-start gap-[2vw]">
          <Garland count={14} className="w-6 sm:w-8" />
          <Garland count={10} className="w-5 sm:w-7" delay={0.4} />
          <Garland count={6} className="w-5 sm:w-6" delay={0.8} />
        </div>
        <div className="flex items-start gap-[2vw]">
          <Garland count={6} className="w-5 sm:w-6" delay={0.6} />
          <Garland count={10} className="w-5 sm:w-7" delay={0.2} />
          <Garland count={14} className="w-6 sm:w-8" delay={1} />
        </div>
        </div>
      </Layer>

      {/* Names — clean, sharp display with Cinzel and high-contrast backdrop */}
      <div className="h-title hero-title pointer-events-none absolute inset-x-0 z-10 flex flex-col items-center px-4 text-center">
        <h2 className="hero-names flex flex-col items-center gap-2 leading-[1.05]">
          <span
            className="h-name rounded-full border border-[#d6ae69]/65 bg-[#fff8ec]/88 px-6 py-2 font-royal font-semibold tracking-[0.14em] text-[#4d0f20] uppercase shadow-[0_10px_32px_-12px_rgba(77,15,32,0.35)] backdrop-blur-md"
          >
            {firstPerson.name}
          </span>
          <span
            className="h-amp flex h-10 w-10 items-center justify-center rounded-full border border-[#d6ae69]/55 bg-[#fff8ec]/85 font-serif text-[clamp(1.25rem,3.5vw,1.8rem)] font-medium text-[#8a5a18] italic shadow-[0_6px_18px_-8px_rgba(77,15,32,0.28)] backdrop-blur-md"
          >
            &amp;
          </span>
          <span
            className="h-name rounded-full border border-[#d6ae69]/65 bg-[#fff8ec]/88 px-6 py-2 font-royal font-semibold tracking-[0.14em] text-[#4d0f20] uppercase shadow-[0_10px_32px_-12px_rgba(77,15,32,0.35)] backdrop-blur-md"
          >
            {secondPerson.name}
          </span>
        </h2>
      </div>

      {/* Scroll cue */}
      <button
        type="button"
        onClick={onScrollCue}
        className="h-cue absolute bottom-[0.8svh] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 text-[#5a1a2b]"
        aria-label="Scroll to the invitation"
      >
        <span className="eyebrow text-[0.6rem]">Scroll</span>
        <span className="relative block h-8 w-px overflow-hidden bg-[#d6ae69]/40">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[#812e42]" style={{ animation: "scroll-cue 1.6s ease-in-out infinite" }} />
        </span>
      </button>

      {/* soft fade into the next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-10" style={{ background: "linear-gradient(transparent, rgba(255,248,236,.6))" }} />
    </section>
  );
}
