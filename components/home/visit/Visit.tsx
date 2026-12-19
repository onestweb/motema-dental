"use client";

/* ==================================================================
   LOCATION AND CONTACT (home preview, and "Find us" on /contact)
   ------------------------------------------------------------------
   <Visit />                 id="visit", home page preview
   <Visit id="find-us" full />   contact page, adds the landmark line

   Typographic, not a card: the street address is set as large as a
   headline, with the live "open now" line, the phone number and the
   buttons beside it. The week's hours run underneath as one line of
   seven days, today in teal with a dot. The map runs edge to edge
   below, like a band of the town, and fades from grey to colour as
   it scrolls into view.
   Client reference: Lazman Studio map-led contact, kopp "Media
   showcase" (give the media a real entrance).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import Reveal from "@/components/ui/reveal/Reveal";
import { useOpenState } from "@/components/ui/openstatus/useOpenState";
import { SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "Find the practice";

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Visit({ id = "visit", full = false }: { id?: string; full?: boolean }) {
  const open = useOpenState();
  const map = useRef<HTMLDivElement | null>(null);
  useGsap(map, (el) => {
    gsap.fromTo(el, { clipPath: "inset(12% 6% 12% 6% round 32px)", filter: "grayscale(1)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", filter: "grayscale(0.25)", ease: "none", scrollTrigger: { trigger: el, start: "top 95%", end: "top 35%", scrub: 0.6 } });
  });

  return (
    <Reveal id={id} labelledBy={`${id}-h`} className="pt-[clamp(5rem,12vw,10rem)]">
      <div className="wrap">
        <h2 id={`${id}-h`} className="text-[18px] font-semibold text-brand">
          {TITLE}
        </h2>

        <div className="mt-5 grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <address className="not-italic">
            <span data-up className="f-head block text-[clamp(3rem,8.4vw,8rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              {SITE.street}
            </span>
            <span data-up className="mt-4 block text-[clamp(1.25rem,2vw,1.6rem)] text-muted">
              {SITE.streetLine2}, {SITE.town}
              {full && <span className="block text-[17px]">{SITE.landmark}.</span>}
            </span>
          </address>

          <div data-up className="lg:pb-3">
            {open && (
              <p className="flex items-center gap-2.5 text-[17px] font-medium">
                <span className={`relative size-2.5 rounded-full ${open.open ? "bg-accent" : "bg-muted"}`} aria-hidden="true"></span>
                {open.line}
              </p>
            )}
            <a href={`tel:${SITE.phone.tel}`} className="f-head mt-2 block py-1.5 text-[clamp(1.9rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] text-brand hover:text-accent">
              {SITE.phone.display}
            </a>
            <a href={`mailto:${SITE.email}`} className="inline-block py-2.5 text-[16px] underline decoration-accent decoration-2 underline-offset-4">
              {SITE.email}
            </a>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href={SITE.maps} external>
                Get directions
              </Button>
              <Button href={`tel:${SITE.phone.tel}`} variant="light" arrow={false}>
                Call
              </Button>
            </div>
          </div>
        </div>

        {/* The week, as one line */}
        <dl data-up className="mt-[clamp(3rem,6vw,5rem)] grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-7">
          {WEEK.map((d, i) => {
            const today = open?.today === i;
            return (
              <div key={d.day} className={today ? "text-brand" : ""}>
                <dt className="flex items-center gap-2 text-[15px] font-semibold">
                  {d.day}
                  {today && <span className="size-2 rounded-full bg-accent" aria-label="today" />}
                </dt>
                <dd className={`f-head mt-1 text-[clamp(1.2rem,1.6vw,1.45rem)] font-semibold tracking-[-0.01em] tnum ${d.closed ? "text-muted/70" : ""}`}>{d.closed ? "Closed" : `${d.open}–${d.close}`}</dd>
              </div>
            );
          })}
        </dl>
      </div>

      <div ref={map} className="mt-[clamp(3rem,6vw,5rem)] h-[clamp(20rem,42vw,32rem)] overflow-hidden bg-surface">
        <iframe title={`Map showing ${SITE.name}`} src={SITE.mapEmbed} loading="lazy" className="size-full border-0" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </Reveal>
  );
}
