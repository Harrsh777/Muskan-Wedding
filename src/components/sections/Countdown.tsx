"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useWedding } from "../WeddingContext";
import { GardenVista } from "../art/Architecture";
import { Mandala, OrnateDivider } from "../art/Decor";
import RevealText from "../ui/RevealText";

type Left = { days: number; hours: number; minutes: number; seconds: number; done: boolean };

function timeLeft(target: number): Left {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    done: diff === 0,
  };
}

function Unit({ value, label }: { value: number | null; label: string }) {
  const text = value === null ? "--" : String(value).padStart(2, "0");
  return (
    <div className="cd-unit relative grid aspect-square w-[clamp(112px,34vw,150px)] place-items-center sm:w-[clamp(110px,17vw,150px)]">
      <Mandala className="spin-slow absolute inset-0 h-full w-full opacity-80" stroke="#d6ae69" />
      <div className="absolute inset-[16%] rounded-full bg-[#fff8ec]/90 shadow-[0_0_0_1px_#d6ae69,0_10px_30px_-10px_rgba(129,46,66,.45)]" />
      <div className="relative flex flex-col items-center">
        <div className="relative h-[1.15em] overflow-hidden font-display text-[clamp(1.9rem,7vw,2.9rem)] leading-[1.15] font-semibold">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={text}
              className="text-gold-gradient block tabular-nums"
              initial={{ y: "100%", opacity: 0, filter: "blur(4px)" }}
              animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "-100%", opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="eyebrow mt-0.5 text-[0.6rem] tracking-[0.22em] text-[#812e42]">{label}</span>
      </div>
    </div>
  );
}

export default function Countdown() {
  const wedding = useWedding();
  const root = useRef<HTMLElement>(null);
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const target = new Date(wedding.weddingDateTime).getTime();
    setLeft(timeLeft(target));
    const id = window.setInterval(() => setLeft(timeLeft(target)), 1000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      tl.fromTo(".cd-window", { clipPath: "inset(40% 30% 0% 30% round 400px 400px 0 0)" }, { clipPath: "inset(0% 0% 0% 0% round 400px 400px 0 0)", duration: 1.6, ease: "expo.inOut" })
        .from(".cd-vista", { scale: 1.3, duration: 2.2, ease: "power3.out" }, 0)
        .from(".cd-unit", { y: 60, opacity: 0, scale: 0.7, duration: 1, stagger: 0.12, ease: "back.out(1.6)" }, 0.8);
      gsap.to(".cd-vista", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    },
    { scope: root },
  );

  // Read the date straight from the ISO string so server and visitor time zones can never disagree
  const [yy, mm, dd] = wedding.weddingDateTime.slice(0, 10).split("-");
  const short = `${dd} · ${mm} · ${yy}`;

  return (
    <section ref={root} id="countdown" className="relative px-3 pt-16 pb-24 sm:px-6" aria-label="Countdown to the wedding">
      <div
        className="cd-window relative mx-auto min-h-[92svh] max-w-6xl overflow-hidden"
        style={{ borderRadius: "min(50vw, 400px) min(50vw, 400px) 28px 28px", boxShadow: "0 0 0 1px #d6ae69, 0 0 0 8px #fff8ec, 0 0 0 9px #d6ae6999, 0 40px 80px -40px rgba(90,26,43,.5)" }}
      >
        <div className="cd-vista absolute inset-0">
          <GardenVista className="h-full w-full" />
        </div>
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, rgba(255,248,236,.0) 0%, rgba(255,248,236,.35) 40%, rgba(255,248,236,0) 70%)" }} />
        <div className="relative flex min-h-[92svh] flex-col items-center px-4 pt-[16svh] text-center">
          <p className="eyebrow text-[#8a5a2a]">Save the date</p>
          <RevealText
            as="h2"
            text={wedding.copy.countdownHeading}
            className="mt-4 max-w-3xl font-display text-[clamp(1.9rem,5.6vw,3.6rem)] leading-tight text-[#5a1a2b] italic"
          />
          <OrnateDivider className="mt-5 w-52" />

          {left?.done ? (
            <motion.p
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-12 font-royal text-[clamp(2rem,6vw,3.6rem)] font-semibold tracking-[0.08em] text-[#812e42] uppercase"
            >
              Today is the day!
            </motion.p>
          ) : (
            <div className="mt-10 grid grid-cols-2 place-items-center gap-[clamp(8px,2vw,28px)] sm:grid-cols-4" role="timer" aria-live="off">
              <Unit value={left?.days ?? null} label="Days" />
              <Unit value={left?.hours ?? null} label="Hours" />
              <Unit value={left?.minutes ?? null} label="Minutes" />
              <Unit value={left?.seconds ?? null} label="Seconds" />
            </div>
          )}

          <p className="mt-10 font-display text-[clamp(1.2rem,3.2vw,1.8rem)] tracking-[0.3em] text-[#812e42]">{short}</p>
          <p className="mt-2 font-serif text-lg text-[#5a3a2a] italic">{wedding.weddingDateLabel}</p>
        </div>
      </div>
    </section>
  );
}
