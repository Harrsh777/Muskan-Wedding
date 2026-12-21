"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { type WeddingConfig } from "@/config/wedding";
import { WeddingProvider, useWedding, type WeddingSide } from "./WeddingContext";
import SvgDefs from "./art/Defs";
import PetalCanvas from "./ambient/PetalCanvas";
import MusicToggle from "./ui/MusicToggle";
import SideNav from "./ui/SideNav";
import Opening from "./sections/Opening";
import Hero from "./sections/Hero";
import Invitation from "./sections/Invitation";
import LoveStory from "./sections/LoveStory";
import Events from "./sections/Events";
import Countdown from "./sections/Countdown";
import Venue from "./sections/Venue";
import Rsvp from "./sections/Rsvp";
import Family from "./sections/Family";
import Finale from "./sections/Finale";

function ExperienceInner({ wedding }: { wedding: WeddingConfig }) {
  const [entered, setEntered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [musicReady, setMusicReady] = useState(Boolean(wedding.music.src));
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  /* Smooth scrolling, synced with ScrollTrigger */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.2 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  /* Lock the page until the doors open */
  useEffect(() => {
    const root = document.documentElement;
    if (!entered) {
      root.classList.add("no-scroll");
      lenisRef.current?.stop();
    } else {
      root.classList.remove("no-scroll");
      lenisRef.current?.start();
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [entered]);

  /* Background music */
  useEffect(() => {
    if (!wedding.music.src) return;
    const a = new Audio(wedding.music.src);
    a.loop = true;
    a.preload = "none";
    a.volume = 0;
    a.addEventListener("error", () => setMusicReady(false));
    audioRef.current = a;
    return () => {
      a.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeTo = (a: HTMLAudioElement, vol: number, then?: () => void) =>
    gsap.to(a, { volume: vol, duration: 1.4, ease: "sine.inOut", onComplete: then });

  const play = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    a.play()
      .then(() => {
        setPlaying(true);
        fadeTo(a, wedding.music.volume);
      })
      .catch(() => setPlaying(false)); // autoplay blocked or file missing: the toggle stays available
  }, []);

  const toggleMusic = useCallback(() => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) play();
    else {
      setPlaying(false);
      fadeTo(a, 0, () => a.pause());
    }
  }, [play]);

  const handleEnter = useCallback(() => {
    play();
  }, [play]);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration: 1.6 });
    else el.scrollIntoView({ behavior: "smooth" });
  }, []);

  /* Generic depth parallax: any element with data-speed drifts relative to its section */
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>("[data-speed]").forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0");
        const trigger = el.closest("section") ?? el;
        gsap.fromTo(
          el,
          { y: () => -speed * 120 },
          { y: () => speed * 120, ease: "none", scrollTrigger: { trigger, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } },
        );
      });
    },
    { scope: mainRef },
  );

  return (
    <>
      <SvgDefs />
      <PetalCanvas />
      <Opening onBegin={handleEnter} onDone={() => setEntered(true)} />
      <div ref={mainRef} aria-hidden={!entered}>
        <main>
          <Hero entered={entered} onScrollCue={() => scrollTo("invitation")} />
          <Invitation />
          <LoveStory />
          <Events />
          <Countdown />
          <Venue />
          {wedding.family && <Family />}
          {wedding.rsvp.enabled && <Rsvp />}
          <Finale />
        </main>
      </div>
      {entered && <SideNav onNavigate={scrollTo} />}
      {entered && musicReady && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </>
  );
}

function ExperienceConsumer() {
  const wedding = useWedding();
  return <ExperienceInner wedding={wedding} />;
}

export default function Experience({ side }: { side?: WeddingSide }) {
  return (
    <WeddingProvider side={side}>
      <ExperienceConsumer />
    </WeddingProvider>
  );
}
