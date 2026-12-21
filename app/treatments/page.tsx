/* Treatments: every treatment in bands of colour, morning to night,
   then the treatment questions. */

import type { Metadata } from "next";
import TreatmentBoard from "@/components/care/TreatmentBoard";
import QuickFire from "@/components/findus/QuickFire";
import BookingBand from "@/components/home/booking/BookingBand";
import SkyHero from "@/components/inner/SkyHero";
import { TREATMENT_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";

export const metadata: Metadata = {
  title: "Treatments",
  description: "Dental treatments explained by Dr BA Motema's practice in Reitzpark, Welkom: what each one is, why it may be recommended and what to ask.",
};

export default function TreatmentsPage() {
  return (
    <>
      <SkyHero
        title="Dental|treatments"
        text="Open a row to see what a treatment is, why it might be recommended, what generally happens and what to ask."
        photo={{ src: "/photos/curing.jpg", alt: "A dentist setting a filling with a curing light", pos: "50% 40%" }}
      />
      <TreatmentBoard />
      <BeforeAfter start={2} />
      <QuickFire id="treatment-questions" title="About treatment" items={TREATMENT_FAQ} />
      <BookingBand title="Not sure what to ask for?" text="Ask for an assessment. The dentist examines you first and then explains the options." />
    </>
  );
}
