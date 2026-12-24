"use client";

import { useRef, useState } from "react";
import { CalendarDays, MapPin, Navigation } from "lucide-react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { mapsDirectionsUrl, mapsEmbedUrl } from "@/config/wedding";
import { useWedding } from "../WeddingContext";
import { Palace } from "../art/Architecture";
import { CornerFlourish, Diya, OrnateDivider } from "../art/Decor";
import MagneticButton from "../ui/MagneticButton";
import RevealText from "../ui/RevealText";

export default function Venue() {
  const wedding = useWedding();
  const root = useRef<HTMLElement>(null);
  const [mapOn, setMapOn] = useState(false);

  useGSAP(
    () => {
      // Load the map only when the visitor gets close — keeps first paint light
      gsap.to({}, { scrollTrigger: { trigger: root.current, start: "top 150%", once: true, onEnter: () => setMapOn(true) } });
      if (prefersReducedMotion()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
      tl.fromTo(".vn-art", { clipPath: "circle(0% at 50% 60%)" }, { clipPath: "circle(75% at 50% 60%)", duration: 1.6, ease: "expo.inOut" })
        .from(".vn-palace", { scale: 1.25, y: 40, duration: 1.8, ease: "power3.out" }, 0)
        .from(".vn-detail > *", { x: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" }, 0.5)
        .from(".vn-map", { y: 60, opacity: 0, rotateX: 14, duration: 1, ease: "power3.out" }, 0.9);
    },
    { scope: root },
  );

  const v = wedding.venue;

  return (
    <section ref={root} id="venue" className="relative overflow-hidden px-5 pt-20 pb-28 sm:px-8" aria-label="Venue">
      <div className="mx-auto max-w-6xl">
        <header className="text-center">
          <p className="eyebrow text-[#a87b37]">The Venue</p>
          <RevealText
            as="h2"
            text="A Royal Destination"
            className="mt-3 font-royal text-[clamp(1.85rem,4.8vw,3.1rem)] font-semibold tracking-[0.08em] leading-tight text-[#812e42] uppercase"
          />
          <OrnateDivider className="mx-auto mt-5 w-56" />
        </header>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          {/* illustration / photo */}
          <div className="vn-art relative overflow-hidden rounded-t-[999px] rounded-b-[24px] p-3" style={{ background: "linear-gradient(180deg,#fbe2b6,#fff6e6)" }}>
            <div className="absolute inset-2 rounded-t-[999px] rounded-b-[20px] border border-[#d6ae69]" />
            <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[16px]" style={{ background: "linear-gradient(180deg,#f7d9a6 0%,#fff1d6 60%,#f9e6c6 100%)" }}>
              {v.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.image} alt={v.name} loading="lazy" className="vn-palace aspect-[4/3] w-full object-cover" />
              ) : (
                <div className="vn-palace px-4 pt-20 pb-2">
                  <Palace className="h-auto w-full" />
                </div>
              )}
              <div className="absolute bottom-3 left-4 w-10">
                <Diya />
              </div>
              <div className="absolute right-4 bottom-3 w-10">
                <Diya delay={0.5} />
              </div>
            </div>
          </div>

          {/* details */}
          <div>
            <div className="vn-detail space-y-5 text-center lg:text-left">
              {v.label && <p className="eyebrow text-[0.66rem] text-[#a87b37]">{v.label}</p>}
              <h3 className="font-display text-[clamp(1.8rem,4vw,2.6rem)] text-[#5a1a2b]">{v.name}</h3>
              <p className="flex items-start justify-center gap-3 font-serif text-xl leading-snug text-[#4a2a22] lg:justify-start">
                <MapPin className="mt-1 shrink-0 text-[#b8873f]" size={20} aria-hidden /> {v.address}
              </p>
              <p className="flex items-start justify-center gap-3 font-serif text-xl leading-snug text-[#4a2a22] lg:justify-start">
                <CalendarDays className="mt-1 shrink-0 text-[#b8873f]" size={20} aria-hidden /> {v.timings}
              </p>
              <div className="pt-2">
                <MagneticButton href={mapsDirectionsUrl(v)} target="_blank" ariaLabel="Get directions in Google Maps">
                  <Navigation size={16} aria-hidden /> Get Directions
                </MagneticButton>
              </div>
            </div>

            <div className="vn-map relative mt-10" style={{ perspective: 1000 }}>
              <div className="frame-gold relative overflow-hidden rounded-[22px] bg-[#f3e2c4]">
                <CornerFlourish className="pointer-events-none absolute top-1 left-1 z-10 w-10" />
                <CornerFlourish className="pointer-events-none absolute top-1 right-1 z-10 w-10 -scale-x-100" />
                <div className="aspect-[16/10] w-full">
                  {mapOn ? (
                    <iframe
                      title={`Map to ${v.name}`}
                      src={mapsEmbedUrl(v)}
                      className="h-full w-full border-0"
                      style={{ filter: "sepia(.35) saturate(.9) hue-rotate(-8deg)" }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center font-serif text-[#8a5a2a] italic">Loading map…</div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {wedding.secondaryVenue && (
          <div className="parchment frame-gold relative mx-auto mt-16 max-w-4xl rounded-[24px] px-6 py-10 sm:px-12">
            <CornerFlourish className="pointer-events-none absolute top-2 left-2 w-10" />
            <CornerFlourish className="pointer-events-none absolute top-2 right-2 w-10 -scale-x-100" />
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
              <div className="space-y-2.5">
                {wedding.secondaryVenue.label && (
                  <p className="eyebrow text-[0.65rem] text-[#a87b37]">{wedding.secondaryVenue.label}</p>
                )}
                <h3 className="font-display text-[clamp(1.4rem,3vw,2rem)] text-[#5a1a2b]">{wedding.secondaryVenue.name}</h3>
                <p className="flex items-start justify-center gap-2.5 font-serif text-lg text-[#4a2a22] md:justify-start">
                  <MapPin className="mt-1 shrink-0 text-[#b8873f]" size={18} aria-hidden /> {wedding.secondaryVenue.address}
                </p>
                <p className="flex items-start justify-center gap-2.5 font-serif text-lg text-[#4a2a22] md:justify-start">
                  <CalendarDays className="mt-1 shrink-0 text-[#b8873f]" size={18} aria-hidden /> {wedding.secondaryVenue.timings}
                </p>
              </div>
              <div className="shrink-0">
                <MagneticButton
                  href={mapsDirectionsUrl(wedding.secondaryVenue)}
                  target="_blank"
                  ariaLabel={`Get directions to ${wedding.secondaryVenue.name}`}
                >
                  <Navigation size={16} aria-hidden /> Directions
                </MagneticButton>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
