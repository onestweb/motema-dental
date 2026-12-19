/* Home page: the sections in order (components/home/<name>/).
   Navbar, footer, assistant and smooth scrolling come from app/layout.tsx. */

import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import Faq from "@/components/home/faq/Faq";
import FirstVisit from "@/components/home/firstvisit/FirstVisit";
import Hero from "@/components/home/hero/Hero";
import Practice from "@/components/home/practice/Practice";
import Services from "@/components/home/services/Services";
import Visit from "@/components/home/visit/Visit";
import Why from "@/components/home/why/Why";
import { HOME_FAQ } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Hero />
      <Practice />
      <Why />
      <Services />
      <Dentist />
      <FirstVisit />
      <Faq id="faq" title="Questions patients ask" items={HOME_FAQ} photo={{ src: "/photos/smile-photo.jpg", alt: "A dentist photographing a smiling patient's teeth", pos: "50% 40%" }} flip />
      <Visit />
      <BookingBand />
    </>
  );
}
