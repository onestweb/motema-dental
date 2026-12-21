"use client";

/* ==================================================================
   PATIENT REVIEWS
   ------------------------------------------------------------------
   <Reviews />  id="reviews"

   Full-width colour blocks that stack: each one slides up and covers
   the one before, in the green, orange, sand and ink of the logo. The
   words in a block push up from below as it lands. Entries are samples
   (lib/samples.ts).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { REVIEWS } from "@/lib/samples";

const TONES = ["bg-brand text-white", "bg-accent text-foreground", "bg-surface text-foreground", "bg-foreground text-[#fbf7f0]"];

export default function Reviews() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-block]").forEach((b) => {
      gsap.fromTo(b.querySelector("[data-in]"), { y: 90 }, { y: 0, ease: "none", scrollTrigger: { trigger: b, start: "top bottom", end: "top 15%", scrub: true } });
    });
  });

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-h">
      <h2 id="reviews-h" className="wrap f-head pb-10 pt-[clamp(5rem,10vw,8rem)] text-[clamp(2.8rem,8vw,7.6rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
        In their words
      </h2>
      <ul>
        {REVIEWS.map((r, i) => (
          <li key={r.name} data-block className={`flex min-h-[70svh] items-center overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh ${TONES[i]}`}>
            <div data-in className="wrap w-full py-16">
              <blockquote className="text-balance f-head max-w-[18ch] text-[clamp(2rem,5.6vw,5.4rem)] font-black leading-[1] tracking-[-0.035em]">{r.text}</blockquote>
              <p className="mt-10 text-[18px] font-bold">{r.name}</p>
              <p className="text-[16px]">{r.about}. Sample review</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
