"use client";

import { motion } from "framer-motion";
import { Music2, VolumeX } from "lucide-react";

export default function MusicToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, type: "spring", stiffness: 200, damping: 16 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className="fixed right-4 bottom-4 z-[70] grid h-14 w-14 place-items-center rounded-full text-[#5a1a2b] sm:right-6 sm:bottom-6"
      style={{
        background: "radial-gradient(circle at 35% 30%, #fff6dc, #e9c784 55%, #b8873f)",
        boxShadow: "0 8px 24px -8px rgba(129,46,66,.45), 0 0 0 1px rgba(255,246,220,.8) inset",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
      aria-label={playing ? "Pause music" : "Play music"}
      aria-pressed={playing}
    >
      {playing && (
        <span className="absolute inset-0 rounded-full border border-[#d6ae69]" style={{ animation: "glow-pulse 1.8s ease-out infinite" }} />
      )}
      {playing ? (
        <span className="flex h-5 items-end gap-[3px]" aria-hidden>
          {[0, 0.2, 0.4, 0.1].map((d, i) => (
            <motion.span
              key={i}
              className="w-[3px] rounded-full bg-[#812e42]"
              animate={{ height: ["30%", "100%", "45%", "80%", "30%"] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: d, ease: "easeInOut" }}
            />
          ))}
        </span>
      ) : (
        <span className="relative">
          <Music2 size={20} />
          <VolumeX size={12} className="absolute -right-2 -bottom-1" />
        </span>
      )}
    </motion.button>
  );
}
