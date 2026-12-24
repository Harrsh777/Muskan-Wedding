"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { CalendarDays, Clock, MapPin, Sparkles } from "lucide-react";
import { type EventTheme, type WeddingEvent } from "@/config/wedding";
import { useWedding } from "../WeddingContext";
import { EventArt } from "../art/EventArt";
import { GarlandBand, Mandala, OrnateDivider } from "../art/Decor";
import RevealText from "../ui/RevealText";

const themes: Record<EventTheme, { bg: string; ink: string; accent: string; sub: string; pattern: string; border: string }> = {
  mehendi: {
    bg: "linear-gradient(165deg, #3f7352 0%, #315b43 55%, #234431 100%)",
    ink: "#fff6e2",
    accent: "#f3d48e",
    sub: "#d9e8d0",
    pattern: "rgba(243,212,142,.14)",
    border: "#d6ae69",
  },
  haldi: {
    bg: "linear-gradient(165deg, #ffe082 0%, #f9c74f 50%, #efa83a 100%)",
    ink: "#5a1a2b",
    accent: "#812e42",
    sub: "#6b3a1c",
    pattern: "rgba(255,255,255,.28)",
    border: "#fff3c4",
  },
  sangeet: {
    bg: "linear-gradient(165deg, #fbe3e3 0%, #ebc4c4 50%, #d99aa6 100%)",
    ink: "#5a1a2b",
    accent: "#812e42",
    sub: "#6b2c3a",
    pattern: "rgba(129,46,66,.10)",
    border: "#d6ae69",
  },
  wedding: {
    bg: "radial-gradient(120% 90% at 50% 0%, #a23a55 0%, #812e42 45%, #561526 100%)",
    ink: "#fff6e2",
    accent: "#f3d48e",
    sub: "#f5d9d9",
    pattern: "rgba(243,212,142,.12)",
    border: "#d6ae69",
  },
};

function EventCard({ ev, index, compact = false }: { ev: WeddingEvent; index: number; compact?: boolean }) {
  const t = themes[ev.theme];
  const grand = ev.theme === "wedding";
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 18 });
  const glowX = useTransform(mx, [-0.5, 0.5], ["10%", "90%"]);
  const glowY = useTransform(my, [-0.5, 0.5], ["10%", "90%"]);
  const glow = useTransform([glowX, glowY], ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,240,200,.35), transparent 50%)`);

  return (
    <motion.article
      initial={{ opacity: 0, y: 80, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay: grand ? 0.1 : index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${grand ? "md:col-span-3" : ""}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        whileHover={{ y: -8 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ rotateX: rx, rotateY: ry, background: t.bg, color: t.ink, transformStyle: "preserve-3d" }}
        className={`relative h-full overflow-hidden shadow-[0_30px_60px_-30px_rgba(90,26,43,.55)] ${
          grand
            ? "rounded-t-[200px] rounded-b-[28px] px-6 pt-14 pb-12 sm:px-14 md:rounded-t-[320px]"
            : compact
              ? "rounded-t-[130px] rounded-b-[22px] px-5 pt-10 pb-8"
              : "rounded-t-[160px] rounded-b-[24px] px-7 pt-12 pb-10"
        }`}
      >
        {/* pattern + borders */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${t.pattern} 1.5px, transparent 0)`,
            backgroundSize: "18px 18px",
          }}
        />
        <div className="pointer-events-none absolute inset-3 border" style={{ borderColor: `${t.border}99`, borderRadius: "inherit" }} />
        <div className="pointer-events-none absolute inset-[18px] border" style={{ borderColor: `${t.border}55`, borderRadius: "inherit" }} />
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: glow }}
        />
        {grand && <Mandala stroke="#f3d48e" className="spin-slower pointer-events-none absolute -top-40 left-1/2 w-[520px] -translate-x-1/2 opacity-25" />}

        <div className={`relative flex flex-col items-center text-center ${grand ? "md:flex-row md:items-center md:gap-14 md:text-left" : ""}`} style={{ transform: "translateZ(30px)" }}>
          <div className={`${grand ? "h-48 w-56 md:h-64 md:w-72" : compact ? "h-28 w-28" : "h-36 w-36"} shrink-0 transition-transform duration-700 group-hover:scale-105`}>
            <EventArt theme={ev.theme} />
          </div>
          <div className="mt-5 md:mt-0">
            {grand && (
              <p className="eyebrow mb-3 flex items-center justify-center gap-2 md:justify-start" style={{ color: t.accent }}>
                <Sparkles size={14} /> The Grand Celebration <Sparkles size={14} />
              </p>
            )}
            <h3 className={`font-display tracking-[0.16em] uppercase ${grand ? "text-[clamp(1.8rem,4.6vw,3rem)]" : compact ? "text-xl" : "text-2xl"}`} style={{ color: t.accent }}>
              {ev.name}
            </h3>
            <p className={`mt-2 font-serif italic ${grand ? "text-[clamp(1.4rem,3vw,2rem)]" : compact ? "text-base" : "text-lg"}`} style={{ color: t.sub }}>
              {ev.tagline}
            </p>
            <div className={`mx-auto my-4 h-px w-20 ${grand ? "md:mx-0 md:my-5 md:w-24" : ""}`} style={{ background: t.accent, opacity: 0.6 }} />
            <ul className={`space-y-2 font-sans ${grand ? "md:text-base" : compact ? "text-[0.86rem]" : "text-[0.95rem]"}`}>
              <li className={`flex items-center justify-center gap-2.5 ${grand ? "md:justify-start" : ""}`}>
                <CalendarDays size={16} style={{ color: t.accent }} aria-hidden /> <span>{ev.date}</span>
              </li>
              <li className={`flex items-center justify-center gap-2.5 ${grand ? "md:justify-start" : ""}`}>
                <Clock size={16} style={{ color: t.accent }} aria-hidden /> <span>{ev.time}</span>
              </li>
              <li className={`flex items-start justify-center gap-2.5 ${grand ? "md:justify-start" : ""}`}>
                <MapPin size={16} className="mt-0.5 shrink-0" style={{ color: t.accent }} aria-hidden />
                <span>
                  <span className="font-medium">{ev.venue}</span>
                  <span className="block text-[0.85rem] opacity-80">{ev.address}</span>
                </span>
              </li>
            </ul>
            {ev.note && (
              <p className="mt-5 font-serif text-base italic opacity-90" style={{ color: t.sub }}>
                {ev.note}
              </p>
            )}
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export default function Events() {
  const wedding = useWedding();
  const nonWedding = wedding.events.filter((e) => e.theme !== "wedding");
  const grandEvents = wedding.events.filter((e) => e.theme === "wedding");
  const isFour = nonWedding.length === 4;

  return (
    <section id="events" className="relative overflow-hidden pt-10 pb-28" aria-label="Wedding celebrations">
      <GarlandBand height={76} count={18} />
      <div className={`relative mx-auto mt-12 px-5 sm:px-8 ${isFour ? "max-w-[84rem]" : "max-w-6xl"}`}>
        <header className="text-center">
          <p className="eyebrow text-[#a87b37]">Join us for</p>
          <RevealText
            as="h2"
            text="The Celebrations"
            className="mt-3 font-royal text-[clamp(1.85rem,4.8vw,3.1rem)] font-semibold tracking-[0.08em] leading-tight text-[#812e42] uppercase"
          />
          <OrnateDivider className="mx-auto mt-5 w-56" />
        </header>
        <div
          className={`mt-16 grid gap-6 md:gap-5 ${
            isFour ? "sm:grid-cols-2 lg:grid-cols-4" : nonWedding.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          }`}
        >
          {nonWedding.map((ev, i) => (
            <EventCard key={ev.id} ev={ev} index={i} compact={isFour} />
          ))}
        </div>
        {grandEvents.length > 0 && (
          <div className="mt-8 grid gap-8 md:gap-7">
            {grandEvents.map((ev, i) => (
              <EventCard key={ev.id} ev={ev} index={nonWedding.length + i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
