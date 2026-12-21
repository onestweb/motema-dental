"use client";

/* ==================================================================
   THE TREATMENT BOARD (Treatments page)
   ------------------------------------------------------------------
   <TreatmentBoard />  id="board"; every row keeps its treatment's id
   so links like /treatments#fillings open it.

   The treatments run through the colours of a day, like the hours on
   the Home page: each group is a full-width band, from morning sand
   to night, with the group's name set large on the left (it stays
   while its rows pass) and the treatments as white rows on the right.
   A row opens to say what it is, why it may be recommended, what
   generally happens and what to ask.

   TO CONFIRM: which treatments the practice offers (lib/content.ts).
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGsap } from "@/components/ui/motion/motion";
import TreatmentFacts from "@/components/ui/treatment/TreatmentFacts";
import { EXAM_NOTE, GROUPS, TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const SKY = [
  { bg: "#efe4d2", fg: "#1d2420" },
  { bg: "#fbf7f0", fg: "#1d2420" },
  { bg: "#e5822b", fg: "#1d2420" },
  { bg: "#8a3b23", fg: "#fbf7f0" },
  { bg: "#33413a", fg: "#fbf7f0" },
  { bg: "#1d2420", fg: "#fbf7f0" },
];
const BANDS = GROUPS.map((g, i) => ({ ...g, ...SKY[i % SKY.length], items: TREATMENTS.filter((t) => t.group === g.id) })).filter((g) => g.items.length > 0);

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function TreatmentBoard() {
  const ref = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState<string | null>(null);

  // Arriving with #fillings opens that row
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!TREATMENTS.some((t) => t.id === id)) return;
    const f = requestAnimationFrame(() => setOpen(id));
    return () => cancelAnimationFrame(f);
  }, []);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-band]").forEach((b) => {
      gsap.from(b.querySelector("[data-name]"), { yPercent: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: b, start: "top 72%", once: true } });
      gsap.from(b.querySelectorAll("[data-row]"), { y: 40, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: { trigger: b, start: "top 70%", once: true } });
    });
  });

  return (
    <section ref={ref} id="board" aria-labelledby="board-h">
      <div className="wrap py-[clamp(3rem,7vw,5rem)]">
        <h2 id="board-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
          What do you need?
        </h2>
        <p className="mt-6 max-w-xl text-[18px]">{EXAM_NOTE} Not every treatment suits an evening visit, so ask how much time to plan for.</p>
      </div>
      {BANDS.map((b) => (
        <div key={b.id} data-band style={{ background: b.bg, color: b.fg }}>
          <div className="wrap grid gap-8 py-[clamp(3.5rem,8vw,6.5rem)] lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <h3 data-name className="f-head text-[clamp(2.2rem,4.6vw,4.4rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
                {b.name}
              </h3>
              <p className="mt-4 max-w-sm text-[18px]">{b.intro}</p>
            </div>
            <ul className="grid content-start gap-2">
              {b.items.map((t) => {
                const on = open === t.id;
                return (
                  <li key={t.id} id={t.id} data-row className="scroll-mt-28 bg-white text-[#1d2420]">
                    <button type="button" aria-expanded={on} aria-controls={`${t.id}-more`} onClick={() => setOpen(on ? null : t.id)} className="grid w-full grid-cols-[1fr_auto] items-center gap-4 p-5 text-left sm:p-7">
                      <span>
                        <span className="block text-[clamp(1.3rem,2vw,1.7rem)] font-bold leading-tight">{t.name}</span>
                        <span className="mt-1 block text-[16px] text-muted">{t.short}</span>
                      </span>
                      <span aria-hidden="true" className={`grid size-11 place-items-center text-[26px] font-bold transition-transform duration-500 ease-site ${on ? "rotate-45 bg-accent" : "bg-surface"}`}>
                        +
                      </span>
                    </button>
                    <div id={`${t.id}-more`} onTransitionEnd={(e) => e.target === e.currentTarget && ScrollTrigger.refresh()} className={`grid transition-[grid-template-rows] duration-500 ease-site ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                      <div className={`overflow-hidden ${on ? "" : "invisible"}`}>
                        <div className="px-5 pb-7 sm:px-7">
                          <p className="max-w-prose text-[18px]">{t.long}</p>
                          <TreatmentFacts t={t} className="mt-6" />
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
