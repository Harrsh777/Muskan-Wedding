import type { CSSProperties, ReactNode } from "react";
import { round } from "@/lib/random";

/** One Nagara-style spire. Drawn as a curved tower with ribs, a centre band, amalaka and kalash. */
function Shikhara({ cx, base, w, h, ribs = 9, kalash = true }: { cx: number; base: number; w: number; h: number; ribs?: number; kalash?: boolean }) {
  const top = base - h;
  const hw = w / 2;
  const outline = `M${cx - hw} ${base}C${cx - hw} ${base - h * 0.55} ${cx - w * 0.22} ${base - h * 0.93} ${cx} ${top}C${cx + w * 0.22} ${base - h * 0.93} ${cx + hw} ${base - h * 0.55} ${cx + hw} ${base}Z`;
  const bw = w * 0.15;
  const band = `M${cx - bw} ${base}C${cx - bw} ${base - h * 0.6} ${cx - bw * 0.5} ${base - h * 0.95} ${cx} ${top + 2}C${cx + bw * 0.5} ${base - h * 0.95} ${cx + bw} ${base - h * 0.6} ${cx + bw} ${base}Z`;
  const shade = `M${cx} ${top}C${cx + w * 0.22} ${base - h * 0.93} ${cx + hw} ${base - h * 0.55} ${cx + hw} ${base}H${cx + bw}C${cx + bw} ${base - h * 0.6} ${cx + bw * 0.5} ${base - h * 0.95} ${cx} ${top}Z`;
  const lines: ReactNode[] = [];
  for (let i = 1; i <= ribs; i++) {
    const t = i / (ribs + 1);
    const y = round(base - h * t);
    const half = round(hw * Math.pow(1 - Math.pow(t, 2.3), 0.62));
    lines.push(<path key={`r${i}`} d={`M${round(cx - half)} ${y}H${round(cx + half)}`} stroke="#b9844e" strokeWidth="1.1" opacity=".55" />);
    lines.push(<path key={`h${i}`} d={`M${round(cx - half)} ${y - 1.6}H${round(cx + half)}`} stroke="#fff2d8" strokeWidth=".8" opacity=".7" />);
  }
  const ar = w * 0.14;
  return (
    <g>
      <path d={outline} fill="url(#g-sand)" stroke="#c08b52" strokeWidth=".8" />
      <path d={shade} fill="#a8703d" opacity=".16" />
      {lines}
      <path d={band} fill="url(#g-sand-side)" opacity=".85" />
      <ellipse cx={cx} cy={top} rx={ar} ry={ar * 0.34} fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth=".6" />
      {kalash && (
        <>
          <circle cx={cx} cy={top - ar * 0.55} r={ar * 0.32} fill="url(#g-gold)" />
          <path d={`M${cx} ${top - ar * 0.85}V${top - ar * 1.4}`} stroke="#c99a52" strokeWidth={Math.max(1, w * 0.012)} strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

function SwagGarland({ x1, x2, y, sag = 14 }: { x1: number; x2: number; y: number; sag?: number }) {
  const n = Math.max(4, Math.round((x2 - x1) / 7));
  return (
    <g>
      {Array.from({ length: n + 1 }).map((_, k) => {
        const t = k / n;
        const x = round(x1 + (x2 - x1) * t);
        const yy = round(y + Math.sin(t * Math.PI) * sag);
        return <use key={k} href={k % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 4.5} y={yy - 4.5} width="9" height="9" />;
      })}
    </g>
  );
}

function Strand({ x, y, n = 6 }: { x: number; y: number; n?: number }) {
  return (
    <g>
      {Array.from({ length: n }).map((_, k) => (
        <use key={k} href={k === n - 1 ? "#s-rose" : k % 2 ? "#s-marigold-y" : "#s-marigold-o"} x={x - 4} y={y + k * 7} width="8" height="8" />
      ))}
    </g>
  );
}

function RoseCluster({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const pts = [
    [0, 0, "#s-rose"],
    [-7, 3, "#s-rose-white"],
    [7, 3, "#s-rose"],
    [-3, -6, "#s-jasmine"],
    [4, -5, "#s-rose-white"],
  ] as const;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <use href="#s-leaf" x="-14" y="-2" width="7" height="12" transform="rotate(-50 -10 4)" />
      <use href="#s-leaf" x="8" y="-2" width="7" height="12" transform="rotate(50 12 4)" />
      {pts.map(([dx, dy, id], i) => (
        <use key={i} href={id} x={dx - 5} y={dy - 5} width="10" height="10" />
      ))}
    </g>
  );
}

export default function Temple({ className = "", style, simple = false }: { className?: string; style?: CSSProperties; simple?: boolean }) {
  const pillars = [122, 172, 222, 378, 428, 478];
  const bays: [number, number][] = [
    [134, 172],
    [184, 222],
    [390, 428],
    [440, 478],
  ];
  const steps = 6;
  return (
    <svg viewBox="0 0 600 640" className={className} style={style} role="img" aria-label="A grand sandstone temple decorated with marigold garlands">
      {/* Spires: back → front */}
      <g data-temple="spires">
        <Shikhara cx={172} base={346} w={84} h={124} ribs={5} />
        <Shikhara cx={428} base={346} w={84} h={124} ribs={5} />
        <Shikhara cx={236} base={342} w={104} h={186} ribs={7} />
        <Shikhara cx={364} base={342} w={104} h={186} ribs={7} />
        <Shikhara cx={300} base={342} w={172} h={278} ribs={11} kalash={false} />
        {/* kalash + flag on the main spire */}
        <circle cx="300" cy="52" r="7" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth=".6" />
        <path d="M300 46V8" stroke="#8a5a2a" strokeWidth="2" strokeLinecap="round" />
        <path className="flag" d="M301 9c10 2 22 4 38 8-12 4-24 8-38 13z" fill="url(#g-saffron)" />
        <text x="309" y="22" fontSize="7" fill="#fff3cf" fontFamily="serif">ॐ</text>
      </g>

      {/* Side wings with chhatri domes */}
      {[83, 517].map((cx) => (
        <g key={cx}>
          <rect x={cx - 27} y="404" width="54" height="96" fill="url(#g-sand)" stroke="#c08b52" strokeWidth=".6" />
          <path d={`M${cx - 14} 498V448Q${cx - 14} 430 ${cx} 426Q${cx + 14} 430 ${cx + 14} 448V498Z`} fill="url(#g-shadow)" opacity=".85" />
          <rect x={cx - 31} y="398" width="62" height="7" fill="#d2a066" />
          <path d={`M${cx - 23} 398Q${cx - 23} 368 ${cx} 358Q${cx + 23} 368 ${cx + 23} 398Z`} fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".6" />
          <path d={`M${cx} 358V344`} stroke="#c99a52" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx} cy="346" r="3" fill="url(#g-gold)" />
          {!simple && <SwagGarland x1={cx - 22} x2={cx + 22} y={410} sag={8} />}
        </g>
      ))}

      {/* Mandapa body */}
      <rect x="110" y="340" width="380" height="160" fill="url(#g-sand)" />
      <rect x="100" y="334" width="400" height="12" fill="#d2a066" />
      <path d="M100 334h400" stroke="#fff1d6" strokeWidth="1.2" />
      <rect x="110" y="346" width="380" height="14" fill="#e9c592" />
      {Array.from({ length: 32 }).map((_, i) => (
        <circle key={i} cx={116 + i * 12} cy="353" r="3" fill="none" stroke="#b9844e" strokeWidth=".8" opacity=".7" />
      ))}

      {bays.map(([a, b]) => {
        const m = (a + b) / 2;
        return <path key={a} d={`M${a} 498V394Q${a} 374 ${m} 368Q${b} 374 ${b} 394V498Z`} fill="url(#g-shadow)" opacity=".88" />;
      })}

      {/* Doorway with sanctum glow */}
      <rect x="236" y="362" width="128" height="138" fill="#e2b77f" />
      <path d="M262 500V402Q262 372 300 362Q338 372 338 402V500Z" fill="url(#g-gold)" />
      <path d="M270 500V404Q270 380 300 371Q330 380 330 404V500Z" fill="url(#g-door-light)" />
      <ellipse cx="300" cy="446" rx="34" ry="44" fill="url(#g-glow)" className="flame-glow" />
      <path d="M300 418c-9 0-13 8-12 16 1 7-6 10-6 18h36c0-8-7-11-6-18 1-8-3-16-12-16z" fill="#c2541c" opacity=".75" />
      <circle cx="300" cy="414" r="4" fill="#ffe08a" />

      {pillars.map((x) => (
        <g key={x}>
          <rect x={x - 6} y="368" width="12" height="126" fill="url(#g-sand-side)" />
          <rect x={x - 9} y="362" width="18" height="8" fill="#d2a066" />
          <rect x={x - 9} y="490" width="18" height="10" fill="#d2a066" />
          <path d={`M${x - 6} 400h12M${x - 6} 456h12`} stroke="#b9844e" strokeWidth="1" />
        </g>
      ))}

      {!simple && (
        <g data-temple="garlands">
          {bays.map(([a, b]) => (
            <SwagGarland key={a} x1={a - 2} x2={b + 2} y={368} sag={12} />
          ))}
          <SwagGarland x1={228} x2={262} y={368} sag={8} />
          <SwagGarland x1={338} x2={372} y={368} sag={8} />
          <SwagGarland x1={262} x2={338} y={364} sag={18} />
          {pillars.map((x) => (
            <Strand key={x} x={x} y={370} n={6} />
          ))}
          <Strand x={262} y={372} n={9} />
          <Strand x={338} y={372} n={9} />
          <RoseCluster x={248} y={366} />
          <RoseCluster x={352} y={366} />
        </g>
      )}

      {/* Platform */}
      <rect x="40" y="498" width="520" height="18" fill="#e7c08c" />
      <path d="M40 498h520" stroke="#fff1d6" strokeWidth="1.4" />
      {Array.from({ length: 43 }).map((_, i) => (
        <rect key={i} x={46 + i * 12} y="504" width="6" height="8" fill="#c9955c" opacity=".55" />
      ))}

      {/* Staircase */}
      {Array.from({ length: steps }).map((_, i) => {
        const t = i / steps;
        const y = round(516 + i * (124 / steps));
        const xl = round(206 - 66 * t);
        const xr = round(394 + 66 * t);
        return (
          <g key={i}>
            <rect x={xl} y={y} width={xr - xl} height="5" fill="#fcefd6" />
            <rect x={xl} y={y + 5} width={xr - xl} height={round(124 / steps - 5)} fill="#e6c18e" />
            <path d={`M${xl} ${y + 5}H${xr}`} stroke="#c9955c" strokeWidth=".8" />
          </g>
        );
      })}
      {/* Balustrades */}
      <path d="M186 508h20l-66 132h-26z" fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".6" />
      <path d="M394 508h20l72 132h-26z" fill="url(#g-sand-side)" stroke="#c08b52" strokeWidth=".6" />
      {!simple && (
        <>
          <RoseCluster x={196} y={504} s={1.3} />
          <RoseCluster x={404} y={504} s={1.3} />
          <RoseCluster x={127} y={628} s={1.5} />
          <RoseCluster x={453} y={628} s={1.5} />
        </>
      )}
    </svg>
  );
}
