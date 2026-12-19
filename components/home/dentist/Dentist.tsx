"use client";

/* ==================================================================
   05 MEET THE DENTIST
   ------------------------------------------------------------------
   <Dentist />  id="dentist"

   Bold and direct. The big M stands on the left, filling up from the
   bottom as it scrolls into view like the loader in the hero; the
   name runs beside it in heavy capitals, then the biography, the
   areas of practice and a square photo of the treatment room.
   Client reference: Lazman Studio "Team: The Masthead".

   TO CONFIRM: Dr Motema's full name, qualifications and areas of
   practice, and a real portrait. The photo shows the room, not a
   person, so no stranger is ever presented as the dentist.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const BIO = "Dr Motema runs the practice at 10 Constantia Street and keeps it open after hours and on weekends, because that is when working families in Reitzpark are free."; // CONFIRM
const FOCUS = "General dentistry, emergencies after hours, extractions and family check-ups."; // CONFIRM
const ROOM = { src: "/photos/clip-1.jpg", alt: "The treatment room in the evening, ready for the next patient" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Dentist() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: root, start: "top 70%", once: true } });
    tl.from(root.querySelectorAll("[data-bar]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.7, stagger: 0.1, ease: "power3.inOut" })
      .from(root.querySelector("[data-chev]"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.5, ease: "power3.inOut" }, "-=0.2")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 24, stagger: 0.08, duration: 0.9, ease: "power3.out" }, "-=0.3");
  });

  return (
    <section ref={ref} id="dentist" aria-labelledby="dentist-h" className="py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-[auto_1fr_0.8fr] lg:items-end lg:gap-14">
        <svg viewBox="0 14 126 112" className="h-[clamp(7rem,14vw,12rem)] w-auto" aria-hidden="true">
          <rect data-bar x="6" y="20" width="26" height="100" rx="3" fill="var(--brand)" />
          <rect data-bar x="94" y="20" width="26" height="100" rx="3" fill="var(--brand)" />
          <polygon data-chev points="32,20 63,72 94,20 94,52 63,104 32,52" fill="var(--accent)" />
        </svg>
        <div>
          <h2 id="dentist-h" data-up className="f-head text-[clamp(3rem,7vw,6.6rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
            {SITE.dentist.name}
          </h2>
          <p data-up className="f-head mt-4 text-[15px] font-bold uppercase text-brand">
            {SITE.dentist.title}
          </p>
          <p data-up className="mt-5 max-w-xl text-[18px] leading-[1.6]">
            {BIO}
          </p>
          <p data-up className="mt-4 max-w-xl text-[17px] text-muted">
            <span className="font-bold text-foreground">Areas of practice: </span>
            {FOCUS}
          </p>
        </div>
        <div data-up className="relative aspect-square overflow-hidden">
          <Image src={ROOM.src} alt={ROOM.alt} fill sizes="(min-width:1024px) 28vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
