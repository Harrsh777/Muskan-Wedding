"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useWedding, useWeddingSide } from "../WeddingContext";
import Temple from "../art/Temple";
import { Diya, GarlandBand, Mandala } from "../art/Decor";
import RevealText from "../ui/RevealText";

export default function Finale() {
  const wedding = useWedding();
  const side = useWeddingSide();
  const firstName = side === "groom" ? wedding.groom.name : wedding.bride.name;
  const secondName = side === "groom" ? wedding.bride.name : wedding.groom.name;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const heart = root.current?.querySelector<SVGPathElement>(".fn-heart");
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 60%", once: true } });
      tl.from(".fn-temple", { y: 120, opacity: 0, duration: 1.8, ease: "power3.out" }, 0)
        .from(".fn-diya", { y: 30, opacity: 0, scale: 0.5, duration: 0.7, stagger: 0.07, ease: "back.out(2)" }, 0.4)
        .from(".fn-name", { opacity: 0, scale: 0.9, duration: 1.3, ease: "expo.out" }, 0.8);
      if (heart) {
        const len = heart.getTotalLength();
        gsap.set(heart, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
        tl.to(heart, { strokeDashoffset: 0, duration: 2, ease: "power2.inOut" }, 1)
          .to(heart, { fillOpacity: 1, duration: 0.8 }, 2.6)
          .from(".fn-bloom", { scale: 0, rotate: -90, opacity: 0, duration: 0.6, stagger: 0.05, ease: "back.out(2.4)" }, 2.4)
          .to(".fn-heart-wrap", { scale: 1.08, duration: 0.5, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 60%" }, 3.4);
      }
    },
    { scope: root },
  );

  const blooms = Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    return { x: Math.round((60 + Math.cos(a) * 54) * 100) / 100, y: Math.round((58 + Math.sin(a) * 50) * 100) / 100, id: i % 3 === 0 ? "#s-marigold-o" : i % 3 === 1 ? "#s-rose" : "#s-jasmine" };
  });

  return (
    <section
      id="finale"
      ref={root}
      className="relative overflow-hidden pt-16"
      style={{ background: "linear-gradient(180deg, transparent 0%, #fdeccc 35%, #f6d29a 75%, #ebb877 100%)" }}
      aria-label="Closing"
    >
      <GarlandBand height={80} count={18} />
      <Mandala className="spin-slower pointer-events-none absolute top-24 left-1/2 w-[min(120vw,900px)] -translate-x-1/2 opacity-25" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-10 text-center">
        <RevealText
          as="p"
          text={wedding.copy.finaleQuote}
          className="font-serif text-[clamp(1.6rem,4.8vw,2.6rem)] leading-snug text-[#5a1a2b] italic"
          stagger={0.08}
        />

        <div className="fn-heart-wrap mx-auto mt-10 w-36 sm:w-44">
          <svg viewBox="0 0 120 120" className="h-auto w-full overflow-visible" aria-hidden>
            {blooms.map((b, i) => (
              <use key={i} className="fn-bloom" href={b.id} x={b.x - 7} y={b.y - 7} width="14" height="14" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
            ))}
            <path
              className="fn-heart"
              d="M60 96C30 76 22 60 22 46c0-11 8-19 18-19 8 0 15 5 20 12 5-7 12-12 20-12 10 0 18 8 18 19 0 14-8 30-38 50z"
              fill="url(#g-red)"
              stroke="#d6ae69"
              strokeWidth="2.4"
            />
            <path d="M44 44c2-5 6-8 11-8" stroke="#ffd4dc" strokeWidth="2" fill="none" strokeLinecap="round" opacity=".7" />
          </svg>
        </div>

        <h2 className="fn-name mt-8 flex flex-col items-center justify-center gap-y-1 font-serif text-[clamp(2.6rem,8vw,5rem)] font-medium italic leading-tight tracking-[0.02em]">
          <span className="text-maroon-gradient">{firstName}</span>
          <span className="text-[0.65em] text-[#b8873f]">&amp;</span>
          <span className="text-maroon-gradient">{secondName}</span>
        </h2>
        <RevealText as="p" text={wedding.copy.finaleNote} className="mx-auto mt-6 max-w-xl font-serif text-[clamp(1.15rem,3vw,1.5rem)] text-[#4a2a22]" />
      </div>

      {/* temple at dusk with a row of lamps */}
      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4" style={{ background: "radial-gradient(60% 70% at 50% 100%, rgba(255,214,140,.9), transparent 70%)" }} />
        <div className="fn-temple relative mx-auto w-[min(92vw,640px)] opacity-95">
          <Temple simple className="h-auto w-full" />
        </div>
        <div className="relative -mt-6 flex justify-center gap-[clamp(10px,3vw,36px)] pb-6">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="fn-diya w-[clamp(26px,6vw,46px)]">
              <Diya delay={i * 0.17} />
            </div>
          ))}
        </div>
      </div>

      <footer className="relative border-t border-[#d6ae69]/50 bg-[#812e42] px-6 py-8 text-center text-[#f3dfae]">
        <p className="font-royal text-lg tracking-[0.12em] uppercase">{wedding.copy.footer}</p>
        <p className="mt-2 font-sans text-[0.68rem] tracking-[0.3em] uppercase opacity-80">
          {firstName} &amp; {secondName} · {wedding.weddingDateTime.slice(0, 4)}
        </p>
      </footer>
    </section>
  );
}
