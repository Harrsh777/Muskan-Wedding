"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useWedding, useWeddingSide } from "../WeddingContext";
import { DoorPanel, Gateway } from "../art/Architecture";
import { Bell, Diya, FlowerTree, Garland, GarlandBand } from "../art/Decor";
import { Peacock } from "../art/Figures";
import MagneticButton from "../ui/MagneticButton";

export default function Opening({ onBegin, onDone }: { onBegin: () => void; onDone: () => void }) {
  const wedding = useWedding();
  const side = useWeddingSide();
  const firstPerson = side === "groom" ? wedding.groom : wedding.bride;
  const secondPerson = side === "groom" ? wedding.bride : wedding.groom;
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  const [busy, setBusy] = useState(false);

  /* Entrance: light rises, gate assembles, words appear */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ defaults: { ease: "power3.out", force3D: true } });
      tl.from(".op-glow", { opacity: 0, scale: 0.72, duration: 1.4 })
        .from(".op-gate", { y: 48, opacity: 0, scale: 0.96, duration: 1.2 }, 0.08)
        .from(".op-garland", { yPercent: -100, duration: 1.0, stagger: 0.06, ease: "power3.out" }, 0.22)
        .from(".op-seam", { scaleY: 0, duration: 0.85 }, 0.6)
        .from(".op-garden", { y: 56, opacity: 0, duration: 1.1 }, 0.38)
        .from(".op-line", { y: 18, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.65)
        .from(".op-name", { opacity: 0, y: 16, scale: 0.94, duration: 1.0, stagger: 0.12, ease: "expo.out" }, 0.85)
        .from(".op-cta", { y: 16, opacity: 0, duration: 0.75 }, 1.25);
    },
    { scope: root },
  );

  const enter = () => {
    if (busy) return;
    setBusy(true);
    onBegin(); // start music inside the click (autoplay-safe)
    if (prefersReducedMotion()) {
      setGone(true);
      onDone();
      return;
    }

    // Kill any lingering intro tweens so there is zero fighting on click
    gsap.killTweensOf(".op-glow, .op-gate, .op-garland, .op-seam, .op-garden, .op-line, .op-name, .op-cta");

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete: () => setGone(true),
    });

    // 1. Invitation card glides away cleanly
    tl.to(".op-content", { y: -22, scale: 0.96, opacity: 0, duration: 0.42, ease: "power3.out" }, 0)
      // 2. Golden seam breathes open
      .to(".op-seam", { opacity: 1, scaleX: 2.6, duration: 0.38, ease: "power2.out" }, 0.08)
      // 3. Heavy palace doors swing open in smooth 3D perspective (pure GPU transforms)
      .to(".op-door-l", { rotateY: -102, transformPerspective: 1400, duration: 1.45, ease: "power3.inOut" }, 0.2)
      .to(".op-door-r", { rotateY: 102, transformPerspective: 1400, duration: 1.45, ease: "power3.inOut" }, 0.2)
      .to(".op-seam", { opacity: 0, duration: 0.35, ease: "power2.out" }, 0.55)
      // 4. Warm sanctum glow blooms outward
      .to(".op-inner-light", { opacity: 1, scale: 1.45, duration: 1.35, ease: "power2.out" }, 0.28)
      // 5. Garlands and courtyard drift gracefully out of the frame
      .to(".op-garland", { yPercent: -115, opacity: 0, duration: 0.8, ease: "power2.inOut", stagger: 0.03 }, 0.55)
      .to(".op-garden", { y: 90, opacity: 0, duration: 0.85, ease: "power2.inOut" }, 0.55)
      // 6. Gentle cinematic push through the doorway (lightweight 1.85x scale avoids raster stalls)
      .to(".op-stage", { scale: 1.85, duration: 1.45, ease: "power2.inOut" }, 0.6)
      // 7. Seamless warm veil crossfade into the hero scene
      .to(".op-flash", { opacity: 1, duration: 0.52, ease: "sine.inOut" }, 1.48)
      .add(() => onDone(), 1.82)
      .to(root.current, { opacity: 0, duration: 0.65, ease: "power2.out" }, 1.92);
  };

  if (gone) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-50 overflow-hidden"
      style={{ background: "radial-gradient(120% 90% at 50% 45%, #fff6e2 0%, #fbe4bb 45%, #efc98d 100%)" }}
      role="dialog"
      aria-label="Wedding invitation entrance"
    >
      {/* warm light behind the gate */}
      <div className="op-glow pointer-events-none absolute inset-0">
        <div className="light-rays" />
        <div
          className="absolute top-1/2 left-1/2 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(255,238,190,.95), rgba(255,214,140,.35) 45%, transparent 70%)" }}
        />
      </div>

      <div className="op-stage absolute inset-0 flex items-end justify-center will-change-transform" style={{ transformOrigin: "50% 62%" }}>
        <div
          className="op-gate relative will-change-transform"
          style={{ height: "min(94svh, 172vw)", aspectRatio: "500 / 700", flexShrink: 0 }}
        >
          {/* opening behind the doors: the light of the inner sanctum */}
          <div
            className="op-inner-light absolute opacity-60 will-change-transform"
            style={{
              left: "14%",
              width: "72%",
              top: "28%",
              bottom: 0,
              borderRadius: "50% 50% 0 0 / 22% 22% 0 0",
              background: "radial-gradient(60% 55% at 50% 55%, #fffdf2 0%, #ffe7a6 40%, #f3b25a 80%, #d98a35 100%)",
            }}
          />
          {/* doors — pure GPU 3D layers with no filter drop-shadow for 120fps */}
          <div className="absolute" style={{ left: "14%", width: "72%", top: "28%", bottom: 0, perspective: "1400px" }}>
            <div
              className="op-door-l absolute top-0 left-0 h-full w-1/2 will-change-transform"
              style={{ transformOrigin: "0% 50%", backfaceVisibility: "hidden" }}
            >
              <DoorPanel className="h-full w-full" />
            </div>
            <div
              className="op-door-r absolute top-0 right-0 h-full w-1/2 will-change-transform"
              style={{ transformOrigin: "100% 50%", backfaceVisibility: "hidden" }}
            >
              <DoorPanel className="h-full w-full" style={{ transform: "scaleX(-1)" }} />
            </div>
            <div
              className="op-seam pointer-events-none absolute top-[6%] bottom-0 left-1/2 w-[3px] -translate-x-1/2 will-change-transform"
              style={{ background: "linear-gradient(#fff7d6, #ffd27a 40%, #ffbf5a)" }}
            />
          </div>
          <Gateway className="pointer-events-none absolute inset-0 h-full w-full" />
        </div>
      </div>

      {/* courtyard decor on wider screens */}
      <div className="op-garden pointer-events-none absolute inset-x-0 bottom-0 hidden justify-between px-[2vw] md:flex">
        <div className="flex items-end">
          <FlowerTree variant="pink" seed={5} className="h-auto w-[min(16vw,240px)]" />
          <div className="-ml-[3vw] w-[min(15vw,220px)]"><Peacock className="h-auto w-full" /></div>
          <Diya className="mb-2 w-12" />
        </div>
        <div className="flex items-end">
          <Diya className="mb-2 w-12" delay={0.4} />
          <div className="-mr-[3vw] w-[min(15vw,220px)]"><Peacock flip className="h-auto w-full" /></div>
          <FlowerTree variant="pink" seed={9} className="h-auto w-[min(16vw,240px)]" />
        </div>
      </div>

      {/* garlands + bells hanging from the top */}
      <div className="op-garland pointer-events-none absolute inset-x-0 top-0">
        <GarlandBand height={90} count={16} />
      </div>
      <div className="op-garland pointer-events-none absolute inset-x-0 top-0 flex justify-between px-[3vw]">
        {[0, 1, 2].map((i) => (
          <Garland key={`l${i}`} count={9 + i * 3} className="w-5 sm:w-7" delay={i * 0.3} />
        ))}
        <div className="flex-1" />
        {[2, 1, 0].map((i) => (
          <Garland key={`r${i}`} count={9 + i * 3} className="w-5 sm:w-7" delay={i * 0.35} />
        ))}
      </div>
      <div className="op-garland pointer-events-none absolute top-[64px] left-1/2 flex -translate-x-1/2 gap-[18vw] sm:gap-[22vw]">
        <Bell className="w-7 sm:w-10" />
        <Bell className="w-7 sm:w-10" delay={0.6} />
      </div>

      {/* words on the doors */}
      <div
        className="op-content absolute inset-x-0 bottom-[6svh] z-10 mx-auto flex w-[min(92vw,580px)] flex-col items-center rounded-[12px] border border-[#e3c178]/50 px-6 py-7 text-center shadow-[0_24px_60px_-20px_rgba(30,5,12,0.85)] will-change-transform sm:bottom-[8svh] sm:px-10 sm:py-8"
        style={{ background: "linear-gradient(180deg, rgba(64,14,26,0.95) 0%, rgba(44,9,18,0.97) 100%)" }}
      >
        <p className="op-line font-deva text-lg text-[#f0d596] sm:text-xl">{wedding.invocation}</p>
        <p className="op-line eyebrow mt-3 text-[0.65rem] tracking-[0.34em] text-[#e6c373]">You are cordially invited to</p>
        <h1 className="mt-4 flex flex-col items-center justify-center leading-[1.06]">
          <span className="op-name font-serif text-[clamp(2.6rem,11vw,4.8rem)] font-medium italic tracking-[0.02em] text-[#fffaf0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">{firstPerson.name}</span>
          <span className="op-name my-0.5 font-serif text-[clamp(1.4rem,5vw,2.1rem)] text-[#e6c373] italic">&amp;</span>
          <span className="op-name font-serif text-[clamp(2.6rem,11vw,4.8rem)] font-medium italic tracking-[0.02em] text-[#fffaf0] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">{secondPerson.name}</span>
        </h1>
        <div className="op-cta mt-6 sm:mt-7">
          <MagneticButton onClick={enter} disabled={busy} ariaLabel="Enter the celebration">
            <span aria-hidden>✦</span> Enter the Celebration <span aria-hidden>✦</span>
          </MagneticButton>
        </div>
        <p className="op-line mt-4 font-serif text-sm text-[#f3e3c8]/85 italic">Turn your sound on for the full experience</p>
      </div>

      <div className="op-flash pointer-events-none absolute inset-0 opacity-0 will-change-[opacity]" style={{ background: "radial-gradient(circle, #fffdf3, #fff1cf 60%, #ffe2a6)" }} />
    </div>
  );
}
