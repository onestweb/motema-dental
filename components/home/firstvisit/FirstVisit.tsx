"use client";

/* ==================================================================
   06 YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   An evening visit, by the clock. The four steps are told as one
   after-work visit, each with its time set huge in sunset orange on
   the ink ground: you call at 17:30, arrive at 17:50, sit down at
   18:00, and are home by 18:45. As each step scrolls in, its time
   counts up to the minute. The times are an example, not a booking.
   Client reference: kopp "Scroll animations" and Better Off Studio
   bold type.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { VISIT_STEPS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A first visit after work";
const NOTE = "An example evening. Book the time that suits you.";
const TIMES = [17 * 60 + 30, 17 * 60 + 50, 18 * 60, 18 * 60 + 45];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-clock]").forEach((el, i) => {
      const o = { m: TIMES[i] - 50 };
      gsap.to(o, { m: TIMES[i], duration: 1.2, ease: "power3.out", onUpdate: () => (el.textContent = hhmm(o.m)), scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="bg-foreground py-[clamp(5rem,10vw,8rem)] text-[#fbf7f0]">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="visit-h" className="f-head max-w-[12ch] text-[clamp(2.6rem,6vw,5.6rem)] font-black uppercase leading-[0.88] tracking-[-0.03em]">
            {TITLE}
          </h2>
          <p className="max-w-xs text-[16px] text-[#fbf7f0]/70">{NOTE}</p>
        </div>
        <ol className="mt-14 grid gap-12">
          {VISIT_STEPS.map((s, i) => (
            <li key={s.title} className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] md:items-center md:gap-12">
              <p data-clock aria-label={hhmm(TIMES[i])} className="f-head text-[clamp(4.4rem,12vw,11rem)] font-black leading-[0.82] tracking-[-0.05em] text-accent tnum">
                {hhmm(TIMES[i])}
              </p>
              <div>
                <h3 className="f-head text-[clamp(1.6rem,2.6vw,2.3rem)] font-extrabold uppercase leading-[0.95]">{s.title}</h3>
                <p className="mt-3 max-w-md text-[18px] text-[#fbf7f0]/85">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <Button href="/contact" size="lg">
            Book an evening visit
          </Button>
        </div>
      </div>
    </section>
  );
}
