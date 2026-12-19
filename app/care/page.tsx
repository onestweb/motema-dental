/* After-hours care: every treatment on the evening timetable, sorted
   by how long it takes. Sections live in components/care/ and findus/. */

import type { Metadata } from "next";
import EveningPlanner from "@/components/care/EveningPlanner";
import QuickFire from "@/components/findus/QuickFire";
import BookingBand from "@/components/home/booking/BookingBand";
import SkyHero from "@/components/inner/SkyHero";
import { TREATMENT_FAQ } from "@/lib/content";

export const metadata: Metadata = {
  title: "After-hours care",
  description: "Check-ups, cleaning, fillings, extractions, root canals, crowns, dentures and children's dentistry at Dr BA Motema, Reitzpark, sorted by how long they take.",
};

export default function CarePage() {
  return (
    <>
      <SkyHero
        title="After|work"
        text="Most treatments fit into an evening. Tell us when you can get here, and see what you'd be done by."
        photo={{ src: "/photos/curing.jpg", alt: "A dentist setting a filling with a curing light", pos: "50% 40%" }}
      />
      <EveningPlanner />
      <QuickFire id="care-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand />
    </>
  );
}
