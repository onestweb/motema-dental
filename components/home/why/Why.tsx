"use client";

/* ==================================================================
   03 WHY CHOOSE US
   ------------------------------------------------------------------
   <Why />  id="why"

   The diagonal slider. On wide screens the section pins and the
   reasons travel across the screen on a slant, from the lower left to
   the upper right, as you scroll; only the one in the middle is in
   full focus, the others small and dimmed. Each reason is a square
   photo with a bold title and a sentence. On phones they are a
   straight row you swipe.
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
const TITLE = "Why Reitzpark comes here";
const REASONS = [
  { title: "Late on weekdays", text: "Until 8 PM, so nobody has to leave work early.", src: "/photos/clip-1.jpg" },
  { title: "Open on weekends", text: "Saturdays and Sundays too, for families and shift workers.", src: "/photos/patient-chair-view.jpg" },
  { title: "In the neighbourhood", text: "10 Constantia Street, a short drive for anyone in Reitzpark.", src: "/photos/surgery-room-team.jpg" },
  { title: "Sore tooth? Call us", text: "We see emergencies in the evening and at weekends whenever we can.", src: "/photos/dentist-loupes.jpg" },
];
const DESKTOP = "(min-width: 1024px) and (min-height: 680px)";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Why() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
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
      <div data-stage className="relative py-[clamp(5rem,10vw,7rem)] lg:h-svh lg:py-0">
        <h2 id="why-h" className="wrap f-head text-[clamp(2.4rem,5vw,4.6rem)] font-black uppercase leading-[0.9] tracking-[-0.03em] lg:absolute lg:left-0 lg:top-28">
          {TITLE}
        </h2>
        <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 lg:mt-0 lg:block lg:overflow-visible lg:p-0">
          {REASONS.map((r) => (
            <li key={r.title} data-card className="w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:absolute lg:left-1/2 lg:top-[56%] lg:w-[min(30vw,24rem)]">
              <div className="relative aspect-square overflow-hidden">
                <Image src={r.src} alt="" fill sizes="(min-width:1024px) 30vw, 78vw" className="object-cover" />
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
