"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   The diagonal slider. On every screen size the section pins and the
   reasons travel across the screen on a slant, from the lower left to
   the upper right, as you scroll; only the one in the middle is in
   full focus, the others small and dimmed. Each reason is a square
   photo with a bold title and a sentence. Under reduced motion they
   are a straight row you swipe.
   Client reference: kopp testimonials "Diagonal slider" (only the
   active one is in focus, and the cards move diagonally, breaking the
   usual rhythm of the website).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Planning a visit";
const REASONS = [
  { title: "Weekday evenings", text: "The practice is open until 8 PM on weekdays. Ask which evening appointments are free.", src: "/photos/clip-1.jpg" },
  { title: "Weekends too", text: "Saturday and Sunday hours are shorter, so ask early for a weekend time.", src: "/photos/warm-room.jpg" },
  { title: "In Reitzpark", text: "You will find the practice at 10 Constantia Street.", src: "/photos/teal-room.jpg" },
  { title: "Sore tooth? Call first", text: "Describe the problem, so the practice can tell you what is possible.", src: "/photos/curing.jpg" },
];
// Every size (phones, tablets, desktops); reduced motion never reaches here (useGsap)
const ALL = "(min-width: 1px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(ALL, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-card]", root);
      const n = cards.length;
      const place = (p: number) => {
        // p: 0..1 across the whole scroll; each card's offset from the centre
        cards.forEach((c, i) => {
          const d = i - p * (n - 1); // -n..n, 0 = centred
          const a = Math.min(1, Math.abs(d));
          gsap.set(c, { xPercent: -50 + d * 95, yPercent: -50 - d * 55, scale: 1 - a * 0.38, autoAlpha: 1 - a * 0.55, zIndex: 10 - Math.round(Math.abs(d)) });
        });
      };
      place(0);
      gsap.timeline({ scrollTrigger: { trigger: root.querySelector("[data-stage]"), start: "top top", end: () => `+=${innerHeight * (n - 0.5)}`, pin: true, scrub: 0.8, onUpdate: (s) => place(s.progress) } });
    });
    return () => mm.revert();
  });

  return (
    <section ref={ref} id="why" aria-labelledby="why-h" className="overflow-hidden bg-brand text-[#fbf7f0]">
      <div data-stage className="relative py-section motion-safe:h-svh motion-safe:py-0">
        <h2 id="why-h" className="wrap f-head text-[clamp(2.4rem,5vw,4.6rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] motion-safe:absolute motion-safe:left-0 motion-safe:top-24 sm:motion-safe:top-28">
          {TITLE}
        </h2>
        <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 motion-safe:mt-0 motion-safe:block motion-safe:overflow-visible motion-safe:p-0">
          {REASONS.map((r) => (
            <li key={r.title} data-card className="w-[78vw] shrink-0 snap-center sm:w-[46vw] motion-safe:absolute motion-safe:left-1/2 motion-safe:top-[58%] motion-safe:w-[min(60vw,38svh,24rem)] sm:motion-safe:w-[min(50vw,36svh,24rem)] lg:motion-safe:top-[56%] lg:motion-safe:w-[min(30vw,24rem)]">
              <div className="relative aspect-square overflow-hidden">
                <Image src={r.src} alt="" fill sizes="(min-width:1024px) 30vw, 60vw" className="object-cover" />
              </div>
              <h3 className="f-head mt-4 text-[clamp(1.6rem,2.4vw,2.2rem)] font-extrabold uppercase leading-[0.95]">{r.title}</h3>
              <p className="mt-2 text-[17px] text-[#fbf7f0]/85">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
