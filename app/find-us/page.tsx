/* Find us: Constantia Street on the map, the number and after-hours
   note, then the general questions. Sections live in components/findus/. */

import type { Metadata } from "next";
import OnYourWay from "@/components/findus/OnYourWay";
import QuickFire from "@/components/findus/QuickFire";
import BookingBand from "@/components/home/booking/BookingBand";
import SkyHero from "@/components/inner/SkyHero";
import { HOME_FAQ } from "@/lib/content";
import { SITE } from "@/components/ui/site";

export const metadata: Metadata = {
  title: "Find us",
  description: `${SITE.name}, ${SITE.addressLine}, ${SITE.town}. Open until 8 PM on weekdays and on weekends.`,
};

export default function FindUsPage() {
  return (
    <>
      <SkyHero
        title="On your|way home"
        text="10 Constantia Street in Reitzpark, a short drive from anywhere in Welkom, with the lights on until eight."
        photo={{ src: "/photos/teal-room.jpg", alt: "A dental treatment room with a patient in the chair", pos: "50% 40%" }}
      />
      <OnYourWay />
      <QuickFire id="questions-general" title="Before you come" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
