"use client";

/* ==================================================================
   WHAT FITS AFTER WORK (care page)
   ------------------------------------------------------------------
   <EveningPlanner />  id="planner"; every treatment row keeps its id
   so links like /care#fillings land on it.

   The treatments sorted by how long they take, drawn on the evening
   timetable from 17:00 to 20:00. A slider sets when you can get here
   after work; each single-visit treatment becomes a green block that
   starts at that time, its length true to scale, with "done by 18:15"
   beside it. Anything that would run past closing turns orange and
   says so. Treatments that need more than one visit sit below as
   "start one evening, finish another". Rows open for the full
   description. The durations are the typical times in lib/content.ts.
   ================================================================== */

import { useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const START = 17 * 60;
const CLOSE = 20 * 60;
const minutesOf = (time: string) => {
  const n = time.match(/(\d+)\s*(?:to\s*(\d+))?\s*minutes/);
  return n ? Number(n[2] ?? n[1]) : null;
};
const hm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const SINGLE = TREATMENTS.map((t) => ({ ...t, mins: minutesOf(t.time) })).filter((t) => t.mins !== null).sort((a, b) => a.mins! - b.mins!);
const MULTI = TREATMENTS.filter((t) => minutesOf(t.time) === null);

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function EveningPlanner() {
  const ref = useRef<HTMLElement | null>(null);
  const [arrive, setArrive] = useState(17 * 60 + 30);
  const [open, setOpen] = useState<string | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-block]"), { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "expo.out", stagger: 0.06, scrollTrigger: { trigger: root.querySelector("[data-rows]"), start: "top 75%", once: true } });
  });

  const pct = (m: number) => ((m - START) / (CLOSE - START)) * 100;

  return (
    <section ref={ref} id="planner" aria-labelledby="plan-h" className="py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id="plan-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
          What fits after work
        </h2>
        <div className="mt-10 grid gap-4 bg-header-background p-6 text-[var(--header-foreground)] sm:p-10 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-10">
          <label htmlFor="arrive" className="text-[17px] font-bold">
            I can get there at
            <span className="tnum mt-1 block text-[clamp(2.6rem,5vw,4rem)] leading-none text-accent">{hm(arrive)}</span>
          </label>
          <div>
            <input id="arrive" type="range" min={START} max={CLOSE - 30} step={15} value={arrive} onChange={(e) => setArrive(Number(e.target.value))} aria-valuetext={hm(arrive)} className="h-11 w-full cursor-pointer accent-[var(--accent)]" />
            <div className="tnum mt-1 flex justify-between text-[14px] font-bold text-white/70">
              <span>17:00</span>
              <span>18:00</span>
              <span>19:00</span>
              <span>20:00</span>
            </div>
          </div>
        </div>

        <ul data-rows className="mt-6 grid gap-2">
          {SINGLE.map((t) => {
            const end = arrive + t.mins!;
            const over = end > CLOSE;
            const on = open === t.id;
            return (
              <li key={t.id} id={t.id} className="scroll-mt-28 bg-surface">
                <button type="button" aria-expanded={on} onClick={() => setOpen(on ? null : t.id)} className="grid w-full gap-3 p-4 text-left sm:p-6 lg:grid-cols-[17rem_1fr_9rem] lg:items-center lg:gap-6">
                  <span className="text-[19px] font-bold leading-tight">{t.name}</span>
                  <span className="relative h-9 bg-white" aria-hidden="true">
                    <span data-block className={`absolute inset-y-0 transition-[left,width,background-color] duration-500 ease-site ${over ? "bg-accent" : "bg-brand"}`} style={{ left: `${pct(arrive)}%`, width: `${Math.min(100 - pct(arrive), (t.mins! / (CLOSE - START)) * 100)}%` }} />
                  </span>
                  <span className={`tnum text-[17px] font-bold ${over ? "text-accent-hover" : "text-brand"}`}>{over ? "Runs past 20:00" : `Done by ${hm(end)}`}</span>
                </button>
                <div className={`grid transition-[grid-template-rows] duration-500 ease-site ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <p className="overflow-hidden">
                    <span className="block max-w-2xl px-4 pb-6 text-[17px] sm:px-6">
                      {t.long} About {t.time}.
                    </span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-[clamp(3rem,6vw,5rem)] text-[clamp(1.6rem,3vw,2.4rem)] font-bold uppercase tracking-[-0.02em]">Start one evening, finish another</h3>
        <ul className="mt-6 grid gap-2 md:grid-cols-2">
          {MULTI.map((t) => (
            <li key={t.id} id={t.id} className="scroll-mt-28 bg-accent-light p-6">
              <p className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[20px] font-bold">{t.name}</span>
                <span className="text-[16px] font-bold text-accent-hover">{t.time}</span>
              </p>
              <p className="mt-2 text-[17px]">{t.long}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
