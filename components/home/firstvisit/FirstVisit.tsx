"use client";

/* ==================================================================
   YOUR FIRST VISIT
   ------------------------------------------------------------------
   <FirstVisit />  id="first-visit"

   Four steps on the night ground, each led by one huge orange word
   (Ask, Talk, Look, Plan) that rises out of its line as the step
   scrolls in, with the explanation beside it.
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
const TITLE = "Your first visit";
const NOTE = "Four steps, from your request to a plan.";
const WORDS = ["Ask", "Talk", "Look", "Plan"];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function FirstVisit() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-big]").forEach((el) => {
      gsap.from(el.firstElementChild, { yPercent: 100, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
    });
  });

  return (
    <section ref={ref} id="first-visit" aria-labelledby="visit-h" className="bg-foreground py-section text-[#fbf7f0]">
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
              <p data-big aria-hidden="true" className="f-head overflow-hidden text-[clamp(4.4rem,12vw,11rem)] font-black leading-[0.82] tracking-[-0.05em] uppercase text-accent">
                <span className="block pb-[0.06em]">{WORDS[i]}</span>
              </p>
              <div>
                <h3 className="f-head text-[clamp(1.6rem,2.6vw,2.3rem)] font-extrabold uppercase leading-[0.95]">{s.title}</h3>
                <p className="mt-3 max-w-md text-[18px] text-[#fbf7f0]/85">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <Button href="/#book" size="lg">
            Request a time
          </Button>
        </div>
      </div>
    </section>
  );
}
