"use client";

/* ==================================================================
   ON YOUR WAY HOME (find-us page)
   ------------------------------------------------------------------
   <OnYourWay />  id="find-us"

   Reitzpark on the map, full width and tall, under a sand band with
   the address set huge in Outfit capitals. Three plain facts sit over
   the bottom of the map on desktop (beside it on phones): where, the
   number, and what to do in an emergency after hours. The map rises
   into its frame as it scrolls in.

   TO CONFIRM: the phone number (placeholder in SITE) and the
   after-hours emergency arrangement.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";

export default function OnYourWay() {
  const ref = useRef<HTMLElement | null>(null);
  const open = useOpenState();
  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelector("[data-map]"), { clipPath: "inset(18% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: root.querySelector("[data-map]"), start: "top 95%", end: "top 40%", scrub: 0.6 } });
  });

  return (
    <section ref={ref} id="find-us" aria-labelledby="way-h" className="pt-[clamp(4rem,9vw,7rem)]">
      <div className="wrap">
        <h2 id="way-h" className="text-[clamp(2.6rem,8vw,7.6rem)] font-bold uppercase leading-[0.86] tracking-[-0.04em]">
          10 Constantia St
          <span className="block text-brand">Reitzpark</span>
        </h2>
      </div>
      <div className="relative mt-10">
        <div data-map className="h-[clamp(22rem,52vw,40rem)] bg-surface">
          <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
        </div>
        <div className="wrap lg:absolute lg:inset-x-0 lg:bottom-8">
          <div className="grid gap-2 lg:grid-cols-3">
            <div className="bg-foreground p-6 text-background">
              <p className="text-[15px] font-bold uppercase text-accent">Where</p>
              <p className="mt-2 text-[18px]">{SITE.addressLine}, {SITE.town}. {SITE.landmark}.</p>
              <div className="mt-5">
                <Button href={SITE.maps} external>
                  Directions
                </Button>
              </div>
            </div>
            <div className="bg-accent p-6 text-foreground">
              <p className="text-[15px] font-bold uppercase">Call</p>
              <a href={`tel:${SITE.phone.tel}`} className="tnum mt-1 block py-1 text-[clamp(1.8rem,3vw,2.4rem)] font-bold">
                {SITE.phone.display}
              </a>
              {open && <p className="text-[16px] font-bold">{open.line}</p>}
            </div>
            <div className="bg-brand p-6 text-white">
              <p className="text-[15px] font-bold uppercase text-[var(--on-dark)]">After 8 PM</p>
              <p className="mt-2 text-[18px]">{SITE.holidays}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
