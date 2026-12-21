"use client";

/* ==================================================================
   SKY HERO (the opening of every inner page)
   ------------------------------------------------------------------
   <SkyHero title="..." text="..." photo={...} />

   Motema is open after work, so every inner page opens in the colour
   of the sky at the visitor's time in Welkom: sand in the morning,
   bright through the day, orange from five, deep ink after eight.
   The title is set big in Outfit, the live Welkom time ticks beside it
   with the practice's open line, and a photograph sits in a tall
   window that slides up. The page works the same with no script; it
   simply starts in the daytime colours. It has no id="hero", because
   the see-through navbar (white text) would vanish on the light skies.
   ================================================================== */

import { useEffect, useRef, useState, type ReactNode } from "react";
import Photo from "@/components/ui/media/Photo";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { salonNow } from "@/lib/hours";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; children?: ReactNode };

/* ==================================================================
   1. CONTENT
   ================================================================== */
const SKIES = [
  { until: 9 * 60, bg: "#efe4d2", fg: "#1d2420", name: "Morning" },
  { until: 17 * 60, bg: "#fbf7f0", fg: "#1d2420", name: "Daytime" },
  { until: 20 * 60, bg: "#e5822b", fg: "#1d2420", name: "After work" },
  { until: 24 * 60, bg: "#1d2420", fg: "#fbf7f0", name: "Night" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function SkyHero({ title, text, photo, children }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  const [now, setNow] = useState<{ minutes: number; clock: string } | null>(null);
  useEffect(() => {
    const tick = () => {
      const { minutes } = salonNow();
      setNow({ minutes, clock: `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}` });
    };
    const f = requestAnimationFrame(tick);
    const id = setInterval(tick, 30_000);
    return () => {
      cancelAnimationFrame(f);
      clearInterval(id);
    };
  }, []);
  const sky = SKIES.find((s) => (now?.minutes ?? 12 * 60) < s.until) ?? SKIES[1];

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-line]"), { yPercent: 110, duration: 1.1, ease: "expo.out", stagger: 0.08, delay: 0.1 });
    gsap.from(root.querySelector("[data-window]"), { yPercent: 25, clipPath: "inset(100% 0% 0% 0%)", duration: 1.3, ease: "expo.out", delay: 0.25 });
    gsap.from(root.querySelectorAll("[data-up]"), { y: 16, autoAlpha: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.5 });
  });

  return (
    <section ref={ref} id="page-top" aria-labelledby="page-h" className="pb-[clamp(3rem,6vw,5rem)] pt-32 transition-colors duration-1000 lg:pt-36" style={{ background: sky.bg, color: sky.fg }}>
      <div className="wrap grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end lg:gap-14">
        <div>
          <p data-up className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[17px] font-semibold" aria-live="polite">
            <span className="tnum text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-[-0.03em]">{now?.clock ?? "\u00a0"}</span>
            <span>{now ? `${sky.name} in Welkom` : ""}</span>
            {open && <span className="w-full opacity-80 sm:w-auto">{open.line}</span>}
          </p>
          <h1 id="page-h" className="mt-6 text-[clamp(3rem,8.4vw,8.4rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em]">
            {title.split("|").map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.04em]">
                <span data-line className="block">
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <p data-up className="mt-8 max-w-lg text-[19px] opacity-85">
            {text}
          </p>
          {children && (
            <div data-up className="mt-8">
              {children}
            </div>
          )}
        </div>
        <div data-window>
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority reveal={false} className="aspect-[3/4] lg:aspect-[4/5]" sizes="(min-width:1024px) 30vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
