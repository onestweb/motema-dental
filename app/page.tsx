/* Home page: the sections in order (components/home/<name>/).
   The late hours lead, because "open after work" is the practice's
   story; booking, hours, map and questions live on /tonight and /find-us.
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Why from "@/components/home/why/Why";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <FirstVisit />
      <Services />
      <Dentist />
      <BookingBand />
    </>
  );
}
