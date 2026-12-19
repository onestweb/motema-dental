"use client";

/* ==================================================================
   SCROLL WORDS (after Framer "Reveal Text On Scroll" / "Text Reveal")
   ------------------------------------------------------------------
   <ScrollWords text="..." className="text-[18px]" />

   A paragraph whose words start pale and turn full ink one after the
   other as the paragraph scrolls up through the screen, so the eye
   reads along with the scroll. Without script, or with reduced
   motion, the text is simply there in full ink.

   Props: text, className, as ("p" | "blockquote"), from (start
   opacity, default 0.2).
   ================================================================== */

import { useRef } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";

type Props = { text: string; className?: string; as?: "p" | "blockquote"; from?: number };

export default function ScrollWords({ text, className = "", as = "p", from = 0.2 }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  useGsap(ref, (root) => {
    gsap.fromTo(root.querySelectorAll("[data-w]"), { opacity: from }, { opacity: 1, ease: "none", stagger: 0.05, scrollTrigger: { trigger: root, start: "top 85%", end: "bottom 45%", scrub: 0.4 } });
  });

  const Tag = as;
  return (
    <Tag ref={ref as never} className={className}>
      {text.split(" ").map((w, i) => (
        <span data-w key={i}>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}
