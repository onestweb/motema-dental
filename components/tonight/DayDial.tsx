"use client";

/* ==================================================================
   THE DAY DIAL (tonight page)
   ------------------------------------------------------------------
   <DayDial />  id="hours"

   Opening hours as a 24-hour clock face. The open part of the chosen
   day is drawn as a thick green arc round the dial, the hours after
   five in orange so the late opening shows at a glance, with a hand at
   the current Welkom time when today is chosen. Seven day buttons
   switch the arc (it redraws itself), and the opening and closing
   times are written large in the middle.

   TO CONFIRM: weekend times (the Google listing says open on
   weekends; the exact hours are demo values).
   ================================================================== */

import { useEffect, useRef, useState } from "react";
import { gsap, useGsap } from "@/components/ui/motion/motion";
import { SITE } from "@/components/ui/site";
import { salonNow, WEEK } from "@/lib/hours";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const R = 120;
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const pt = (m: number, r = R) => {
  const a = (m / 1440) * Math.PI * 2 - Math.PI / 2;
  return [150 + r * Math.cos(a), 150 + r * Math.sin(a)];
};
const arc = (from: number, to: number) => {
  const [x1, y1] = pt(from);
  const [x2, y2] = pt(to);
  return `M${x1} ${y1} A${R} ${R} 0 ${to - from > 720 ? 1 : 0} 1 ${x2} ${y2}`;
};

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function DayDial() {
  const ref = useRef<HTMLElement | null>(null);
  const [day, setDay] = useState(0);
  const [now, setNow] = useState<{ day: number; minutes: number } | null>(null);
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      const n = salonNow();
      setNow(n);
      setDay(n.day);
    });
    return () => cancelAnimationFrame(f);
  }, []);
  const d = WEEK[day];

  useGsap(
    ref,
    (root) => {
      root.querySelectorAll<SVGPathElement>("[data-arc]").forEach((p, i) => {
        const len = p.getTotalLength();
        gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1, delay: i * 0.5, ease: "power2.inOut" });
      });
    },
    [day],
  );

  const open = d.closed ? null : toMin(d.open);
  const close = d.closed ? null : toMin(d.close);
  const late = open !== null && close !== null && close > 17 * 60 ? Math.max(open, 17 * 60) : null;

  return (
    <section ref={ref} id="hours" aria-labelledby="dial-h" className="bg-header-background py-section text-[var(--header-foreground)]">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <h2 id="dial-h" className="text-[clamp(2.2rem,3.8vw,3.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
            Seven days,
            <br />
            <span className="text-accent">late on weekdays</span>
          </h2>
          <div className="mt-10 flex flex-wrap gap-2" role="radiogroup" aria-label="Day of the week">
            {WEEK.map((w, i) => (
              <button key={w.day} type="button" role="radio" aria-checked={i === day} onClick={() => setDay(i)} className={`min-h-12 min-w-14 px-4 text-[16px] font-bold transition-colors ${i === day ? "bg-accent text-foreground" : "bg-white/10 hover:bg-white/20"}`}>
                {w.day.slice(0, 3)}
                {now?.day === i && <span className="sr-only"> (today)</span>}
              </button>
            ))}
          </div>
          <p className="mt-8 text-[17px] text-white/75">Orange marks the hours after five. Opening hours are not the same as open appointments, so please ask for a time. {SITE.holidays}</p>
        </div>
        <figure className="relative mx-auto w-full max-w-[26rem]">
          <svg viewBox="0 0 300 300" className="w-full" role="img" aria-label={d.closed ? `${d.day}: closed` : `${d.day}: open ${d.open} to ${d.close}`}>
            <circle cx="150" cy="150" r={R} fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="26" />
            {Array.from({ length: 24 }, (_, h) => {
              const [x1, y1] = pt(h * 60, R + 20);
              const [x2, y2] = pt(h * 60, R + (h % 6 ? 24 : 30));
              return <line key={h} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,.45)" strokeWidth={h % 6 ? 1.5 : 3} />;
            })}
            {[0, 6, 12, 18].map((h) => {
              const [x, y] = pt(h * 60, R - 34);
              return (
                <text key={h} x={x} y={y + 5} textAnchor="middle" className="fill-white/60 text-[13px] font-bold">
                  {String(h).padStart(2, "0")}
                </text>
              );
            })}
            {open !== null && close !== null && <path key={`a${day}`} data-arc d={arc(open, late ?? close)} fill="none" stroke="var(--brand)" strokeWidth="26" />}
            {late !== null && close !== null && <path key={`b${day}`} data-arc d={arc(late, close)} fill="none" stroke="var(--accent)" strokeWidth="26" />}
            {now && now.day === day && (
              <g>
                <line x1="150" y1="150" x2={pt(now.minutes, R + 8)[0]} y2={pt(now.minutes, R + 8)[1]} stroke="#fbf7f0" strokeWidth="3" strokeLinecap="round" />
                <circle cx="150" cy="150" r="6" fill="#fbf7f0" />
              </g>
            )}
          </svg>
          <figcaption className="pointer-events-none absolute inset-0 grid place-items-center text-center">
            <span key={day} className="[animation:ask-in_.5s_var(--motion-ease)]">
              <span className="block text-[15px] font-bold uppercase text-white/70">{d.day}</span>
              <span className="tnum mt-1 block text-[clamp(1.6rem,4vw,2.2rem)] font-bold leading-[1.05]">{d.closed ? "Closed" : d.open}</span>
              {!d.closed && <span className="tnum block text-[clamp(1.6rem,4vw,2.2rem)] font-bold leading-[1.05] text-accent">{d.close}</span>}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
