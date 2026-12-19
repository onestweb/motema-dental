/* ==================================================================
   FAQ (home, treatments and contact pages)
   ------------------------------------------------------------------
   <Faq id="faq" title="Questions patients ask" items={HOME_FAQ} photo={...} />
   Props: id, title, items ({ q, a }[]), photo ({ src, alt, pos? }),
   tone ("white" | "surface"), flip (photo on the right).

   No boxes: the questions are set large, straight on the page, with
   room between them. Hovering a question slides it over a little and
   a sage line draws under it; opening one turns it teal, turns its
   plus into a cross and lets the answer roll down. Beside them the
   photo sits in a tall arch and stays put while you read (sticky).
   Native <details>, so it works without JavaScript and with a keyboard.
   Client reference: kopp "Services: Kaleida / Estrela" (rows that
   shift and open on hover).
   ================================================================== */

import Photo from "@/components/ui/media/Photo";
import Reveal from "@/components/ui/reveal/Reveal";
import { SplitWords } from "@/components/ui/motion/motion";

type Props = { id: string; title: string; items: { q: string; a: string }[]; photo: { src: string; alt: string; pos?: string }; tone?: "white" | "surface"; flip?: boolean };

export default function Faq({ id, title, items, photo, tone = "white", flip = false }: Props) {
  return (
    <Reveal id={id} labelledBy={`${id}-h`} className={`py-[clamp(5rem,12vw,10rem)] ${tone === "surface" ? "bg-surface" : ""}`}>
      <div className={`wrap grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-h`} className="text-[clamp(2.4rem,4.4vw,4rem)] tracking-[-0.035em]">
            <SplitWords>{title}</SplitWords>
          </h2>
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} rounded={false} className="mt-8 hidden aspect-[4/5] rounded-none lg:block" />
        </div>

        <div className="lg:pt-2">
          {items.map((f) => (
            <details data-up key={f.q} className="group py-[clamp(0.9rem,1.8vw,1.4rem)]">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                <span className="relative pb-1.5 text-[clamp(1.4rem,2.3vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.02em] transition-[transform,color] duration-500 ease-site group-hover:translate-x-2 group-open:translate-x-2 group-open:text-brand">
                  {f.q}
                  <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 rounded-full bg-accent transition-transform duration-500 ease-site group-hover:scale-x-100 group-open:scale-x-100" />
                </span>
                <span aria-hidden="true" className="relative mt-2 grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white transition-transform duration-500 ease-site group-open:rotate-[135deg] group-open:bg-accent">
                  <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                  <span className="absolute h-3.5 w-0.5 rounded bg-current" />
                </span>
              </summary>
              <p className="max-w-2xl pl-2 pt-4 text-[18px] leading-[1.6] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
