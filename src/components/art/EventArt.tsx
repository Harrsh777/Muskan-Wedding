import type { EventTheme } from "@/config/wedding";
import { round } from "@/lib/random";

function MehendiHand() {
  return (
    <svg viewBox="0 0 160 170" className="h-full w-full" aria-hidden>
      <circle cx="80" cy="90" r="70" fill="#f6e7c3" opacity=".15" />
      <path
        d="M60 164l-2-34c-12-8-22-20-28-34-2-6 4-10 9-6l13 16V48c0-6 10-6 10 0l1 36 3-48c0-6 10-6 10 0v46l4-44c0-6 10-6 10 0l-2 46 6-34c1-6 10-5 9 1l-5 49c-2 20-6 32-4 52z"
        fill="#f3cfae"
        stroke="#c98b62"
        strokeWidth="1.2"
      />
      <g fill="none" stroke="#8f3a1c" strokeWidth="1.1" strokeLinecap="round">
        <circle cx="76" cy="112" r="12" />
        <circle cx="76" cy="112" r="6" />
        {Array.from({ length: 10 }).map((_, i) => (
          <ellipse key={i} cx="76" cy="97" rx="2.6" ry="4" transform={`rotate(${i * 36} 76 112)`} />
        ))}
        <path d="M54 52h6M54 60h6M65 42h6M65 50h6M79 44h6M79 52h6M93 54h6M93 62h6" />
        <path d="M54 70c2 3 4 3 6 0M65 64c2 3 4 3 6 0M79 66c2 3 4 3 6 0M93 74c2 3 4 3 6 0" />
        <path d="M62 140c6 4 22 4 28 0M60 150c8 5 26 5 32 0" />
        <path d="M38 98c4 2 6 6 6 10" />
      </g>
      {[[60, 136], [70, 144], [82, 144], [92, 136], [76, 130]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.3" fill="#8f3a1c" />
      ))}
    </svg>
  );
}

function HaldiBowl() {
  return (
    <svg viewBox="0 0 160 170" className="h-full w-full" aria-hidden>
      <g className="spin-slow" style={{ transformOrigin: "80px 80px" }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <path key={i} d="M80 8v18" stroke="#fff3c4" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${i * 22.5} 80 80)`} opacity=".8" />
        ))}
      </g>
      <circle cx="80" cy="80" r="44" fill="#ffe27a" opacity=".45" />
      <path d="M22 98c6 40 110 40 116 0z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth="1" />
      <path d="M40 124c20 8 60 8 80 0" stroke="#9c6c2c" strokeWidth="1" fill="none" />
      <ellipse cx="80" cy="98" rx="58" ry="14" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth="1" />
      <ellipse cx="80" cy="97" rx="50" ry="10" fill="#f2b311" />
      <ellipse cx="72" cy="95" rx="22" ry="4" fill="#ffd654" opacity=".8" />
      {[[52, 92], [70, 100], [98, 92], [110, 99], [84, 90]].map(([x, y], i) => (
        <use key={i} href={i % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 8} y={y - 8} width="16" height="16" />
      ))}
      <path d="M126 140c8-2 14 2 16 8M118 146c6 0 10 4 10 8" stroke="#d98b1a" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="80" cy="140" rx="48" ry="5" fill="#9c6c2c" opacity=".25" />
    </svg>
  );
}

function SangeetDholak() {
  const notes = [
    [28, 40, 0],
    [128, 28, 0.6],
    [110, 54, 1.2],
    [44, 22, 1.8],
  ];
  return (
    <svg viewBox="0 0 160 170" className="h-full w-full" aria-hidden>
      {notes.map(([x, y, d], i) => (
        <g key={i} style={{ animation: `swing 2.6s ease-in-out ${d}s infinite`, transformBox: "fill-box", transformOrigin: "50% 100%" }}>
          <ellipse cx={x} cy={y + 18} rx="6" ry="4.4" fill="#812e42" transform={`rotate(-20 ${x} ${y + 18})`} />
          <path d={`M${x + 5} ${y + 17}V${y}c6 2 10 6 10 12`} stroke="#812e42" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M30 76c0-16 100-16 100 0v44c0 16-100 16-100 0z" fill="url(#g-maroon)" />
      <path d="M32 82c20 10 76 10 96 0M32 114c20 10 76 10 96 0" stroke="#e9c784" strokeWidth="2" fill="none" />
      {Array.from({ length: 9 }).map((_, i) => {
        const x = round(38 + i * 10.5);
        return <path key={i} d={`M${x} 86l5 26`} stroke="#f3dfae" strokeWidth="1.2" />;
      })}
      <ellipse cx="30" cy="98" rx="9" ry="24" fill="#f6e7c9" stroke="#9c6c2c" strokeWidth="2" />
      <ellipse cx="130" cy="98" rx="9" ry="24" fill="#f6e7c9" stroke="#9c6c2c" strokeWidth="2" />
      <path d="M24 130l-6 10M136 130l6 10" stroke="#d6ae69" strokeWidth="2" strokeLinecap="round" />
      <use href="#s-marigold-o" x="12" y="134" width="14" height="14" />
      <use href="#s-marigold-y" x="134" y="134" width="14" height="14" />
    </svg>
  );
}

function Mandap() {
  return (
    <svg viewBox="0 0 220 180" className="h-full w-full" aria-hidden>
      <circle cx="110" cy="124" r="70" fill="url(#g-glow)" className="flame-glow" />
      {/* canopy */}
      <path d="M30 56c20-30 140-30 160 0z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth="1" />
      <path d="M86 30c0-12 12-20 24-24 12 4 24 12 24 24z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth="1" />
      <circle cx="110" cy="4" r="3.4" fill="#ffd36a" />
      <rect x="24" y="56" width="172" height="8" fill="#a87b37" />
      {/* drapes */}
      <path d="M28 64c20 24 52 24 72 0M120 64c20 24 52 24 72 0" fill="#ebc4c4" opacity=".9" />
      <path d="M28 64c20 24 52 24 72 0M120 64c20 24 52 24 72 0" stroke="#d6ae69" strokeWidth="1.2" fill="none" />
      {Array.from({ length: 12 }).map((_, i) => {
        const t = i / 11;
        const x = round(28 + t * 164);
        const y = round(64 + Math.abs(Math.sin(t * Math.PI * 2)) * 10);
        return <use key={i} href={i % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 5} y={y - 5} width="10" height="10" />;
      })}
      {/* pillars */}
      {[34, 186].map((x) => (
        <g key={x}>
          <rect x={x - 5} y="64" width="10" height="100" fill="url(#g-gold)" />
          <rect x={x - 8} y="160" width="16" height="8" fill="#a87b37" />
          {Array.from({ length: 6 }).map((_, k) => (
            <use key={k} href={k % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 5} y={70 + k * 14} width="10" height="10" />
          ))}
        </g>
      ))}
      {/* agni kund */}
      <path d="M84 150h52l-6 18H90z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth="1" />
      <rect x="80" y="144" width="60" height="7" fill="#a87b37" />
      <path className="flame" d="M110 104c10 14 16 24 16 32a16 16 0 0 1-32 0c0-8 6-18 16-32z" fill="url(#g-flame)" />
      <path className="flame" style={{ animationDelay: ".4s" }} d="M98 122c5 8 8 12 8 17a8 8 0 0 1-16 0c0-5 3-9 8-17z" fill="url(#g-flame)" />
      <path className="flame" style={{ animationDelay: ".8s" }} d="M122 122c5 8 8 12 8 17a8 8 0 0 1-16 0c0-5 3-9 8-17z" fill="url(#g-flame)" />
      <use href="#s-rose" x="60" y="156" width="14" height="14" />
      <use href="#s-rose" x="146" y="156" width="14" height="14" />
    </svg>
  );
}

export function EventArt({ theme }: { theme: EventTheme }) {
  if (theme === "mehendi") return <MehendiHand />;
  if (theme === "haldi") return <HaldiBowl />;
  if (theme === "sangeet") return <SangeetDholak />;
  return <Mandap />;
}
