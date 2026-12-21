"use client";

/* ==================================================================
   01 HERO
   ------------------------------------------------------------------
   <Hero />  id="hero"

   Open after work. The page opens on ink with the Motema M filling up
   from the bottom like a loading bar (green uprights, then the orange
   chevron); the M then slides up and away and the practice's evening
   film runs edge to edge: an empty treatment room with its wall clock.
   Across the bottom, massive bold capitals (sized to the screen's
   width and height, so they never run into the booking button): OPEN AFTER WORK. Above
   them, a live line says whether the practice is open right now and
   until when. A square orange block invites tonight's booking.
   On scroll the whole hero shrinks into a card.
   Client references: kopp heroes "Better Off Studio bold type" and
   "Lassie"; the v6 concept film for Motema.

   Under reduced motion: no loader, the poster only.

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { TOOTH_CHEVRON, TOOTH_LEFT, TOOTH_RIGHT } from "@/components/ui/brand/Logo";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const LINES = ["Dentistry", "around your day."];
const TEXT = "A dental practice at 10 Constantia Street, Reitzpark. Tell us which times suit you, and the practice will confirm what is available.";
const VIDEO = { src: "/video/hero.mp4", poster: "/video/hero-poster.jpg", label: "An empty treatment room in the evening, with a clock on the wall" };

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Hero() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();

  useGsap(ref, (root) => {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(root.querySelectorAll("[data-up-bar]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 0.8, stagger: 0.12, ease: "power3.inOut" })
      .from(root.querySelector("[data-chev]"), { scaleY: 0, transformOrigin: "50% 0%", duration: 0.6, ease: "power3.inOut" }, "-=0.2")
      .to(root.querySelector("[data-curtain]"), { yPercent: -100, duration: 1, ease: "expo.inOut" }, "+=0.25")
      .fromTo(root.querySelector("video"), { scale: 1.3 }, { scale: 1, duration: 1.8 }, "<")
      .from(root.querySelectorAll("[data-line]"), { yPercent: 105, duration: 1, stagger: 0.1 }, "-=1")
      .from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 16, stagger: 0.08, duration: 0.8 }, "-=0.8");
    gsap.to(root.querySelector("[data-stage]"), { scale: 0.9, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: true } });
  });

  return (
    <section ref={ref} id="hero" aria-labelledby="hero-heading" className="relative h-svh min-h-[40rem] overflow-hidden bg-foreground">
      <div data-stage className="relative size-full overflow-hidden text-[#fbf7f0]">
        <video className="absolute inset-0 size-full object-cover motion-reduce:hidden" src={VIDEO.src} poster={VIDEO.poster} muted loop playsInline autoPlay preload="metadata" aria-label={VIDEO.label} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={VIDEO.poster} alt={VIDEO.label} className="absolute inset-0 hidden size-full object-cover motion-reduce:block" />
        <div aria-hidden="true" className="absolute inset-0 bg-[rgba(29,36,32,.45)]" />

        {/* The intro sits under the header and the big words stand on the floor; as a column they can
            never overlap, and the words size to the screen's height as well as its width. */}
        <div className="absolute inset-0 flex flex-col px-[var(--gutter)] pb-[clamp(1rem,3vw,2.5rem)] pt-[max(6.5rem,18svh)]">
          <div>
            {open && (
              <p data-up className="f-head inline-flex items-center gap-3 bg-[#fbf7f0] px-4 py-2 text-[15px] font-bold uppercase text-foreground">
                <span className={`size-2.5 ${open.open ? "bg-brand" : "bg-accent"}`} aria-hidden="true" />
                {open.line}
              </p>
            )}
            <p data-up className="mt-5 max-w-md text-[clamp(1rem,1.5vw,1.2rem)] text-[#fbf7f0]/90">
              {TEXT}
            </p>
            <div data-up className="mt-7">
              <Button href="/#book" size="lg">
                Book an Appointment
              </Button>
            </div>
          </div>

          <h1 id="hero-heading" className="f-head mt-auto pt-6 text-[clamp(3rem,min(13.4vw,17svh),13rem)] lg:text-[min(9.8vw,20svh,13rem)] font-black uppercase leading-[0.82] tracking-[-0.045em]">
            {LINES.map((l, i) => (
              <span key={l} className="block overflow-hidden">
                <span data-line className={`block ${i === 1 ? "text-accent" : ""}`}>
                  {l}
                </span>
              </span>
            ))}
          </h1>
        </div>
      </div>

      {/* The M filling up like a loading bar */}
      <div data-curtain aria-hidden="true" className="curtain absolute inset-0 z-[60] grid place-items-center bg-foreground motion-reduce:hidden">
        <svg viewBox="0 14 126 112" className="h-[clamp(6rem,14vw,9rem)] w-auto">
          <path data-up-bar d={TOOTH_LEFT} fill="#5fbf84" />
          <path data-up-bar d={TOOTH_RIGHT} fill="#5fbf84" />
          <path data-chev d={TOOTH_CHEVRON} fill="var(--accent)" />
        </svg>
      </div>
    </section>
  );
}
