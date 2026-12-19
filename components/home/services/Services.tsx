"use client";

/* ==================================================================
   04 CARE AND SERVICES
   ------------------------------------------------------------------
   <Services />  id="services"

   Rows that switch the lights off. Each treatment is a full-width row
   in bold capitals on sand. Hover or focus a row and it turns to ink,
   like the practice after dark, the name slides right and a photo of
   the treatment appears beside it with its one-line summary. On phones
   the rows are simple and tap straight through.
   Client reference: kopp services "United Carriers" (hovering a row
   reveals a black background and an image that wasn't visible).

   Sections in this file:
     1. CONTENT
     2. SECTION
   ================================================================== */

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/buttons/Button";
import { TREATMENTS } from "@/lib/content";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const TITLE = "What we treat";
const ROWS = [
  { id: "check-up", src: "/photos/dentist-patient-light-sm.jpg" },
  { id: "cleaning", src: "/photos/hygienist-explaining-sm.jpg" },
  { id: "fillings", src: "/photos/dentist-loupes-sm.jpg" },
  { id: "extractions", src: "/photos/patient-chair-view-sm.jpg" },
  { id: "root-canal", src: "/photos/microscope-treatment-sm.jpg" },
  { id: "dentures", src: "/photos/two-dentists-scan-sm.jpg" },
  { id: "children", src: "/photos/smile-photo-sm.jpg" },
];

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function Services() {
  const items = ROWS.map((r) => ({ ...r, t: TREATMENTS.find((t) => t.id === r.id)! })).filter((r) => r.t);

  return (
    <section id="services" aria-labelledby="services-h" className="bg-surface py-[clamp(5rem,10vw,8rem)]">
      <div className="wrap flex flex-wrap items-end justify-between gap-6">
        <h2 id="services-h" className="f-head text-[clamp(3rem,8vw,7.4rem)] font-black uppercase leading-[0.85] tracking-[-0.04em]">
          {TITLE}
        </h2>
        <Button href="/treatments" variant="sage">
          All treatments
        </Button>
      </div>
      <ul className="mt-12">
        {items.map(({ id, t, src }) => (
          <li key={id}>
            <Link href={`/treatments#${id}`} className="group block transition-colors duration-300 hover:bg-foreground hover:text-[#fbf7f0] focus-visible:bg-foreground focus-visible:text-[#fbf7f0]">
              <span className="wrap grid items-center gap-x-8 py-5 lg:grid-cols-[1fr_auto_minmax(0,20rem)]">
                <span className="f-head text-[clamp(1.8rem,4.4vw,3.8rem)] font-black uppercase leading-[0.95] tracking-[-0.03em] transition-transform duration-500 ease-site group-hover:translate-x-4">{t.name}</span>
                <span aria-hidden="true" className="relative hidden h-20 w-28 scale-50 overflow-hidden opacity-0 transition-[opacity,transform] duration-500 ease-site group-hover:scale-100 group-hover:opacity-100 lg:block">
                  <Image src={src} alt="" fill sizes="112px" className="object-cover" />
                </span>
                <span className="mt-1 text-[16px] opacity-80 lg:mt-0">{t.short}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
