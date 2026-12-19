"use client";

/* ==================================================================
   QUICK FIRE (care, tonight and find-us pages)
   ------------------------------------------------------------------
   <QuickFire id="..." title="..." items={[{ q, a }]} />

   Questions as big Outfit capitals in a single column, each followed
   by its answer straight away, no clicking: on a phone after work you
   want the answer, not a menu. As each question scrolls up through
   the middle of the screen it turns from outline-grey to full ink,
   so the eye always knows where it is.
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

type Props = { id: string; title: string; items: { q: string; a: string }[] };

export default function QuickFire({ id, title, items }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-q]").forEach((q) => gsap.fromTo(q, { opacity: 0.25 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: q, start: "top 80%", end: "top 50%", scrub: true } }));
  });
  return (
    <section ref={ref} id={id} aria-labelledby={`${id}-h`} className="bg-surface py-[clamp(4rem,9vw,7rem)]">
      <div className="wrap grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <h2 id={`${id}-h`} className="text-[clamp(2.2rem,4.4vw,4rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] lg:sticky lg:top-28 lg:self-start">
          {title}
        </h2>
        <dl className="grid gap-12">
          {items.map((x) => (
            <div key={x.q}>
              <dt data-q className="text-[clamp(1.5rem,2.6vw,2.2rem)] font-bold uppercase leading-[1] tracking-[-0.02em]">
                {x.q}
              </dt>
              <dd className="mt-4 max-w-xl text-[18px]">{x.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
