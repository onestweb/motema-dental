/* Tonight: pick a day and an hour, the seven-day dial, and booking
   questions. Sections live in components/tonight/ and findus/. */

import type { Metadata } from "next";
import QuickFire from "@/components/findus/QuickFire";
import SkyHero from "@/components/inner/SkyHero";
import DayDial from "@/components/tonight/DayDial";
import EveningBooking from "@/components/tonight/EveningBooking";
import Button from "@/components/buttons/Button";
import { CONTACT_FAQ } from "@/lib/content";
import { SITE } from "@/components/ui/site";

export const metadata: Metadata = {
  title: "Book tonight",
  description: `Book an evening or weekend appointment at ${SITE.name}, ${SITE.addressLine}. Open until 8 PM on weekdays and on weekends.`,
};

export default function TonightPage() {
  return (
    <>
      <SkyHero
        title="Book|tonight"
        text="Open until 8 PM on weekdays and on weekends. Pick a day and an hour below, and WhatsApp opens with your request."
        photo={{ src: "/photos/warm-room.jpg", alt: "A dentist treating a patient in a warmly lit room", pos: "45% 40%" }}
      >
        <Button href="#book">Pick your time</Button>
      </SkyHero>
      <EveningBooking />
      <DayDial />
      <QuickFire id="questions" title="Booking, fast" items={CONTACT_FAQ} />
    </>
  );
}
