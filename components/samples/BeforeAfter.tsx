"use client";

/* ==================================================================
   BEFORE AND AFTER
   ------------------------------------------------------------------
   <BeforeAfter />  id="before-after"

   Edge to edge. The after picture fills in through five upright slats,
   like the uprights of the M, and four square keys below switch the
   treatment. Drawn illustrations, not patients (lib/samples.ts).
   ================================================================== */

import { useState } from "react";
import Compare from "@/components/ui/compare/Compare";
import { CASES } from "@/lib/samples";

export default function BeforeAfter({ start = 0 }: { start?: number }) {
  const [on, setOn] = useState(start);

  return (
    <section id="before-after" aria-labelledby="ba-h" className="bg-foreground pt-[clamp(5rem,10vw,8rem)] text-[#fbf7f0]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6 pb-10">
        <h2 id="ba-h" className="f-head text-[clamp(2.8rem,8vw,7.6rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
          Before <span className="text-[var(--on-dark)]">after</span>
        </h2>
        <div className="max-w-sm text-[17px] leading-[1.55]">
          <p className="lg:min-h-[4.7em]">{CASES[on].text}</p>
          <p className="mt-2 text-[14px] opacity-80">Sample illustration, not a patient. Slide across to compare.</p>
        </div>
      </div>
      <Compare key={CASES[on].id} item={CASES[on]} reveal="slats" rest={56} tag="!hidden" className="aspect-[4/3] sm:aspect-[2/1] lg:aspect-[21/9]" sizes="100vw" />
      <ul className="grid grid-cols-2 lg:grid-cols-4">
        {CASES.map((c, i) => (
          <li key={c.id}>
            <button type="button" aria-pressed={i === on} onClick={() => setOn(i)} className={`f-head min-h-20 w-full px-5 text-left text-[clamp(1.05rem,1.8vw,1.6rem)] font-black uppercase leading-[1] tracking-[-0.02em] transition-colors duration-300 lg:min-h-28 lg:px-8 ${i === on ? "bg-accent text-foreground" : "bg-foreground text-[#fbf7f0] hover:bg-brand"}`}>
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
