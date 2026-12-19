"use client";

/* ==================================================================
   FINAL APPOINTMENT CTA (ends every page)
   ------------------------------------------------------------------
   <BookingBand />
   <BookingBand title="..." text="..." photo={...} />

   Letters that light up. The name MOTEMA runs across the whole width
   in heavy capitals on sand; hover a letter (or tap it) and a photo
   of the practice shows through that letter, each one a different
   picture. Under it, the invitation and the rollover buttons.
   Client reference: kopp footers "Hover image footer" (each letter
   turns into a photo as you hover it).
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE, whatsappHref } from "@/components/ui/site";

type Props = { title?: string; text?: string; photo?: { src: string; alt: string; pos?: string } };

const WORD = "MOTEMA";
const PICS = ["/photos/clip-1.jpg", "/photos/dentist-loupes.jpg", "/photos/hygienist-explaining.jpg", "/photos/surgery-room-team.jpg", "/photos/smile-photo.jpg", "/photos/patient-chair-view.jpg"];

export default function BookingBand({ title = "See you after work.", text = "Weekdays until 8 PM and on weekends. Call, WhatsApp or send a request." }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.from(root.querySelectorAll("[data-letter]"), { yPercent: 100, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: root, start: "top 75%", once: true } });
    gsap.from(root.querySelectorAll("[data-up]"), { autoAlpha: 0, y: 22, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: root, start: "top 55%", once: true } });
  });

  return (
    <section ref={ref} id="book-now" aria-labelledby="book-now-h" className="overflow-hidden bg-surface pt-[clamp(4rem,8vw,6rem)]">
      <div className="wrap grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 id="book-now-h" data-up className="f-head text-[clamp(2.6rem,6vw,5.4rem)] font-black uppercase leading-[0.88] tracking-[-0.03em]">
            {title}
          </h2>
          <p data-up className="mt-4 max-w-md text-[18px]">
            {text}
          </p>
        </div>
        <div data-up className="flex flex-wrap gap-3">
          <Button href={`tel:${SITE.phone.tel}`} size="lg">
            Call us
          </Button>
          <Button href={whatsappHref("Hi Dr Motema, I'd like to book an after-work appointment.")} external variant="sage" size="lg">
            WhatsApp
          </Button>
        </div>
      </div>
      <p aria-hidden="true" className="f-head mt-[clamp(3rem,6vw,5rem)] flex select-none justify-between overflow-hidden px-[var(--gutter)] text-[clamp(5rem,20vw,20rem)] font-black leading-[0.78] tracking-[-0.05em]">
        {WORD.split("").map((c, i) => (
          <span
            key={i}
            data-letter
            /* taste-skill-ignore: a real photo shows through the letter on hover, not a gradient */
            className="block bg-cover bg-center bg-clip-text text-foreground transition-colors duration-300 [-webkit-background-clip:text] hover:text-transparent active:text-transparent"
            style={{ backgroundImage: `url(${PICS[i]})` }}
          >
            {c}
          </span>
        ))}
      </p>
    </section>
  );
}
