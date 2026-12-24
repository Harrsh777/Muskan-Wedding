"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { type StoryChapter } from "@/config/wedding";
import { useWedding } from "../WeddingContext";
import { Diya, Mandala, OrnateDivider } from "../art/Decor";
import RevealText from "../ui/RevealText";

function Frame({ ch, index, onOpen }: { ch: StoryChapter; index: number; onOpen: () => void }) {
  return (
    <button type="button" onClick={onOpen} className="story-frame group relative block w-full cursor-zoom-in" aria-label={`Open photo: ${ch.title}`}>
      {/* gold jharokha outline */}
      <div className="absolute -inset-3 rounded-t-full border border-[#d6ae69]/70" style={{ borderBottomLeftRadius: 18, borderBottomRightRadius: 18 }} />
      <div className="absolute -inset-1.5 rounded-t-full border-2 border-[#d6ae69]" style={{ borderBottomLeftRadius: 14, borderBottomRightRadius: 14 }} />
      <motion.div
        layoutId={`story-img-${index}`}
        className="story-mask relative aspect-[4/5] overflow-hidden rounded-t-full bg-[#f3e2c4]"
        style={{ borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ch.image}
          alt={ch.alt}
          width={800}
          height={1000}
          loading="lazy"
          decoding="async"
          className="story-img h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#5a1a2b]/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </motion.div>
      <span className="absolute -top-5 left-1/2 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full bg-[#fff8ec] font-display text-sm text-[#812e42] shadow-[0_0_0_1px_#d6ae69]">
        {index + 1}
      </span>
    </button>
  );
}

export default function LoveStory() {
  const wedding = useWedding();
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % wedding.story.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + wedding.story.length) % wedding.story.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // golden thread draws itself as you scroll
      const path = root.current?.querySelector<SVGPathElement>(".story-thread");
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: { trigger: ".story-list", start: "top 70%", end: "bottom 70%", scrub: true },
        });
      }
      gsap.utils.toArray<HTMLElement>(".story-row").forEach((row) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 78%", once: true } });
        tl.fromTo(row.querySelector(".story-mask"), { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "expo.inOut" })
          .from(row.querySelector(".story-img"), { scale: 1.35, duration: 1.6, ease: "power3.out" }, 0)
          .from(row.querySelectorAll(".story-txt > *"), { y: 30, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out" }, 0.4)
          .from(row.querySelector(".story-node"), { scale: 0, opacity: 0, duration: 0.6, ease: "back.out(2)" }, 0.2);
      });
    },
    { scope: root },
  );

  const story = wedding.story;

  return (
    <section ref={root} id="story" className="relative overflow-hidden px-5 pt-24 pb-28 sm:px-8" aria-label="Our love story">
      <Mandala className="spin-slower pointer-events-none absolute -top-40 -left-40 w-[460px] opacity-30" />
      <div data-speed="0.3" className="pointer-events-none absolute top-[30%] -right-44 w-[520px] opacity-25">
        <Mandala className="spin-slow" />
      </div>

      <header className="relative mx-auto max-w-3xl text-center">
        <p className="eyebrow text-[#a87b37]">Our Love Story</p>
        <RevealText
          as="h2"
          text={wedding.copy.storyHeading}
          className="mt-4 font-display text-[clamp(2rem,6vw,3.6rem)] leading-tight text-[#5a1a2b] italic"
        />
        <OrnateDivider className="mx-auto mt-6 w-56" />
      </header>

      <div className="story-list relative mx-auto mt-20 max-w-5xl">
        {/* the golden thread */}
        <svg className="pointer-events-none absolute top-0 left-5 h-full w-6 md:left-1/2 md:-translate-x-1/2" viewBox="0 0 24 1000" preserveAspectRatio="none" aria-hidden>
          <path d="M12 0V1000" stroke="#ead6ae" strokeWidth="2" />
          <path className="story-thread" d="M12 0V1000" stroke="#c99a4f" strokeWidth="2.5" />
        </svg>

        <ol className="space-y-24 md:space-y-32">
          {story.map((ch, i) => {
            const left = i % 2 === 0;
            return (
              <li key={ch.title} className="story-row relative grid grid-cols-[40px_1fr] gap-x-5 md:grid-cols-[1fr_80px_1fr] md:gap-x-0">
                {/* node */}
                <div className="story-node relative col-start-1 row-span-2 flex justify-center pt-2 md:col-start-2 md:row-start-1">
                  <div className="relative z-10 grid h-10 w-10 place-items-center rounded-full bg-[#fff8ec] shadow-[0_0_0_1px_#d6ae69,0_0_20px_rgba(214,174,105,.6)]">
                    <Diya className="h-8 w-8" delay={i * 0.2} />
                  </div>
                </div>
                <div className={`col-start-2 md:row-start-1 ${left ? "md:col-start-1 md:pr-14" : "md:col-start-3 md:pl-14"}`}>
                  <div className="mx-auto w-full max-w-[360px]">
                    <Frame ch={ch} index={i} onOpen={() => setOpen(i)} />
                  </div>
                </div>
                <div
                  className={`story-txt col-start-2 mt-8 md:row-start-1 md:mt-0 md:self-center ${
                    left ? "md:col-start-3 md:pl-14 md:text-left" : "md:col-start-1 md:pr-14 md:text-right"
                  }`}
                >
                  <p className="eyebrow text-[#a87b37]">{ch.chapter}</p>
                  <h3 className="mt-2 font-royal text-[clamp(1.6rem,4vw,2.4rem)] font-semibold tracking-[0.06em] leading-tight text-[#812e42] uppercase">{ch.title}</h3>
                  <p className="mt-3 font-display text-sm tracking-wide text-[#a87b37] italic">{ch.date}</p>
                  <p className={`mt-4 max-w-md font-serif text-[1.2rem] leading-relaxed text-[#4a2a22] ${left ? "" : "md:ml-auto"}`}>{ch.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* lightbox */}
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#2a0f16]/80 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={story[open].title}
          >
            <motion.figure className="relative w-[min(88vw,520px)]" onClick={(e) => e.stopPropagation()}>
              <motion.div
                layoutId={`story-img-${open}`}
                className="overflow-hidden rounded-t-full border-2 border-[#d6ae69]"
                style={{ borderBottomLeftRadius: 16, borderBottomRightRadius: 16 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={story[open].image} alt={story[open].alt} className="aspect-[4/5] w-full object-cover" />
              </motion.div>
              <motion.figcaption initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mt-4 text-center text-[#fff1c9]">
                <span className="font-royal text-2xl font-semibold tracking-[0.06em] uppercase">{story[open].title}</span>
                <span className="mt-1 block font-serif text-lg italic opacity-80">{story[open].date}</span>
              </motion.figcaption>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="absolute -top-3 -right-3 grid h-10 w-10 place-items-center rounded-full bg-[#fff8ec] text-[#812e42] shadow-lg"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
