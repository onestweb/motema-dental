/* ==================================================================
   SECTION HEADING (Motema)
   ------------------------------------------------------------------
   <SectionHeading id="why-h" title="Nothing done without a word" mark="word" text="..." />
   Props: id, title, mark? (one word of the title to set in sage),
   text?, align ("left" | "split"), tone ("dark" | "light"), as.

   The treatment: no label above. A sentence-case Albert Sans title
   that wipes in from the left, like being written on a board, with
   one chosen word in sage (the colour of the logo's diagonal). "split"
   puts the text beside the title on wide screens.
   ================================================================== */

import { Fragment } from "react";
import { SplitWords } from "@/components/ui/motion/motion";

type Props = { id?: string; title: string; mark?: string; text?: string; align?: "left" | "split"; tone?: "dark" | "light"; as?: "h1" | "h2" };

export default function SectionHeading({ id, title, mark, text, align = "left", tone = "dark", as: H = "h2" }: Props) {
  const muted = tone === "dark" ? "text-muted" : "text-white/80";
  const parts = mark ? title.split(mark) : [title];
  return (
    <div className={align === "split" ? "grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" : "max-w-3xl"}>
      <H id={id} className={`text-[clamp(2.3rem,4.8vw,4.2rem)] ${tone === "dark" ? "text-foreground" : "text-white"}`}>
        {parts.map((p, i) => (
          <Fragment key={i}>
            {p.trim() && <SplitWords>{p.trim()}</SplitWords>}
            {i < parts.length - 1 && (
              <>
                {" "}
                <span className={tone === "dark" ? "text-[var(--brand)]" : "text-[var(--on-dark)]"}>
                  <SplitWords>{mark!}</SplitWords>
                </span>{" "}
              </>
            )}
          </Fragment>
        ))}
      </H>
      {text && (
        <p data-up className={`mt-5 max-w-xl text-[18px] leading-relaxed ${muted} ${align === "split" ? "lg:mt-0" : ""}`}>
          {text}
        </p>
      )}
    </div>
  );
}
