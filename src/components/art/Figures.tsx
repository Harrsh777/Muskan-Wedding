import type { CSSProperties } from "react";
import { round } from "@/lib/random";

type Cls = { className?: string; style?: CSSProperties };

/* ───────────────────────── Peacock (faces right) ───────────────────────── */
export function Peacock({ className = "", style, flip = false }: Cls & { flip?: boolean }) {
  const ox = 150;
  const oy = 182;
  const feathers = Array.from({ length: 11 }).map((_, i) => {
    const a = ((100 + i * 6.8) * Math.PI) / 180;
    const ex = round(ox + Math.cos(a) * 150);
    const ey = round(oy + Math.sin(a) * 112);
    const rot = round((Math.atan2(ey - oy, ex - ox) * 180) / Math.PI + 90);
    return { ex, ey, rot, mx: round(ox + Math.cos(a) * 100), my: round(oy + Math.sin(a) * 76) };
  });
  const base = `M${ox} ${oy - 6}` + feathers.map((f) => `L${f.ex} ${f.ey}`).join("") + "Z";
  return (
    <svg
      viewBox="0 0 240 300"
      className={className}
      style={{ ...(flip ? { transform: "scaleX(-1)" } : {}), ...style }}
      role="img"
      aria-label="Peacock"
    >
      {/* Train */}
      <path d={base} fill="url(#g-tail)" opacity=".92" />
      {feathers.map((f, i) => (
        <g key={i}>
          <path d={`M${ox} ${oy}Q${round((ox + f.ex) / 2 + 6)} ${round((oy + f.ey) / 2 - 6)} ${f.ex} ${f.ey}`} stroke="#9cc27a" strokeWidth=".9" fill="none" opacity=".8" />
          <g className="peacock-eye" style={{ animationDelay: `${(i % 4) * 0.5}s` }} transform={`rotate(${f.rot} ${f.ex} ${f.ey})`}>
            <ellipse cx={f.ex} cy={f.ey} rx="9" ry="12.5" fill="#c79a35" />
            <ellipse cx={f.ex} cy={f.ey + 0.6} rx="7" ry="9.6" fill="#2b8a5c" />
            <ellipse cx={f.ex} cy={f.ey + 1.4} rx="4.6" ry="6.2" fill="#1f6fb5" />
            <ellipse cx={f.ex} cy={f.ey + 2} rx="2.4" ry="3.2" fill="#0b2546" />
          </g>
          <g transform={`rotate(${f.rot} ${f.mx} ${f.my})`} opacity=".85">
            <ellipse cx={f.mx} cy={f.my} rx="6" ry="8" fill="#c79a35" />
            <ellipse cx={f.mx} cy={f.my + 0.6} rx="4" ry="5.6" fill="#1f6fb5" />
            <ellipse cx={f.mx} cy={f.my + 1.2} rx="1.8" ry="2.4" fill="#0b2546" />
          </g>
        </g>
      ))}
      {/* Legs */}
      <path d="M166 184l-3 40m14-40l2 40" stroke="#a88466" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M157 226h12m4 0h12" stroke="#a88466" strokeWidth="2" strokeLinecap="round" />
      {/* Body */}
      <path d="M150 182c-18-20-10-62 18-70 22-6 36 14 30 40-6 22-26 38-48 30z" fill="url(#g-peacock)" />
      <path d="M156 142c10-16 34-12 36 6-6 20-26 24-40 20z" fill="#8a6a3a" opacity=".55" />
      <path d="M162 148c4-3 8-3 12 0m-10 8c4-3 8-3 12 0m-4-16c4-3 8-3 12 0" stroke="#e7d39a" strokeWidth=".9" fill="none" opacity=".8" />
      {/* Neck */}
      <path d="M164 120c-4-28 12-48 18-68l14 4c-4 20-10 40-10 60z" fill="url(#g-peacock)" />
      {/* Head */}
      <g className="peacock-head">
        <path d="M188 40l-8-18m8 18l0-20m0 20l8-18" stroke="#1f6fb5" strokeWidth="1.2" />
        <circle cx="180" cy="21" r="2.6" fill="#2a8fd0" />
        <circle cx="188" cy="19" r="2.6" fill="#2a8fd0" />
        <circle cx="196" cy="21" r="2.6" fill="#2a8fd0" />
        <circle cx="190" cy="48" r="9.5" fill="#1d6fb4" />
        <path d="M186 44c4-3 9-3 12 1-3 3-8 3-12-1z" fill="#fff" />
        <circle cx="192" cy="45" r="1.6" fill="#0b2546" />
        <path d="M198 47l12 4-12 4z" fill="#9a8a6c" />
      </g>
    </svg>
  );
}

/* ─────────────────── Bride & groom, seen from behind ─────────────────── */
export function Couple({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 200 280" className={className} style={style} role="img" aria-label="The bride and groom walking hand in hand">
      <ellipse cx="100" cy="270" rx="92" ry="8" fill="#7a4a2a" opacity=".18" />
      <g className="couple-sway">
        {/* ── Bride ── */}
        <path d="M44 134c-6 46-26 96-38 132 40 14 82 14 122 0-12-36-32-86-38-132z" fill="url(#g-red)" />
        <path d="M58 140c-6 40-16 84-22 126M74 140c0 44 2 86 4 126M86 140c6 40 16 82 24 120" stroke="#e8586b" strokeWidth="1.3" fill="none" opacity=".45" />
        <path d="M22 226q44 14 88 0" stroke="url(#g-gold-h)" strokeWidth="3" fill="none" />
        <path d="M8 262q58 18 118 0" stroke="url(#g-gold-h)" strokeWidth="7" fill="none" />
        <path d="M12 254q54 16 110 0" stroke="#f7d58a" strokeWidth="1.6" strokeDasharray="1 4" strokeLinecap="round" fill="none" />
        <path d="M48 90c-2 18-4 34-4 46h44c0-14-2-30-4-46z" fill="url(#g-skin)" />
        <path d="M48 90c-1 8-2 16-2 24h40c0-8-1-16-2-24z" fill="#a81b34" />
        <path d="M46 114h40" stroke="#e9c784" strokeWidth="1.4" />
        <path d="M48 96l-8 44" stroke="url(#g-skin)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M84 96l16 50" stroke="url(#g-skin)" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M95 132l3-1m-2 5l3-1" stroke="#c81e3a" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="66" cy="66" r="13" fill="#2b1a14" />
        <circle cx="66" cy="81" r="7.5" fill="#2b1a14" />
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return <circle key={i} cx={round(66 + Math.cos(a) * 8.5)} cy={round(81 + Math.sin(a) * 8.5)} r="1.6" fill="#fffdf2" />;
        })}
        <path
          className="dupatta"
          d="M51 70c-3-18 33-20 31 0 10 40 16 90 10 135-16 9-34 7-50-1-2-44 2-94 9-134z"
          fill="#d8364f"
          opacity=".72"
        />
        <path d="M51 70c-3-18 33-20 31 0 10 40 16 90 10 135M51 70c-7 40-11 90-9 134" stroke="#f3d48e" strokeWidth="1.6" fill="none" strokeDasharray="3 2" opacity=".9" />

        {/* ── Groom ── */}
        <path d="M128 202l-3 60m19-60l3 60" stroke="#f3e6cc" strokeWidth="11" strokeLinecap="round" />
        <ellipse cx="124" cy="266" rx="8" ry="3.6" fill="url(#g-gold)" />
        <ellipse cx="148" cy="266" rx="8" ry="3.6" fill="url(#g-gold)" />
        <path d="M112 84c-4 36-6 86-8 128h60c-2-42-4-92-8-128-10-6-34-6-44 0z" fill="url(#g-ivory-cloth)" stroke="#d9c39a" strokeWidth=".8" />
        <path d="M134 118v94" stroke="#d8c39b" strokeWidth="1" />
        <path d="M104 208h60" stroke="#d6ae69" strokeWidth="3.2" />
        <path d="M152 84c-10 30-24 62-42 92l-6-6c16-28 30-58 38-88z" fill="url(#g-maroon)" />
        <path d="M152 84c-10 30-24 62-42 92" stroke="#e9c784" strokeWidth="1.2" fill="none" />
        <path d="M114 90l-12 54" stroke="#f1e3c6" strokeWidth="9" strokeLinecap="round" />
        <path d="M156 90l8 66" stroke="#f1e3c6" strokeWidth="9" strokeLinecap="round" />
        <circle cx="165" cy="160" r="4.4" fill="url(#g-skin)" />
        <rect x="128" y="64" width="12" height="20" rx="4" fill="url(#g-skin)" />
        <circle cx="134" cy="58" r="12" fill="#2b1a14" />
        <path d="M140 56c6 22 8 42 4 62l-8-2c2-18 0-38-4-56z" fill="#e3a352" />
        <path d="M120 58c-3-20 31-22 28 0 0 6-28 6-28 0z" fill="#e9b064" />
        <path d="M122 50c8-4 18-4 24 0M121 56c9-3 19-3 26 0" stroke="#c98a3a" strokeWidth="1.2" fill="none" />
        <circle cx="146" cy="44" r="2.6" fill="url(#g-gold)" />

        {/* joined hands */}
        <circle cx="101" cy="147" r="4.6" fill="url(#g-skin)" />
        <circle cx="103" cy="144" r="4" fill="#d79f78" />
      </g>
    </svg>
  );
}
