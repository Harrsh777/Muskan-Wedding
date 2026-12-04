/**
 * Shared gradients + flower/bell symbols, rendered once per page.
 * Every inline <svg> on the page can reference these ids.
 */
export default function SvgDefs() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <defs>
        <linearGradient id="g-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset=".35" stopColor="#e9c784" />
          <stop offset=".7" stopColor="#d6ae69" />
          <stop offset="1" stopColor="#9c6c2c" />
        </linearGradient>
        <linearGradient id="g-gold-h" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a87b37" />
          <stop offset=".5" stopColor="#f6dea4" />
          <stop offset="1" stopColor="#a87b37" />
        </linearGradient>
        <linearGradient id="g-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbe6c4" />
          <stop offset=".55" stopColor="#ecc896" />
          <stop offset="1" stopColor="#d4a46b" />
        </linearGradient>
        <linearGradient id="g-sand-side" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9ad78" />
          <stop offset=".45" stopColor="#f8e2bd" />
          <stop offset="1" stopColor="#c9955c" />
        </linearGradient>
        <linearGradient id="g-shadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b98652" />
          <stop offset="1" stopColor="#8f5f35" />
        </linearGradient>
        <linearGradient id="g-maroon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#962f48" />
          <stop offset="1" stopColor="#561526" />
        </linearGradient>
        <linearGradient id="g-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d3374b" />
          <stop offset=".6" stopColor="#b11e37" />
          <stop offset="1" stopColor="#7d1228" />
        </linearGradient>
        <linearGradient id="g-ivory-cloth" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e9d7b5" />
          <stop offset=".5" stopColor="#fbf1dc" />
          <stop offset="1" stopColor="#e3cfaa" />
        </linearGradient>
        <linearGradient id="g-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c9a55" />
          <stop offset="1" stopColor="#2f5a3a" />
        </linearGradient>
        <linearGradient id="g-peacock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2a8fd0" />
          <stop offset=".6" stopColor="#14609f" />
          <stop offset="1" stopColor="#0d3f73" />
        </linearGradient>
        <linearGradient id="g-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2f7d55" />
          <stop offset=".5" stopColor="#4f9a4c" />
          <stop offset="1" stopColor="#1f5a43" />
        </linearGradient>
        <linearGradient id="g-saffron" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a1a" />
          <stop offset="1" stopColor="#e2471b" />
        </linearGradient>
        <radialGradient id="g-flame" cx=".5" cy=".75" r=".7">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset=".35" stopColor="#ffd75a" />
          <stop offset=".75" stopColor="#ff8a1e" />
          <stop offset="1" stopColor="#e0441a" />
        </radialGradient>
        <radialGradient id="g-glow" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" />
          <stop offset=".5" stopColor="#ffc861" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="g-door-light" cx=".5" cy=".6" r=".6">
          <stop offset="0" stopColor="#fffbea" />
          <stop offset=".45" stopColor="#ffd77a" />
          <stop offset="1" stopColor="#e88a2a" />
        </radialGradient>
        <radialGradient id="g-marigold-o" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#ffd25a" />
          <stop offset=".6" stopColor="#f6931d" />
          <stop offset="1" stopColor="#d9650c" />
        </radialGradient>
        <radialGradient id="g-marigold-y" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#fff1a0" />
          <stop offset=".6" stopColor="#ffc928" />
          <stop offset="1" stopColor="#e9a100" />
        </radialGradient>
        <radialGradient id="g-rose" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#fff0f2" />
          <stop offset=".55" stopColor="#f3a9b8" />
          <stop offset="1" stopColor="#d46b84" />
        </radialGradient>
        <radialGradient id="g-rose-white" cx=".45" cy=".4" r=".6">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".7" stopColor="#fbf2ea" />
          <stop offset="1" stopColor="#e7d5c5" />
        </radialGradient>
        <radialGradient id="g-skin" cx=".5" cy=".4" r=".6">
          <stop offset="0" stopColor="#efc19c" />
          <stop offset="1" stopColor="#c98b62" />
        </radialGradient>

        {/* Marigold: scalloped ruffle via dashed stroke */}
        <symbol id="s-marigold-o" viewBox="-10 -10 20 20">
          <circle r="8.2" fill="url(#g-marigold-o)" stroke="#e57a12" strokeWidth="3" strokeDasharray="1.6 1.2" />
          <circle r="4.2" fill="none" stroke="#c7560a" strokeWidth="1" strokeDasharray="1 1" opacity=".7" />
        </symbol>
        <symbol id="s-marigold-y" viewBox="-10 -10 20 20">
          <circle r="8.2" fill="url(#g-marigold-y)" stroke="#f0ad0e" strokeWidth="3" strokeDasharray="1.6 1.2" />
          <circle r="4.2" fill="none" stroke="#d98b00" strokeWidth="1" strokeDasharray="1 1" opacity=".7" />
        </symbol>
        <symbol id="s-rose" viewBox="-10 -10 20 20">
          <circle r="8.5" fill="url(#g-rose)" />
          <path d="M0-4.5c3 0 4.5 2.4 3.6 4.5S-.4 5.2-2.6 3.1-2.4-2.6 0-2.2s2 2.4.3 3" fill="none" stroke="#c45574" strokeWidth="1.1" strokeLinecap="round" />
        </symbol>
        <symbol id="s-rose-white" viewBox="-10 -10 20 20">
          <circle r="8.5" fill="url(#g-rose-white)" />
          <path d="M0-4.5c3 0 4.5 2.4 3.6 4.5S-.4 5.2-2.6 3.1-2.4-2.6 0-2.2s2 2.4.3 3" fill="none" stroke="#d8c0ac" strokeWidth="1.1" strokeLinecap="round" />
        </symbol>
        <symbol id="s-jasmine" viewBox="-10 -10 20 20">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-4.6" rx="3" ry="4.6" fill="#fffdf6" stroke="#eadfcf" strokeWidth=".6" transform={`rotate(${a})`} />
          ))}
          <circle r="1.8" fill="#f6d27a" />
        </symbol>
        <symbol id="s-leaf" viewBox="-6 -12 12 24">
          <path d="M0-11C5-6 5 5 0 11-5 5-5-6 0-11z" fill="url(#g-leaf)" />
          <path d="M0-10V10" stroke="#a6c98d" strokeWidth=".7" />
        </symbol>
        <symbol id="s-bell" viewBox="0 0 40 60">
          <path d="M20 0v10" stroke="#a87b37" strokeWidth="1.6" />
          <circle cx="20" cy="12" r="3" fill="none" stroke="#c99a52" strokeWidth="1.6" />
          <path d="M20 15c-8 0-11 7-11 16 0 7-3 10-5 13h32c-2-3-5-6-5-13 0-9-3-16-11-16z" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth=".8" />
          <path d="M8 38h24" stroke="#9c6c2c" strokeWidth="1" opacity=".6" />
          <path d="M14 22c1-3 3-4 5-4" stroke="#fff6da" strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".8" />
          <ellipse cx="20" cy="44" rx="16" ry="2.6" fill="#b8873f" />
          <circle cx="20" cy="50" r="3.4" fill="url(#g-gold)" stroke="#9c6c2c" strokeWidth=".6" />
        </symbol>
      </defs>
    </svg>
  );
}
