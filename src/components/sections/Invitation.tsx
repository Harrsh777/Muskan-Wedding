"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useWedding, useWeddingSide } from "../WeddingContext";
import { Pillar } from "../art/Architecture";
import { Peacock } from "../art/Figures";
import { Diya, FlowerTree, Ganesha, Garland, GarlandBand, OrnateDivider } from "../art/Decor";

export default function Invitation() {
  const wedding = useWedding();
  const side = useWeddingSide();
  const isGroom = side === "groom";
  const first = isGroom ? wedding.groom : wedding.bride;
  const second = isGroom ? wedding.bride : wedding.groom;
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      const build = (tl: gsap.core.Timeline) => {
        tl.from(".inv-col-l", { xPercent: -60, opacity: 0, duration: 1 }, 0)
          .from(".inv-col-r", { xPercent: 60, opacity: 0, duration: 1 }, 0)
          .from(".inv-card", { y: 120, scale: 0.86, opacity: 0, rotateX: 18, duration: 1.1, ease: "power3.out" }, 0.1)
          .from(".inv-ganesha", { scale: 0.3, opacity: 0, rotate: -20, duration: 0.8, ease: "back.out(1.8)" }, 0.6)
          .from(".inv-halo", { scale: 0, opacity: 0, duration: 1 }, 0.6)
          .from(".inv-line", { y: 18, opacity: 0, filter: "blur(8px)", duration: 0.7, stagger: 0.22 }, 0.9)
          .fromTo(".inv-name", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, stagger: 0.9, ease: "power2.inOut" }, 1.6);
      };

      // Tall enough screens: pin the card and let scroll "write" the invitation
      mm.add("(min-height: 640px)", () => {
        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=150%", scrub: 0.8, pin: true, anticipatePin: 1 },
        });
        build(tl);
        tl.to({}, { duration: 0.6 }); // a short hold once fully written
      });
      // Short screens: play once when it arrives
      mm.add("(max-height: 639px)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power2.out" }, scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
        build(tl);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="invitation" className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden py-16" aria-label="Invitation">
      {/* corridor backdrop */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(80% 60% at 50% 40%, #fff9ee 0%, #fbecd2 60%, #f2d6a6 100%)" }} />
      <div className="absolute inset-x-0 bottom-0 h-[26%]" style={{ background: "linear-gradient(180deg, transparent, rgba(120,150,90,.35))" }} />
      <GarlandBand className="absolute inset-x-0 top-0" height={70} count={16} bells={false} />

      {/* left & right colonnades with peacocks */}
      {(["l", "r"] as const).map((side) => (
        <div
          key={side}
          className={`inv-col-${side} pointer-events-none absolute bottom-0 flex h-[92%] items-end ${side === "l" ? "left-0 -translate-x-[38%] sm:translate-x-0" : "right-0 translate-x-[38%] flex-row-reverse sm:translate-x-0"}`}
        >
          <div className="relative h-full w-[clamp(90px,16vw,170px)]">
            <Pillar className="absolute bottom-0 h-[60%] w-full" />
            <div className="absolute bottom-[53%] left-1/2 w-[130%] -translate-x-1/2">
              <Peacock flip={side === "r"} className="h-auto w-full" />
            </div>
            <div className={`absolute top-[41%] ${side === "l" ? "right-[8%]" : "left-[8%]"}`}>
              <Garland count={12} bell className="w-5" delay={side === "l" ? 0 : 0.5} />
            </div>
          </div>
          <FlowerTree variant={side === "l" ? "white" : "pink"} seed={side === "l" ? 41 : 42} className="mb-[2%] hidden h-auto w-[clamp(80px,10vw,150px)] md:block" />
        </div>
      ))}

      {/* the card */}
      <div className="relative z-10 px-4" style={{ perspective: "1200px" }}>
        <article
          className="inv-card parchment frame-gold relative mx-auto flex w-[min(88vw,480px)] flex-col items-center px-7 pt-12 pb-14 text-center sm:px-12"
          style={{ borderRadius: "50% / 150px" }}
        >
          <div className="pointer-events-none absolute inset-[10px] border border-[#d6ae69]/50" style={{ borderRadius: "inherit" }} />

          <div className="relative mb-2 grid place-items-center">
            <div className="inv-halo absolute h-24 w-24 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,222,150,.7), transparent 70%)" }} />
            <Ganesha className="inv-ganesha relative h-[clamp(52px,9svh,76px)] w-auto" />
          </div>

          {wedding.shloka.map((l) => (
            <p key={l} className="inv-line font-deva text-[clamp(0.85rem,2svh,1.05rem)] leading-relaxed text-[#7a2a3a]">
              {l}
            </p>
          ))}
          <OrnateDivider className="inv-line my-3 w-40" />

          <p className="inv-line font-serif text-[clamp(1rem,2.2svh,1.2rem)] text-[#5a3a2a] italic">
            {wedding.invitationBody ? "With the boundless grace of the Almighty," : "With the blessings of our elders,"}
          </p>
          {first.grandparents && (
            <>
              <p className="inv-line mt-2 eyebrow text-[0.62rem] text-[#a87b37]">
                {isGroom ? "Grandson of" : "Granddaughter of"}
              </p>
              <p className="inv-line mt-0.5 max-w-[36ch] font-serif text-[clamp(0.95rem,2svh,1.1rem)] leading-snug text-[#5a3a2a]">
                {first.grandparents}
              </p>
            </>
          )}
          {first.grandparents && (
            <p className="inv-line mt-2 eyebrow text-[0.62rem] text-[#a87b37]">
              {isGroom ? "And Son of" : "And Daughter of"}
            </p>
          )}
          <p className="inv-line mt-1 font-display text-[clamp(1rem,2.4svh,1.28rem)] font-medium text-[#4a2a22]">{first.parents}</p>
          <p className="inv-line mt-2 max-w-[32ch] font-serif text-[clamp(0.98rem,2.1svh,1.15rem)] leading-snug text-[#5a3a2a]">
            {isGroom
              ? "joyfully invite you to celebrate the wedding of their beloved son"
              : "joyfully invite you to celebrate the wedding of their beloved daughter"}
          </p>

          <h3 className="mt-3 flex flex-col items-center leading-tight">
            {first.epithet && (
              <span className="inv-line font-deva mb-0.5 text-[0.85rem] text-[#a87b37]">{first.epithet}</span>
            )}
            <span className="inv-name font-royal text-maroon-gradient px-3 text-[clamp(1.9rem,4.6svh,2.75rem)] font-semibold tracking-[0.08em] uppercase">
              {first.displayName ?? first.name}
            </span>
            <span className="inv-line font-serif my-1 text-[clamp(1.3rem,3svh,1.8rem)] text-[#b8873f] italic">and</span>
            {second.epithet && (
              <span className="inv-line font-deva mb-0.5 text-[0.85rem] text-[#a87b37]">{second.epithet}</span>
            )}
            <span className="inv-name font-royal text-maroon-gradient px-3 text-[clamp(1.9rem,4.6svh,2.75rem)] font-semibold tracking-[0.08em] uppercase">
              {second.displayName ?? second.name}
            </span>
          </h3>

          {second.grandparents && (
            <>
              <p className="inv-line mt-3 eyebrow text-[0.62rem] text-[#a87b37]">
                {isGroom ? "Granddaughter of" : "Grandson of"}
              </p>
              <p className="inv-line mt-0.5 max-w-[36ch] font-serif text-[clamp(0.95rem,2svh,1.1rem)] leading-snug text-[#5a3a2a]">
                {second.grandparents}
              </p>
            </>
          )}
          <p className="inv-line mt-2 eyebrow text-[0.66rem] text-[#a87b37]">
            {isGroom ? "Beloved daughter of" : "Beloved son of"}
          </p>
          <p className="inv-line mt-1 font-display text-[clamp(1rem,2.4svh,1.22rem)] font-medium text-[#4a2a22]">{second.parents}</p>
          <div className="inv-line absolute -bottom-5 left-1/2 flex -translate-x-1/2 gap-6">
            <Diya className="w-9" />
            <Diya className="w-11" delay={0.3} />
            <Diya className="w-9" delay={0.6} />
          </div>
        </article>
      </div>
    </section>
  );
}
