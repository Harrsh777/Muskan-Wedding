"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ScrollTrigger } from "@/lib/gsap";

const items = [
  { id: "home", label: "Home" },
  { id: "invitation", label: "Invitation" },
  { id: "story", label: "Our Story" },
  { id: "events", label: "Celebrations" },
  { id: "countdown", label: "Countdown" },
  { id: "venue", label: "Venue" },
  { id: "family", label: "Family" },
  { id: "rsvp", label: "RSVP" },
];

/** Discreet diamond navigation on large screens. */
export default function SideNav({ onNavigate }: { onNavigate: (id: string) => void }) {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const triggers = items
      .map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return ScrollTrigger.create({
          trigger: el,
          start: "top center",
          end: "bottom center",
          onToggle: (self) => self.isActive && setActive(id),
        });
      })
      .filter(Boolean);
    return () => triggers.forEach((t) => t?.kill());
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.8 }}
      className="fixed top-1/2 right-5 z-[70] hidden -translate-y-1/2 flex-col gap-4 lg:flex"
      aria-label="Sections"
    >
      {items.map(({ id, label }) =>
        document.getElementById(id) ? (
          <button key={id} type="button" onClick={() => onNavigate(id)} className="group relative flex items-center justify-end" aria-label={label}>
            <span className="pointer-events-none absolute right-6 translate-x-2 font-serif text-sm whitespace-nowrap text-[#812e42] italic opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">
              {label}
            </span>
            <span
              className="block h-2.5 w-2.5 rotate-45 border border-[#b8873f] transition-all duration-500"
              style={{
                background: active === id ? "linear-gradient(135deg,#fff1c9,#d6ae69)" : "transparent",
                transform: `rotate(45deg) scale(${active === id ? 1.35 : 1})`,
                boxShadow: active === id ? "0 0 12px rgba(214,174,105,.8)" : "none",
              }}
            />
          </button>
        ) : null,
      )}
    </motion.nav>
  );
}
