"use client";

/* ==================================================================
   04 WHAT WE TREAT
   ------------------------------------------------------------------
   <Services />  id="services"

   The curved carousel (after Framer "Curved Carrousel"). On the dark
   evening ground, the treatments ride a gentle curve like the inside
   of a drum: the card in the middle faces you, the ones to the sides
   turn in and step back. Drag it (mouse or finger) and it keeps
   gliding with momentum before settling; the arrows and arrow keys
   step one card. It drifts slowly by itself until touched. Each card
   links to the treatment. Reduced motion: no drift, no momentum.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Treatments";
const ROWS = [
  { id: "check-up", src: "/photos/close.jpg" },
  { id: "cleaning", src: "/photos/warm-pair.jpg" },
  { id: "fillings", src: "/photos/curing.jpg" },
  { id: "extractions", src: "/photos/warm-room.jpg" },
  { id: "root-canal", src: "/photos/clip-2.jpg" },
  { id: "dentures", src: "/photos/clip-3.jpg" },
  { id: "children", src: "/photos/pink.jpg" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const ref = useRef<HTMLElement | null>(null);
  const track = useRef<HTMLDivElement | null>(null);
  const items = ROWS.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);
  const api = useRef<{ step: (d: number) => void } | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
  });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-card]"));
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = 0, vel = still ? 0 : -0.25, target: number | null = null, drag = false, lastX = 0, moved = 0, raf = 0, touched = still, seen = true;
    const gap = () => cards[0].offsetWidth + 56;

    const layout = () => {
      const W = el.clientWidth, g = gap(), total = g * cards.length;
      cards.forEach((c, i) => {
        let x = i * g + pos;
        x = ((((x + g) % total) + total) % total) - g; // wrap around
        const center = x + c.offsetWidth / 2 - W / 2;
        const d = Math.max(-1.6, Math.min(1.6, center / (W / 2)));
        c.style.transform = `translateX(${x + Math.sign(d) * d * d * 70}px) translateZ(${-d * d * 110}px) rotateY(${-d * 22}deg)`;
        c.style.zIndex = String(100 - Math.round(Math.abs(d) * 40));
        c.style.opacity = String(1 - Math.min(0.6, Math.abs(d) * 0.35));
      });
    };
    const loop = () => {
      if (seen) {
        if (target !== null) { pos += (target - pos) * 0.12; if (Math.abs(target - pos) < 0.5) { pos = target; target = null; } }
        else if (!drag) { pos += vel; vel = touched ? vel * 0.94 : vel; if (touched && Math.abs(vel) < 0.05) vel = 0; }
        layout();
      }
      raf = requestAnimationFrame(loop);
    };
    const down = (e: PointerEvent) => { drag = true; touched = true; target = null; lastX = e.clientX; moved = 0; vel = 0; el.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; pos += dx; vel = dx; moved += Math.abs(dx); };
    const up = () => { drag = false; };
    const click = (e: MouseEvent) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    api.current = { step: (d) => { touched = true; vel = 0; target = Math.round((target ?? pos) / gap() - d) * gap(); } };

    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting)); io.observe(el);
    el.addEventListener("pointerdown", down); el.addEventListener("pointermove", move); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); el.addEventListener("click", click, true);
    window.addEventListener("resize", layout);
    layout(); raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); el.removeEventListener("click", click, true); window.removeEventListener("resize", layout); };
  }, []);

  return (
    <section ref={ref} id="services" aria-labelledby="services-h" className="overflow-hidden bg-header-background py-section text-[#fbf7f0]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="services-h" data-up className="f-head text-[clamp(3rem,8vw,7.4rem)] font-black uppercase leading-[0.85] tracking-[-0.04em]">{TITLE}</h2>
        <div data-up className="flex items-center gap-3">
          <button type="button" onClick={() => api.current?.step(-1)} aria-label="Previous treatment" className="grid size-12 place-items-center bg-white/10 text-[20px] transition-colors hover:bg-white/20">←</button>
          <button type="button" onClick={() => api.current?.step(1)} aria-label="Next treatment" className="grid size-12 place-items-center bg-accent text-[20px] text-foreground">→</button>
          <Button href="/treatments" variant="sage">All treatments</Button>
        </div>
      </div>

      <div
        ref={track}
        tabIndex={0}
        aria-label="Treatments, drag or use the arrow keys"
        onKeyDown={(e) => { if (e.key === "ArrowRight") api.current?.step(1); if (e.key === "ArrowLeft") api.current?.step(-1); }}
        className="relative mt-14 h-[26rem] cursor-grab touch-pan-y select-none outline-none [perspective:1200px] [transform-style:preserve-3d] active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-accent sm:h-[30rem]"
      >
        {items.map(({ id, t, src }) => (
          <Link key={id} href={`/treatments#${id}`} data-card draggable={false} className="group absolute left-0 top-0 block h-full w-[min(70vw,19rem)] will-change-transform">
            <span className="relative block h-[78%] overflow-hidden">
              <Image src={src} alt="" fill sizes="19rem" draggable={false} className="object-cover transition-transform duration-700 ease-site group-hover:scale-105" />
            </span>
            <span className="f-head mt-4 block text-[clamp(1.3rem,2vw,1.7rem)] font-black uppercase leading-[0.95] tracking-[-0.02em]">{t.name}</span>
            <span className="mt-1 block text-[15px] text-[#fbf7f0]/75">{t.short}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
