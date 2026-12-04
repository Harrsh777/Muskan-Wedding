"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Splits text into words and reveals them one by one when scrolled into view.
 * Works with Devanagari too (splits on spaces, never inside a word).
 */
export default function RevealText({
  text,
  as: Tag = "p",
  className = "",
  stagger = 0.06,
  delay = 0,
  start = "top 85%",
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  stagger?: number;
  delay?: number;
  start?: string;
  /** reveal on mount instead of on scroll */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const words = ref.current?.querySelectorAll(".reveal-word > span");
      if (!words?.length) return;
      gsap.from(words, {
        yPercent: 115,
        rotate: 4,
        opacity: 0,
        duration: 0.9,
        stagger,
        delay,
        ease: "power4.out",
        scrollTrigger: immediate ? undefined : { trigger: ref.current, start, once: true },
      });
    },
    { scope: ref },
  );

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="reveal-word" aria-hidden>
          <span>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
