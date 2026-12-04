import type { CSSProperties } from "react";
import { round } from "@/lib/random";

type Cls = { className?: string; style?: CSSProperties };

/* ───────────── Left temple door (mirror with scaleX(-1) for the right one) ───────────── */
export function DoorPanel({ className = "", style }: Cls) {
  const studs: [number, number][] = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) studs.push([48 + c * 34, 418 + r * 32]);
  return (
    <svg viewBox="0 0 200 560" className={className} style={style} preserveAspectRatio="none" aria-hidden>
      <path d="M0 560V150C0 70 90 14 200 0v560z" fill="url(#g-maroon)" />
      <path d="M0 560V150C0 70 90 14 200 0" fill="none" stroke="#3d0f1b" strokeWidth="3" />
      <path d="M12 548V154C12 84 96 30 188 16v532z" fill="none" stroke="url(#g-gold)" strokeWidth="3" />
      <path d="M20 540V158C20 92 100 42 180 30v510z" fill="none" stroke="#d6ae69" strokeWidth=".8" opacity=".7" />
      {/* arched top panel */}
      <path d="M30 252V164C30 108 100 66 170 54v198z" fill="#6a1b2e" stroke="#d6ae69" strokeWidth="1.6" />
      <g transform="translate(104 170)">
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-22" rx="7" ry="18" fill="none" stroke="#e8c983" strokeWidth="1.2" transform={`rotate(${i * 30})`} />
        ))}
        <circle r="9" fill="url(#g-gold)" />
        <circle r="34" fill="none" stroke="#d6ae69" strokeWidth="1" strokeDasharray="2 3" />
      </g>
      {/* middle panels */}
      {[30, 104].map((x) => (
        <g key={x}>
          <rect x={x} y="272" width="66" height="112" rx="6" fill="#6a1b2e" stroke="#d6ae69" strokeWidth="1.4" />
          <path d={`M${x + 33} 292l18 36-18 36-18-36z`} fill="none" stroke="#e8c983" strokeWidth="1.3" />
          <circle cx={x + 33} cy="328" r="5" fill="url(#g-gold)" />
        </g>
      ))}
      {/* studded lower panel */}
      <rect x="30" y="402" width="140" height="132" rx="6" fill="#6a1b2e" stroke="#d6ae69" strokeWidth="1.4" />
      {studs.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="url(#g-gold)" stroke="#8a5a22" strokeWidth=".6" />
          <circle cx={x - 1.4} cy={y - 1.4} r="1.4" fill="#fff6da" />
        </g>
      ))}
      {/* half medallion that completes with the other door */}
      <g transform="translate(200 300)">
        {Array.from({ length: 16 }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-30" rx="8" ry="16" fill="url(#g-gold)" stroke="#8a5a22" strokeWidth=".5" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle r="20" fill="#7a2236" stroke="#e8c983" strokeWidth="2" />
        <circle r="9" fill="url(#g-gold)" />
      </g>
      {/* ring handle */}
      <circle cx="170" cy="380" r="10" fill="none" stroke="url(#g-gold)" strokeWidth="3.4" />
      <circle cx="170" cy="368" r="4" fill="url(#g-gold)" />
    </svg>
  );
}

/* ───────────── Sandstone gateway that frames the doors ───────────── */
export function Gateway({ className = "", style }: Cls) {
  const beads = Array.from({ length: 23 }).map((_, i) => {
    const t = i / 22;
    // approximate the inner arch with a quadratic for bead placement
    const x = 70 + t * 360;
    const y = 331 - Math.sin(t * Math.PI) * 120 - (t > 0.5 ? (1 - t) : t) * 30;
    return { x: round(x), y: round(y - 10) };
  });
  return (
    <svg viewBox="0 0 500 700" className={className} style={style} aria-hidden>
      <path
        d="M20 700V300C20 200 140 130 250 116c110 14 230 84 230 184v400h-50V331c0-72-81-122-180-135-99 13-180 63-180 135v369z"
        fill="url(#g-sand)"
        stroke="#b9844e"
        strokeWidth="1.2"
      />
      <path d="M32 700V302C32 212 146 146 250 132c104 14 218 80 218 170v398" fill="none" stroke="url(#g-gold)" strokeWidth="3" />
      <path d="M62 700V331c0-78 86-132 188-146 102 14 188 68 188 146v369" fill="none" stroke="#d6ae69" strokeWidth="1.2" />
      {beads.map((b, i) => (
        <circle key={i} cx={b.x} cy={b.y} r="3.2" fill="url(#g-gold)" />
      ))}
      {/* pillar carvings */}
      {[45, 455].map((x) => (
        <g key={x}>
          {[380, 460, 540, 620].map((y) => (
            <g key={y}>
              <path d={`M${x - 14} ${y}h28`} stroke="#b9844e" strokeWidth="1.2" />
              <path d={`M${x} ${y + 10}l10 20-10 20-10-20z`} fill="none" stroke="#c99a52" strokeWidth="1.2" />
            </g>
          ))}
          <rect x={x - 25} y="680" width="50" height="20" fill="#d2a066" />
        </g>
      ))}
      {/* crown */}
      <path d="M200 124c0-30 22-50 50-62 28 12 50 32 50 62z" fill="url(#g-sand-side)" stroke="#b9844e" strokeWidth="1" />
      <path d="M190 124h120v10H190z" fill="#d2a066" />
      <circle cx="250" cy="56" r="7" fill="url(#g-gold)" />
      <path d="M250 50V28" stroke="#b9844e" strokeWidth="2.4" strokeLinecap="round" />
      <path className="flag" d="M251 29c8 2 16 4 26 6-8 3-16 6-26 9z" fill="url(#g-saffron)" />
      {[45, 455].map((x) => (
        <g key={`k${x}`}>
          <path d={`M${x - 18} 232c0-18 8-28 18-34 10 6 18 16 18 34z`} fill="url(#g-sand-side)" stroke="#b9844e" strokeWidth=".8" />
          <circle cx={x} cy="194" r="4" fill="url(#g-gold)" />
        </g>
      ))}
    </svg>
  );
}

/* ───────────── Carved pillar ───────────── */
export function Pillar({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 120 600" className={className} style={style} preserveAspectRatio="xMidYMax meet" aria-hidden>
      <rect x="6" y="0" width="108" height="22" fill="#d2a066" />
      <path d="M14 22h92l-10 26H24z" fill="url(#g-sand-side)" />
      <rect x="26" y="48" width="68" height="500" fill="url(#g-sand-side)" />
      {[90, 200, 310, 420].map((y) => (
        <g key={y}>
          <rect x="22" y={y} width="76" height="14" fill="#e3b97f" />
          <path d={`M26 ${y + 7}h68`} stroke="#b9844e" strokeWidth="1" strokeDasharray="3 3" />
          <path d={`M60 ${y + 28}l14 26-14 26-14-26z`} fill="none" stroke="#c99a52" strokeWidth="1.3" />
          <circle cx="60" cy={y + 54} r="3" fill="url(#g-gold)" />
        </g>
      ))}
      <path d="M40 48v500M80 48v500" stroke="#c08b52" strokeWidth=".8" opacity=".6" />
      <rect x="14" y="548" width="92" height="22" fill="#d2a066" />
      <rect x="4" y="570" width="112" height="30" fill="url(#g-sand)" />
    </svg>
  );
}

/* ───────────── Palace (venue illustration) ───────────── */
function PalaceBody() {
  const arches = Array.from({ length: 7 }).map((_, i) => 132 + i * 50);
  return (
    <g>
      {/* side towers */}
      {[110, 490].map((x) => (
        <g key={x}>
          <rect x={x - 22} y="140" width="44" height="180" fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".6" />
          <path d={`M${x - 26} 140q0-34 26-46 26 12 26 46z`} fill="url(#g-sand)" stroke="#c08b52" strokeWidth=".6" />
          <path d={`M${x} 94V78`} stroke="#c99a52" strokeWidth="2" />
          <circle cx={x} cy="80" r="3" fill="url(#g-gold)" />
          {[176, 230, 284].map((y) => (
            <path key={y} d={`M${x - 9} ${y + 22}v-14q0-10 9-12 9 2 9 12v14z`} fill="url(#g-shadow)" />
          ))}
        </g>
      ))}
      {/* main block */}
      <rect x="132" y="168" width="336" height="152" fill="url(#g-sand)" stroke="#c08b52" strokeWidth=".6" />
      <rect x="126" y="160" width="348" height="10" fill="#d2a066" />
      <rect x="132" y="170" width="336" height="34" fill="#efd0a2" />
      {Array.from({ length: 12 }).map((_, i) => (
        <path key={i} d={`M${146 + i * 28} 200v-16q0-8 7-10 7 2 7 10v16z`} fill="url(#g-shadow)" opacity=".85" />
      ))}
      {arches.map((x) => (
        <path key={x} d={`M${x + 6} 320v-70q0-26 19-34 19 8 19 34v70z`} fill="url(#g-shadow)" />
      ))}
      <path d="M282 320v-84q0-30 18-40 18 10 18 40v84z" fill="url(#g-door-light)" />
      {/* central dome */}
      <rect x="252" y="122" width="96" height="40" fill="url(#g-sand-side)" />
      <rect x="246" y="116" width="108" height="8" fill="#d2a066" />
      <path d="M250 116c-8-34 26-52 50-82 24 30 58 48 50 82z" fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".8" />
      <path d="M300 34V12" stroke="#c99a52" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="300" cy="16" r="4" fill="url(#g-gold)" />
      {[190, 410].map((x) => (
        <g key={x}>
          <path d={`M${x - 16} 160q0-24 16-32 16 8 16 32z`} fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".6" />
          <circle cx={x} cy="126" r="2.6" fill="url(#g-gold)" />
        </g>
      ))}
      {/* garland swags on the cornice */}
      {Array.from({ length: 8 }).map((_, k) =>
        Array.from({ length: 7 }).map((__, j) => {
          const t = j / 6;
          const x = round(132 + k * 42 + t * 42);
          const y = round(168 + Math.sin(t * Math.PI) * 9);
          return <use key={`${k}-${j}`} href={j % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 3.5} y={y - 3.5} width="7" height="7" />;
        }),
      )}
    </g>
  );
}

export function Palace({ className = "", style }: Cls) {
  return (
    <svg viewBox="0 0 600 400" className={className} style={style} role="img" aria-label="Illustration of the palace venue">
      <defs>
        <linearGradient id="g-pool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfd9d2" />
          <stop offset="1" stopColor="#e7efe4" />
        </linearGradient>
        <clipPath id="clip-pool">
          <rect x="0" y="320" width="600" height="80" />
        </clipPath>
      </defs>
      <rect x="0" y="320" width="600" height="80" fill="url(#g-pool)" />
      <g clipPath="url(#clip-pool)" opacity=".22" transform="translate(0 640) scale(1 -1)">
        <PalaceBody />
      </g>
      <PalaceBody />
      <rect x="0" y="318" width="600" height="5" fill="#e3c08e" />
      {[38, 562].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="250" rx="16" ry="72" fill="#2f5a3a" />
          <ellipse cx={x - 4} cy="240" rx="7" ry="58" fill="#3f7350" opacity=".7" />
          <rect x={x - 2} y="316" width="4" height="8" fill="#6b4a2a" />
        </g>
      ))}
    </svg>
  );
}

/* ───────────── Palace garden vista (countdown backdrop) ───────────── */
export function GardenVista({ className = "", style }: Cls) {
  const hedges = [
    { y: 470, h: 40, xs: [[60, 440], [760, 1140]] },
    { y: 560, h: 56, xs: [[0, 460], [740, 1200]] },
  ];
  return (
    <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className={className} style={style} aria-hidden>
      <defs>
        <linearGradient id="g-garden-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f9dfb0" />
          <stop offset=".55" stopColor="#fff1d8" />
          <stop offset="1" stopColor="#fde3bb" />
        </linearGradient>
        <linearGradient id="g-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fb07a" />
          <stop offset="1" stopColor="#4d7a52" />
        </linearGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#g-garden-sky)" />
      <circle cx="600" cy="330" r="240" fill="url(#g-glow)" />
      <path d="M0 400q150-60 300-20t300-30 300 20 300-10v60H0z" fill="#e9d2b4" opacity=".7" />
      <g transform="translate(470 250) scale(.44)" opacity=".85">
        <PalaceBody />
      </g>
      <path d="M0 420h1200v280H0z" fill="url(#g-lawn)" />
      {/* walkway */}
      <path d="M560 420h80l220 280H340z" fill="#f6e6c9" />
      <path d="M600 420v280" stroke="#e3c08e" strokeWidth="2" strokeDasharray="12 10" />
      {/* water channel */}
      <path d="M588 440h24l20 260h-64z" fill="#bcd8d1" opacity=".85" />
      {hedges.map((row) =>
        row.xs.map(([a, b]) => <rect key={`${row.y}-${a}`} x={a} y={row.y} width={b - a} height={row.h} rx={row.h / 2} fill="#3f6d45" />),
      )}
      {/* flower beds */}
      {[490, 580].map((y, ri) =>
        Array.from({ length: 22 }).map((_, i) => {
          const x = ri === 0 ? 70 + i * 17 : 10 + i * 20;
          return (
            <g key={`${y}-${i}`}>
              <use href={i % 3 ? "#s-rose" : "#s-rose-white"} x={x - 8} y={y - 12} width="16" height="16" />
              <use href={i % 3 ? "#s-rose" : "#s-jasmine"} x={1200 - x - 8} y={y - 12} width="16" height="16" />
            </g>
          );
        }),
      )}
      {/* cypress rows */}
      {[130, 260, 380, 820, 940, 1070].map((x, i) => (
        <g key={x}>
          <ellipse cx={x} cy={430 - (i % 3 === 2 ? 0 : 10)} rx="18" ry="70" fill="#2f5a3a" />
          <ellipse cx={x - 5} cy="420" rx="7" ry="54" fill="#477c55" opacity=".6" />
        </g>
      ))}
      {/* lamp posts with diyas */}
      {[470, 730].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="520" width="6" height="110" fill="url(#g-gold)" />
          <path d={`M${x - 14} 522h28l-6-14h-16z`} fill="url(#g-gold)" />
          <circle cx={x} cy="500" r="30" fill="url(#g-glow)" className="flame-glow" />
          <path className="flame" d={`M${x} 488c4 7 7 11 7 15a7 7 0 0 1-14 0c0-4 3-8 7-15z`} fill="url(#g-flame)" />
        </g>
      ))}
    </svg>
  );
}
