"use client";

/* ==================================================================
   DOT FIELD (after Framer "Dot Grid Background" / "Interactive Pattern")
   ------------------------------------------------------------------
   <DotField className="absolute inset-0" color="#bfe2d0" />

   A quiet grid of small dots drawn on a canvas. Near the pointer the
   dots swell and brighten, then settle back as it leaves, like a
   ripple following the hand. On touch screens a tap sends one slow
   ring out. With reduced motion the grid is drawn once and stays
   still. Decorative only (aria-hidden).

   Props: color, gap (px between dots), size (dot radius), reach
   (px of the swell), twinkle (stars: dots breathe on their own),
   className (positions the canvas).
   ================================================================== */

import { useEffect, useRef } from "react";

type Props = { color?: string; gap?: number; size?: number; reach?: number; twinkle?: boolean; className?: string };

export default function DotField({ color = "#ffffff", gap = 28, size = 1.2, reach = 150, twinkle = false, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const p = { x: -9999, y: -9999, ring: -1, rx: 0, ry: 0 };
    let seeds: number[] = [];

    const size_ = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height;
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seeds = Array.from({ length: Math.ceil(w / gap + 1) * Math.ceil(h / gap + 1) }, () => Math.random());
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      let k = 0;
      for (let y = gap / 2; y < h; y += gap) {
        for (let x = gap / 2; x < w; x += gap) {
          const d = Math.hypot(x - p.x, y - p.y);
          let f = Math.max(0, 1 - d / reach);
          if (p.ring >= 0) {
            const rd = Math.abs(Math.hypot(x - p.rx, y - p.ry) - p.ring);
            f = Math.max(f, Math.max(0, 1 - rd / 40));
          }
          const tw = twinkle ? 0.5 + 0.5 * Math.sin(t / 900 + seeds[k] * 40) : 1;
          ctx.globalAlpha = Math.min(1, (twinkle ? 0.12 + 0.35 * tw * seeds[k] : 0.22) + f * 0.78);
          ctx.beginPath();
          ctx.arc(x, y, size * (1 + f * 2.4) * (twinkle ? 0.6 + seeds[k] : 1), 0, Math.PI * 2);
          ctx.fill();
          k++;
        }
      }
      if (p.ring >= 0) { p.ring += 9; if (p.ring > Math.max(w, h) * 1.2) p.ring = -1; }
    };

    const loop = (t: number) => { if (visible) draw(t); raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      if (e.pointerType === "touch") { p.rx = e.clientX - r.left; p.ry = e.clientY - r.top; p.ring = 0; return; }
      p.x = e.clientX - r.left; p.y = e.clientY - r.top;
    };
    const leave = () => { p.x = -9999; p.y = -9999; };

    size_();
    if (still) { draw(0); return; }
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(cv);
    const host = cv.parentElement ?? cv;
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerdown", move);
    host.addEventListener("pointerleave", leave);
    window.addEventListener("resize", size_);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      host.removeEventListener("pointermove", move); host.removeEventListener("pointerdown", move); host.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", size_);
    };
  }, [color, gap, size, reach, twinkle]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none ${className}`} />;
}
