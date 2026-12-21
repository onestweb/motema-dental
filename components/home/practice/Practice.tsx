"use client";

/* ==================================================================
   02 THE PRACTICE: A DAY AT MOTEMA
   ------------------------------------------------------------------
   <Practice />  id="practice"

   The colour of the day. As you scroll through this section the whole
   background moves through the hours, from morning sand to afternoon
   orange to evening rust to night ink, while four huge times hold the
   middle of the screen in turn: 8 AM, 1 PM, 5 PM, 8 PM, each with the
   kind of patient who comes then. The point is the practice's real
   difference: it is open when people are free.
   Client references: kopp "Section transitions" (a section can change
   the whole field colour) and "Scroll animations".

   TO CONFIRM: exact weekday and weekend hours. Google lists the
   practice as open until 8 PM and on weekends.

   The intro lights up word by word as it scrolls, and at 8 PM the
   stars come out: a field of twinkling dots that brighten where the
   pointer passes (after Framer "Dot Grid Background").

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import DotField from "@/components/fx/DotField";
import ScrollWords from "@/components/fx/ScrollWords";
import { gsap, useGsap } from "@/components/ui/motion/motion";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "A day at the practice";
const HOURS = [
  { time: "8 AM", line: "Weekday doors open. Ask about a time before your day gets busy.", bg: "#efe4d2", fg: "#1d2420" },
  { time: "1 PM", line: "The middle of the day, if that is when you can get away.", bg: "#e5822b", fg: "#1d2420" },
  { time: "5 PM", line: "Work is done. Ask for a later appointment, straight from the office.", bg: "#8a3b23", fg: "#fbf7f0" },
  { time: "8 PM", line: "Weekday closing time. Appointment times depend on the diary.", bg: "#1d2420", fg: "#fbf7f0" },
];
const TEXT = "Dr BA Motema Inc is a general dental practice at 10 Constantia Street in Reitzpark. The practice is open into the evening on weekdays, and on weekends. Tell us when you are free, and reception will confirm which appointment times are available.";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Practice() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    // One scrubbed timeline walks the whole section through the hours
    const hours = gsap.utils.toArray<HTMLElement>("[data-hour]", root);
    const tl = gsap.timeline({ scrollTrigger: { trigger: root.querySelector("ol"), start: "top 70%", end: "bottom bottom", scrub: 0.5 } });
    hours.forEach((h, i) => tl.to(root, { backgroundColor: h.dataset.bg, color: h.dataset.fg, ease: "none", duration: 1 }, i));
    hours.forEach((h) => gsap.from(h.querySelector("[data-time]"), { yPercent: 40, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 70%", once: true } }));
  });

  return (
    <section ref={ref} id="practice" aria-labelledby="practice-h" className="bg-[#fbf7f0] pt-[clamp(5rem,10vw,8rem)] text-foreground">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
        <h2 id="practice-h" className="f-head text-[clamp(2.6rem,6vw,5.6rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]">
          {TITLE}
        </h2>
        <div>
          <ScrollWords text={TEXT} className="max-w-lg text-[19px] leading-[1.6]" />
          <div className="mt-8">
            <Button href="/treatments" variant="ghost">
              Treatments
            </Button>
          </div>
        </div>
      </div>
      <ol className="mt-[clamp(4rem,8vw,6rem)]">
        {HOURS.map((h, i) => (
          <li key={h.time} data-hour data-bg={h.bg} data-fg={h.fg} className="wrap relative flex min-h-[75svh] flex-col justify-center">
            {i === HOURS.length - 1 && <DotField twinkle className="absolute inset-0 size-full" color="#fbf7f0" gap={34} size={1.1} reach={140} />}
            <p data-time className="relative f-head text-[clamp(6rem,24vw,22rem)] font-black leading-[0.8] tracking-[-0.06em]">
              {h.time}
            </p>
            <p className="relative mt-6 max-w-md text-[clamp(1.3rem,2.2vw,1.8rem)] font-semibold leading-[1.3]">{h.line}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
