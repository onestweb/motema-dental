"use client";

/* ==================================================================
   ASK + WHATSAPP (Dr BA Motema Inc)
   ------------------------------------------------------------------
   The button is a square of Free State sky. A wheel turns behind the
   hills: the sun comes up with the tooth M, then sets as the moon rises
   with WhatsApp, and the sky goes from day to dusk.

   The logic is in AskWidget.tsx, the answers in answers.ts and the
   look in ask.css (THEME). Only the words and the button live here.
   ================================================================== */

import { Mark } from "@/components/ui/brand/Logo";
import AskWidget, { WaGlyph, type AskConfig, type AskLang } from "./AskWidget";
import "./ask.css";

function Launcher({ lang }: { lang: AskLang }) {
  return (
    <span className="mo-sky">
      <span className="mo-dusk" />
      <span className="mo-wheel">
        <span className="mo-sun">
          <Mark line="#ffffff" diag="#1d2420" />
        </span>
        <span className="mo-moon">
          <WaGlyph />
        </span>
      </span>
      <svg className="mo-hills" viewBox="0 0 104 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 14 L18 14 L26 4 L58 4 L66 13 L104 13 V40 H0 Z" fill="#26663f" />
        <path d="M0 22 H104 V40 H0 Z" fill="#1d2420" />
      </svg>
      <span className="mo-name">
        <b>{lang === "af" ? "Vra Motema" : "Ask Motema"}</b>
        <b>WhatsApp</b>
      </span>
    </span>
  );
}

const CONFIG: AskConfig = {
  id: "mo",
  mark: <Mark />,
  en: {
    assistant: "Ask Motema",
    greet: "Hello! Ask about our hours, where we are or a treatment. Anything I can't answer goes to the practice on WhatsApp.",
    quick: ["When are you open?", "Where are you?"],
  },
  af: {
    assistant: "Vra Motema",
    greet: "Hallo! Vra oor ons ure, waar ons is of 'n behandeling. Wat ek nie kan antwoord nie, stuur jy na die praktyk op WhatsApp.",
    quick: ["Wanneer is julle oop?", "Waar is julle?"],
  },
  launcher: ({ lang }) => <Launcher lang={lang} />,
};

export default function AskSite() {
  return <AskWidget config={CONFIG} />;
}
