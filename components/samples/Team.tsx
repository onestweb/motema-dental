"use client";

/* ==================================================================
   THE TEAM (About Us)
   ------------------------------------------------------------------
   <Team />  id="team"

   A checkerboard of hard squares: portrait, colour, portrait. The
   squares shut in from alternate sides as the board scrolls into
   place. Stand-in photos and names (lib/samples.ts).
   ================================================================== */

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { TEAM } from "@/lib/samples";

const TONES = ["bg-brand text-white", "bg-accent text-foreground", "bg-foreground text-[#fbf7f0]"];

export default function Team() {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    root.querySelectorAll<HTMLElement>("[data-person]").forEach((p, i) => {
      const st = { trigger: p, start: "top 90%", end: "top 40%", scrub: 0.4 };
      const down = i % 2 === 1;
      gsap.fromTo(p.querySelector("[data-pic]"), { clipPath: down ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: st });
      gsap.fromTo(p.querySelector("[data-card]"), { clipPath: down ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { ...st } });
    });
  });

  return (
    <section ref={ref} id="team" aria-labelledby="team-h" className="pb-[clamp(5rem,10vw,8rem)]">
      <h2 id="team-h" className="wrap f-head pb-10 text-[clamp(2.8rem,8vw,7.6rem)] font-black uppercase leading-[0.86] tracking-[-0.04em]">
        The team
      </h2>
      <ul className="grid md:grid-cols-3">
        {TEAM.map((p, i) => (
          <li key={p.name} data-person className="grid grid-rows-[auto_auto]">
            <div data-pic className={`relative aspect-square bg-surface ${i === 1 ? "md:order-2" : ""}`}>
              <Image src={p.photo} alt={`Stand-in portrait: ${p.role.toLowerCase()}`} fill sizes="(min-width:768px) 34vw, 100vw" className="object-cover" style={{ objectPosition: p.pos }} />
            </div>
            <div data-card className={`flex flex-col justify-between gap-8 p-6 md:aspect-square lg:p-9 ${TONES[i]}`}>
              <h3 className="f-head text-[clamp(2.1rem,3.6vw,3.6rem)] font-black uppercase leading-[0.9] tracking-[-0.035em]">{p.name}</h3>
              <div className="text-[17px] leading-[1.5]">
                <p className="font-bold">{p.role}</p>
                <p className="mt-1">{p.text}</p>
                <p className="mt-3 text-[14px]">{p.photo.includes("/dentist") ? "Sample photo" : "Sample profile"}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
