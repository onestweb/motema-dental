/* Privacy policy (POPIA): what the enquiry form and the assistant do with
   a visitor's details. Uses the shared page hero and a reveal section.
   CONFIRM with the practice before launch. */

import type { Metadata } from "next";
import PageHero from "@/components/page/PageHero";
import Reveal from "@/components/ui/reveal/Reveal";
import { SITE } from "@/components/ui/site";

export const metadata: Metadata = { title: "Privacy policy" };

const POINTS = [
  ["What we collect", "Only what you type into the appointment form or the booking card in the chat: your name, number, optional email, preferred day and reason for your visit."],
  ["How it reaches us", "Nothing is stored or sent by this website. When you press send, WhatsApp opens on your phone with your message written out, and you choose whether to send it."],
  ["What we use it for", "Only to reply to you and arrange your appointment. We never sell or share your details for marketing."],
  ["The chat assistant", "Instant answers are matched in your browser from this website's own text. Your questions are not saved by the site."],
  ["Your rights", `Under POPIA you may ask us what we hold about you, ask us to correct it or delete it. Contact ${SITE.email} or call ${SITE.phone.display}.`],
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Your details, kept simple"
        text={`How ${SITE.name} handles what you share through this website, explained as plainly as everything else.`}
        photo={{ src: "/photos/hygienist-explaining.jpg", alt: "A patient and the dental team talking in the treatment room", pos: "40% 40%" }}
      />
      <Reveal id="policy" labelledBy="policy-h" className="py-[clamp(4rem,9vw,7rem)]">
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
