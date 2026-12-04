import type { CSSProperties } from "react";
import { round, seeded } from "@/lib/random";

type Cls = { className?: string; style?: CSSProperties };

/* ───────────────────── Bell ───────────────────── */
export function Bell({ className = "", style, delay = 0 }: Cls & { delay?: number }) {
  return (
    <svg viewBox="0 0 40 60" className={`swing ${className}`} style={{ animationDelay: `${delay}s`, ...style }} aria-hidden>
      <use href="#s-bell" />
    </svg>
  );
}

/* ───────────────────── Diya ───────────────────── */
export function Diya({ className = "", style, delay = 0 }: Cls & { delay?: number }) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden>
      <circle cx="30" cy="24" r="22" fill="url(#g-glow)" className="flame-glow" style={{ animationDelay: `${delay}s` }} />
      <path
        className="flame"
        style={{ animationDelay: `${delay}s` }}
        d="M30 8c4 7 7 11 7 16a7 7 0 0 1-14 0c0-5 3-9 7-16z"
        fill="url(#g-flame)"
      />
      <path d="M30 18c1.6 3 2.6 5 2.6 7a2.6 2.6 0 0 1-5.2 0c0-2 1-4 2.6-7z" fill="#fffbe9" opacity=".9" className="flame" />
      <path d="M8 36c2 10 10 15 22 15s20-5 22-15c-6 3-14 4-22 4S14 39 8 36z" fill="#c8662c" />
      <path d="M8 36c6 3 14 4 22 4s16-1 22-4c-2 3-10 6-22 6S10 39 8 36z" fill="#e98c3f" />
      <path d="M14 44c4 3 9 4 16 4s12-1 16-4" stroke="#f4b76a" strokeWidth="1.2" fill="none" strokeDasharray="2 2.5" />
      <ellipse cx="30" cy="54" rx="10" ry="2.5" fill="#8c3d1c" opacity=".35" />
    </svg>
  );
}

/* ───────────────── Vertical marigold strand ───────────────── */
export function Garland({
  count = 10,
  bell = true,
  className = "",
  style,
  delay = 0,
}: Cls & { count?: number; bell?: boolean; delay?: number }) {
  const step = 15;
  const h = count * step + (bell ? 46 : 10);
  return (
    <svg
      viewBox={`0 0 30 ${h}`}
      className={`swing-soft ${className}`}
      style={{ animationDelay: `${delay}s`, ...style }}
      aria-hidden
    >
      <line x1="15" y1="0" x2="15" y2={count * step} stroke="#7a4a1d" strokeWidth=".8" />
      {Array.from({ length: count }).map((_, i) => {
        const id = i % 5 === 4 ? "#s-rose" : i % 2 ? "#s-marigold-y" : "#s-marigold-o";
        return <use key={i} href={id} x="5" y={i * step} width="20" height="20" />;
      })}
      {bell && <use href="#s-bell" x="5" y={count * step + 2} width="20" height="32" />}
      {!bell && <use href="#s-leaf" x="11" y={count * step + 2} width="8" height="12" />}
    </svg>
  );
}

/* ─────────────── Swag garland band (toran) ─────────────── */
function Swag({ withBell, i }: { withBell: boolean; i: number }) {
  const pts: { x: number; y: number }[] = [];
  const n = 11;
  for (let k = 0; k <= n; k++) {
    const t = k / n;
    pts.push({ x: round(6 + t * 148), y: round(6 + Math.sin(t * Math.PI) * 32) });
  }
  return (
    <svg viewBox="0 0 160 110" className="h-full w-auto shrink-0" aria-hidden>
      <path d="M6 6 Q80 74 154 6" stroke="#7a4a1d" strokeWidth=".8" fill="none" />
      {pts.map((p, k) => (
        <use
          key={k}
          href={k % 4 === 2 ? "#s-rose" : (k + i) % 2 ? "#s-marigold-y" : "#s-marigold-o"}
          x={p.x - 8}
          y={p.y - 8}
          width="16"
          height="16"
        />
      ))}
      <g className="swing-soft" style={{ animationDelay: `${i * 0.4}s` }}>
        <line x1="154" y1="6" x2="154" y2="40" stroke="#7a4a1d" strokeWidth=".7" />
        {[0, 1, 2].map((k) => (
          <use key={k} href={k % 2 ? "#s-marigold-y" : "#s-marigold-o"} x="147" y={8 + k * 11} width="14" height="14" />
        ))}
        {withBell ? (
          <use href="#s-bell" x="145" y="42" width="18" height="27" />
        ) : (
          <use href="#s-leaf" x="150" y="42" width="8" height="14" />
        )}
      </g>
    </svg>
  );
}

export function GarlandBand({
  className = "",
  height = 84,
  bells = true,
  count = 14,
}: {
  className?: string;
  height?: number;
  bells?: boolean;
  count?: number;
}) {
  return (
    <div className={`pointer-events-none flex justify-center overflow-hidden ${className}`} style={{ height }} aria-hidden>
      {Array.from({ length: count }).map((_, i) => (
        <Swag key={i} i={i} withBell={bells && i % 2 === 0} />
      ))}
    </div>
  );
}

/* ───────────────────── Flower tree in golden urn ───────────────────── */
export function FlowerTree({
  variant = "pink",
  seed = 1,
  className = "",
  style,
}: Cls & { variant?: "pink" | "white" | "mixed"; seed?: number }) {
  const r = seeded(seed);
  const flowers = Array.from({ length: 34 }).map(() => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 40;
    return { x: round(60 + Math.cos(a) * d), y: round(78 + Math.sin(a) * d * 0.9), s: round(11 + r() * 7), k: r() };
  });
  const pick = (k: number) =>
    variant === "white" ? (k > 0.5 ? "#s-jasmine" : "#s-rose-white") : variant === "pink" ? (k > 0.3 ? "#s-rose" : "#s-rose-white") : k > 0.5 ? "#s-rose" : "#s-jasmine";
  return (
    <svg viewBox="0 0 120 220" className={className} style={style} aria-hidden>
      <ellipse cx="60" cy="214" rx="34" ry="5" fill="#7a5530" opacity=".25" />
      <path d="M58 120c-1 30 0 50 2 72M62 140c6-6 10-8 14-8" stroke="#6b4a2a" strokeWidth="3" fill="none" />
      <circle cx="60" cy="80" r="46" fill="url(#g-leaf)" />
      {flowers.map((f, i) => (
        <use key={i} href={pick(f.k)} x={f.x - f.s / 2} y={f.y - f.s / 2} width={f.s} height={f.s} />
      ))}
      {/* urn */}
      <path d="M36 176h48l-4 6c6 4 8 10 6 16l-6 10H40l-6-10c-2-6 0-12 6-16z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth=".8" />
      <path d="M32 172h56v6H32z" fill="url(#g-gold-h)" />
      <path d="M44 192h32" stroke="#fff3cf" strokeWidth="1.2" opacity=".7" />
      <path d="M42 200c6 3 30 3 36 0" stroke="#9c6c2c" strokeWidth="1" fill="none" />
    </svg>
  );
}

/* ───────────────────── Lotus ornament divider ───────────────────── */
export function OrnateDivider({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 320 40" className={className} style={style} aria-hidden>
      <path d="M4 20h112M204 20h112" stroke="#d6ae69" strokeWidth="1.2" />
      <path d="M40 20c20-10 40-10 60 0M220 20c20-10 40-10 60 0" stroke="#d6ae69" strokeWidth=".8" fill="none" />
      <circle cx="120" cy="20" r="2.4" fill="#d6ae69" />
      <circle cx="200" cy="20" r="2.4" fill="#d6ae69" />
      <g fill="url(#g-gold)" stroke="#a87b37" strokeWidth=".6">
        <path d="M160 4c6 6 8 12 0 26-8-14-6-20 0-26z" />
        <path d="M160 30c-6-10-14-14-26-12 6 8 14 12 26 12z" />
        <path d="M160 30c6-10 14-14 26-12-6 8-14 12-26 12z" />
        <path d="M160 30c-10-4-20-2-30 6 10 2 20 0 30-6z" opacity=".8" />
        <path d="M160 30c10-4 20-2 30 6-10 2-20 0-30-6z" opacity=".8" />
      </g>
    </svg>
  );
}

/* ───────────────────── Mandala (generated) ───────────────────── */
export function Mandala({ className = "", style, stroke = "#d6ae69" }: Cls & { stroke?: string }) {
  const ring = (n: number, r: number, rx: number, ry: number) =>
    Array.from({ length: n }).map((_, i) => (
      <ellipse key={`${r}-${i}`} cx="0" cy={-r} rx={rx} ry={ry} transform={`rotate(${round((360 / n) * i)})`} />
    ));
  return (
    <svg viewBox="-110 -110 220 220" className={className} style={style} aria-hidden>
      <g fill="none" stroke={stroke} strokeWidth=".7">
        <circle r="104" />
        <circle r="98" strokeDasharray="2 3" />
        {ring(32, 88, 5, 12)}
        <circle r="74" />
        {ring(24, 62, 7, 14)}
        <circle r="46" strokeDasharray="1 2" />
        {ring(16, 34, 6, 12)}
        <circle r="20" />
        {ring(8, 12, 4, 8)}
        <circle r="4" fill={stroke} />
      </g>
    </svg>
  );
}

/* ───────────────────── Ganesha emblem ───────────────────── */
export function Ganesha({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 100 112" className={className} style={style} role="img" aria-label="Lord Ganesha">
      <g fill="none" stroke="#c3974f" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        {/* crown */}
        <path d="M37 33l3-13 5 7 5-13 5 13 5-7 3 13" />
        <path d="M36 34h28" />
        {/* head + ears */}
        <path d="M38 36c-3 4-4 9-3 14M62 36c3 4 4 9 3 14" />
        <path d="M37 38c-12-6-24 2-22 14 2 10 12 13 20 8" />
        <path d="M63 38c12-6 24 2 22 14-2 10-12 13-20 8" />
        <path d="M22 48c3-4 7-4 10-1M78 48c-3-4-7-4-10-1" strokeWidth="1.6" />
        {/* eyes */}
        <path d="M42 46c2-1.6 4-1.6 6 0M52 46c2-1.6 4-1.6 6 0" strokeWidth="1.8" />
        {/* trunk */}
        <path d="M46 52c0 10 2 18-2 26-3 6-1 12 5 12 5 0 7-5 4-8" />
        <path d="M54 52c0 8 0 14 3 20" />
        {/* tusk */}
        <path d="M58 60l5 5" strokeWidth="2" />
        {/* body hint + lotus seat */}
        <path d="M30 76c-4 8-4 16 0 22M70 76c4 8 4 16 0 22" strokeWidth="2" />
        <path d="M24 102c8-8 18-8 26 0 8-8 18-8 26 0" />
        <path d="M30 106h40" />
      </g>
      {/* tilak + jewels */}
      <path d="M50 38v6" stroke="#b5332f" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="50" cy="16" r="2.6" fill="#b5332f" />
      <circle cx="40" cy="22" r="1.6" fill="#d6ae69" />
      <circle cx="60" cy="22" r="1.6" fill="#d6ae69" />
      <circle cx="50" cy="92" r="3.4" fill="url(#g-gold)" />
    </svg>
  );
}

/* ───────────────────── Corner flourish for frames ───────────────────── */
export function CornerFlourish({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 80 80" className={className} style={style} aria-hidden>
      <g fill="none" stroke="url(#g-gold)" strokeWidth="1.6" strokeLinecap="round">
        <path d="M4 76V20C4 10 10 4 20 4h56" />
        <path d="M10 70V24c0-8 6-14 14-14h46" strokeWidth=".9" />
        <path d="M20 20c10 0 16 6 16 16-10 0-16-6-16-16z" fill="#f3dfae" />
        <path d="M36 36c6 6 14 8 22 6M36 36c6 6 8 14 6 22" />
        <circle cx="62" cy="42" r="2.4" fill="#d6ae69" />
        <circle cx="42" cy="62" r="2.4" fill="#d6ae69" />
      </g>
    </svg>
  );
}

/* ───────────────────── Floating rose petal (static SVG) ───────────────────── */
export function Petal({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 20 24" className={className} style={style} aria-hidden>
      <path d="M10 1C16 6 19 12 17 18c-2 4-5 5-7 5s-5-1-7-5C1 12 4 6 10 1z" fill="url(#g-rose)" />
    </svg>
  );
}
