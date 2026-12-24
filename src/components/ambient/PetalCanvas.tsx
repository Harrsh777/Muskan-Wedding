"use client";

import { useEffect, useRef } from "react";

type Petal = { x: number; y: number; s: number; vy: number; vx: number; rot: number; vr: number; phase: number; hue: number; flip: number };
type Mote = { x: number; y: number; r: number; vy: number; tw: number; a: number };

/**
 * One full-screen canvas for falling rose petals + rising golden motes.
 * Pauses when the tab is hidden, scales density to screen size, honours reduced motion.
 */
export default function PetalCanvas({ density = 1 }: { density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const petals: Petal[] = [];
    const motes: Mote[] = [];
    const palette = [
      [345, 70, 80],
      [350, 60, 72],
      [10, 75, 82],
      [0, 0, 98],
      [340, 55, 66],
    ];

    const spawnPetal = (initial: boolean): Petal => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -30,
      s: 7 + Math.random() * 9,
      vy: 0.35 + Math.random() * 0.65,
      vx: -0.2 + Math.random() * 0.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.03,
      phase: Math.random() * Math.PI * 2,
      hue: Math.floor(Math.random() * palette.length),
      flip: Math.random(),
    });
    const spawnMote = (initial: boolean): Mote => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 10,
      r: 0.8 + Math.random() * 1.8,
      vy: 0.15 + Math.random() * 0.4,
      tw: Math.random() * Math.PI * 2,
      a: 0.4 + Math.random() * 0.5,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = (w * h) / (1440 * 900);
      const pCount = Math.round(Math.min(24, Math.max(10, 22 * area)) * density);
      const mCount = Math.round(Math.min(30, Math.max(12, 26 * area)) * density);
      while (petals.length < pCount) petals.push(spawnPetal(true));
      petals.length = pCount;
      while (motes.length < mCount) motes.push(spawnMote(true));
      motes.length = mCount;
    };

    /* Pre-render glowing mote sprite once instead of using expensive shadowBlur every frame */
    const moteSize = 32;
    const moteSprite = document.createElement("canvas");
    moteSprite.width = moteSize;
    moteSprite.height = moteSize;
    const mctx = moteSprite.getContext("2d");
    if (mctx) {
      const grad = mctx.createRadialGradient(moteSize / 2, moteSize / 2, 0, moteSize / 2, moteSize / 2, moteSize / 2);
      grad.addColorStop(0, "rgba(255, 232, 165, 1)");
      grad.addColorStop(0.28, "rgba(255, 210, 120, 0.7)");
      grad.addColorStop(1, "rgba(255, 200, 100, 0)");
      mctx.fillStyle = grad;
      mctx.fillRect(0, 0, moteSize, moteSize);
    }

    /* Pre-render one sprite per petal hue instead of creating gradients every frame */
    const petalSize = 36;
    const petalSprites = palette.map(([hh, ss, ll]) => {
      const c = document.createElement("canvas");
      c.width = petalSize;
      c.height = petalSize;
      const pctx = c.getContext("2d");
      if (pctx) {
        const half = petalSize / 2;
        const s = half * 0.78;
        pctx.translate(half, half);
        const g = pctx.createLinearGradient(0, -s, 0, s);
        g.addColorStop(0, `hsla(${hh},${ss}%,${Math.min(97, ll + 10)}%,0.95)`);
        g.addColorStop(1, `hsla(${hh},${ss}%,${ll - 12}%,0.9)`);
        pctx.fillStyle = g;
        pctx.beginPath();
        pctx.moveTo(0, -s);
        pctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.8, s * 0.7, 0, s);
        pctx.bezierCurveTo(-s * 0.8, s * 0.7, -s * 0.9, -s * 0.6, 0, -s);
        pctx.fill();
      }
      return c;
    });

    const loop = (t: number) => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.vy;
        m.tw += 0.03;
        if (m.y < -10) Object.assign(m, spawnMote(false));
        ctx.globalAlpha = m.a * (0.55 + Math.sin(m.tw) * 0.45);
        const drawR = m.r * 5;
        ctx.drawImage(moteSprite, m.x + Math.sin(m.tw * 0.6) * 6 - drawR, m.y - drawR, drawR * 2, drawR * 2);
      }
      ctx.globalAlpha = 1;
      for (const p of petals) {
        p.y += p.vy;
        p.x += p.vx + Math.sin(t * 0.001 + p.phase) * 0.45;
        p.rot += p.vr;
        if (p.y > h + 30 || p.x < -40 || p.x > w + 40) Object.assign(p, spawnPetal(false));
        const flipScale = 0.55 + Math.abs(Math.sin(t * 0.002 + p.phase)) * 0.45 * (p.flip > 0.5 ? 1 : -1);
        const dim = p.s * 2.4;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, flipScale);
        ctx.drawImage(petalSprites[p.hue], -dim / 2, -dim / 2, dim, dim);
        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };

    const onVis = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(loop);
      else cancelAnimationFrame(raf);
    };

    resize();
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [density]);

  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[60]" aria-hidden />;
}
