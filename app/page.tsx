/* Home page: the sections in order (components/home/<name>/), then the
   request form (#book), the opening hours (#hours), the map (#find-us)
   and the common questions. Navbar, footer, assistant and smooth
   scrolling come from app/layout.tsx. */

import OnYourWay from "@/components/findus/OnYourWay";
import QuickFire from "@/components/findus/QuickFire";
import BookingBand from "@/components/home/booking/BookingBand";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";
import DayDial from "@/components/tonight/DayDial";
import EveningBooking from "@/components/tonight/EveningBooking";
import { HOME_FAQ } from "@/lib/content";
import BeforeAfter from "@/components/samples/BeforeAfter";
import Reviews from "@/components/samples/Reviews";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <Services />
      <BeforeAfter />
      <FirstVisit />
      <Reviews />
      <EveningBooking />
      <DayDial />
      <OnYourWay />
      <QuickFire id="questions" title="Common questions" items={HOME_FAQ} />
      <BookingBand />
    </>
  );
}
