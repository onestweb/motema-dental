"use client";

/* ==================================================================
   HOW WE WORK (About Us page)
   ------------------------------------------------------------------
   <Approach />  id="approach"

   Three oversized lines, one under the other, that slide in from
   alternating sides as you scroll, each with its explanation set
   small beside it.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

const INTRO = "Dr BA Motema Inc is a general dental practice at 10 Constantia Street, Reitzpark. Here is what you can expect when you visit.";
const LINES = [
  { big: "Plan it", small: "Tell us the days and times that work for you. The practice confirms which appointments are available." },
  { big: "Talk it through", small: "Say what is bothering you. After the examination, the dentist explains what was found and what the options are." },
  { big: "Then decide", small: "Ask what each option involves, what it costs and how many visits to plan for, before you go ahead." },
];

export default function Approach() {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-big]").forEach((el, i) => {
      gsap.fromTo(el, { xPercent: i % 2 ? 22 : -22, autoAlpha: 0.15 }, { xPercent: 0, autoAlpha: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 55%", scrub: 0.6 } });
    });
  });

  return (
    <section ref={ref} id="approach" aria-labelledby="approach-h" className="overflow-hidden bg-foreground py-section text-[#fbf7f0]">
      <div className="wrap">
        <h2 id="approach-h" className="sr-only">
          How we work
        </h2>
        <p className="max-w-xl text-[clamp(1.2rem,1.8vw,1.5rem)] leading-[1.5]">{INTRO}</p>
        <ul className="mt-[clamp(3rem,7vw,6rem)] grid gap-[clamp(2.5rem,5vw,4rem)]">
          {LINES.map((l, i) => (
            <li key={l.big} className="grid gap-4 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-14">
              <h3 data-big className={`f-head text-[clamp(3rem,9vw,8.4rem)] font-black uppercase leading-[0.86] tracking-[-0.04em] ${i === 1 ? "text-accent" : ""}`}>
                {l.big}
              </h3>
              <p className="max-w-md text-[18px] text-[#fbf7f0]/85 lg:pb-2">{l.small}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
