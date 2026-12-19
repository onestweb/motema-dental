"use client";

/* ==================================================================
   PAGE HERO (treatments and contact pages)
   ------------------------------------------------------------------
   <PageHero title="..." text="..." photo={...} cta={{ label, href }} />

   The home hero's teal stage, calmer: the headline and a short intro
   on the left, a tall photo on the right with the sage diagonal of the
   tooth-N drawn across its corner as it opens.
   id="hero" so the navbar stays see-through over it.
   ================================================================== */

import { useRef } from "react";
import Button from "@/components/buttons/Button";
import Photo from "@/components/ui/media/Photo";
import { gsap, revealUp, revealWords, SplitWords, useGsap } from "@/components/ui/motion/motion";

type Props = { title: string; text: string; photo: { src: string; alt: string; pos?: string }; cta?: { label: string; href: string; external?: boolean }; second?: { label: string; href: string } };

export default function PageHero({ title, text, photo, cta, second }: Props) {
  const ref = useRef<HTMLElement | null>(null);
  useGsap(ref, (root) => {
    const tl = gsap.timeline({ delay: 0.1 });
    tl.add(revealWords(root.querySelectorAll("[data-word]")), 0)
      .add(revealUp(root.querySelectorAll("[data-up]")), 0.35)
      .fromTo(root.querySelector("[data-img]"), { clipPath: "inset(0% 100% 0% 0% round 16px)" }, { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.4, ease: "power3.inOut", clearProps: "clipPath" }, 0)
      .fromTo(root.querySelector("[data-sweep]"), { strokeDashoffset: 120 }, { strokeDashoffset: 0, duration: 1.4, ease: "power3.out" }, 0.6);
  });
  return (
    <section ref={ref} id="hero" aria-labelledby="page-h" className="bg-header-background text-white">
      <div className="wrap grid items-end gap-12 pb-[clamp(3rem,7vw,6rem)] pt-40 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pt-48">
        <div className="pb-4">
          <h1 id="page-h" className="text-[clamp(2.6rem,5.2vw,4.9rem)] leading-[1.0]">
            <SplitWords>{title}</SplitWords>
          </h1>
          <p data-up className="mt-6 max-w-xl text-[19px] text-white/85">
            {text}
          </p>
          {(cta || second) && (
            <div data-up className="mt-9 flex flex-wrap gap-3">
              {cta && (
                <Button href={cta.href} external={cta.external} variant="sage" size="lg">
                  {cta.label}
                </Button>
              )}
              {second && (
                <Button href={second.href} variant="light" size="lg">
                  {second.label}
                </Button>
              )}
            </div>
          )}
        </div>
        <div className="relative">
          <Photo src={photo.src} alt={photo.alt} position={photo.pos} priority className="aspect-[4/5] lg:aspect-[5/6]" sizes="(min-width:1024px) 40vw, 100vw" />
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -bottom-6 -left-6 size-28 lg:-bottom-10 lg:-left-10 lg:size-40">
            <path data-sweep d="M12 12 L88 88" fill="none" stroke="var(--accent)" strokeWidth="12" strokeLinecap="round" strokeDasharray="120" />
          </svg>
        </div>
      </div>
    </section>
  );
}
