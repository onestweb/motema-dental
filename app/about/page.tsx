/* About Us: how the practice works and the dentist. */

import type { Metadata } from "next";
import Approach from "@/components/about/Approach";
import BookingBand from "@/components/home/booking/BookingBand";
import Dentist from "@/components/home/dentist/Dentist";
import SkyHero from "@/components/inner/SkyHero";
import Team from "@/components/samples/Team";

export const metadata: Metadata = {
  title: "About Us",
  description: "Dr BA Motema Inc, a general dental practice at 10 Constantia Street, Reitzpark, Welkom. How a visit works and who you will see.",
};

export default function AboutPage() {
  return (
    <>
      <SkyHero
        title="About|the practice"
        text="A general dental practice in Reitzpark, planned around the times you can come in."
        photo={{ src: "/photos/teal-room.jpg", alt: "A dental treatment room with a patient in the chair", pos: "50% 40%" }}
      />
      <Approach />
      <Dentist />
      <Team />
      <BookingBand />
    </>
  );
}
