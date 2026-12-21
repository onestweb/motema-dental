/* Privacy policy (POPIA): what the enquiry form and the assistant do with
   a visitor's details. Uses the shared page hero and a reveal section.
   CONFIRM with the practice before launch. */

import type { Metadata } from "next";
import SkyHero from "@/components/inner/SkyHero";
import Reveal from "@/components/ui/reveal/Reveal";
import { SITE } from "@/components/ui/site";

export const metadata: Metadata = { title: "Privacy policy" };

const POINTS = [
  ["What we collect", "Only what you type into the appointment form or the booking card in the chat: your name, number, optional email, preferred day and reason for your visit."],
  ["How it reaches us", "The appointment form and the booking card don't store or send anything themselves. When you press send, WhatsApp opens on your phone with your message written out, and you choose whether to send it."],
  ["What we use it for", "Only to reply to you and arrange your appointment. We never sell or share your details for marketing."],
  ["The chat assistant", "Questions you type may be answered by an AI service run by our website provider on Cloudflare. It receives only what you type in the chat, and does not save it. Questions about pain, medicine, prices and bookings are answered in your browser instead. Please don't type health details."],
  ["Your rights", `Under POPIA you may ask us what we hold about you, ask us to correct it or delete it. Contact ${SITE.email} or call ${SITE.phone.display}.`],
];

export default function PrivacyPage() {
  return (
    <>
      <SkyHero title="Your|details" text={`How ${SITE.name} handles what you share through this website, explained as plainly as everything else.`} photo={{ src: "/photos/warm-pair.jpg", alt: "Two dentists treating a patient", pos: "50% 40%" }} />
      <Reveal id="policy" labelledBy="policy-h" className="py-section">
        <div className="wrap">
          <h2 id="policy-h" className="sr-only">
            Privacy policy
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {POINTS.map(([h, t]) => (
              <div data-up key={h} className="rounded-card bg-surface p-7 sm:p-9">
                <h3 className="text-[24px]">{h}</h3>
                <p className="mt-3 max-w-[60ch] text-[17px]">{t}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
