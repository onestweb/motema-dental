/* ==================================================================
   404 (Dr BA Motema Inc)
   ------------------------------------------------------------------
   Rendered by app/not-found.tsx.

   The teal stage: a plain explanation (this practice explains
   everything, even a missing page), two buttons and the main links as
   large rows, beside a photo of the treatment room with the tooth-N
   set over its corner. Parts rise in on load through <Reveal>.
   ================================================================== */

import Link from "next/link";
import Button from "@/components/buttons/Button";
import { Mark } from "@/components/ui/brand/Logo";
import Photo from "@/components/ui/media/Photo";
import { SplitWords } from "@/components/ui/motion/motion";
import Reveal from "@/components/ui/reveal/Reveal";
import { NAV_LINKS } from "@/components/ui/site";

export default function NotFound() {
  return (
    <Reveal id="hero" labelledBy="nf-h" className="overflow-hidden bg-header-background text-white">
      <div className="wrap grid min-h-[90svh] items-center gap-12 pb-16 pt-40 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 id="nf-h" className="text-[clamp(2.6rem,6vw,5.4rem)]">
            <SplitWords>Let us explain: no page here.</SplitWords>
          </h1>
          <p data-up className="mt-5 max-w-lg text-[18px] text-white/80">
            The link may be old, or the page has moved. Here&rsquo;s where you can go instead.
          </p>
          <div data-up className="mt-8 flex flex-wrap gap-3">
            <Button href="/" variant="sage">
              Back home
            </Button>
            <Button href="/contact" variant="light">
              Contact the practice
            </Button>
          </div>
          <ul className="mt-12 grid gap-2">
            {NAV_LINKS.map((l) => (
              <li data-up key={l.href}>
                <Link href={l.href.startsWith("#") ? `/${l.href}` : l.href} className="f-head flex justify-between rounded-[14px] bg-white/8 px-5 py-4 text-[22px] font-semibold transition-colors hover:bg-white/15">
                  {l.label}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <Photo src="/photos/surgery-room-team.jpg" alt="The treatment room, ready for the next patient" position="40% 50%" className="aspect-[4/5]" sizes="(min-width:768px) 35vw, 100vw" />
          <Mark className="absolute -bottom-6 -left-4 h-32 w-auto md:h-40" line="#ffffff" diag="var(--on-dark)" heavy />
        </div>
      </div>
    </Reveal>
  );
}
