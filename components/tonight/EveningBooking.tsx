"use client";

/* ==================================================================
   PICK YOUR EVENING (tonight page)
   ------------------------------------------------------------------
   <EveningBooking />  id="contact" (the assistant steps aside over it),
   with an anchor at #book for every "Book" button on the site.

   Booking, the Motema way: first the day (the next open days as big
   tiles, today first), then the time of day as hour blocks laid out
   like a timetable, with the after-work hours in orange. Then name,
   number, what it's for and consent. A summary line at the bottom
   says, in plain words, what you're asking for ("Thursday 26 December,
   between 18:00 and 19:00, for a check-up"). Sending opens WhatsApp
   with it written out. Nothing is stored or sent anywhere else.

   TO CONFIRM: the WhatsApp number (placeholder in SITE).
   ================================================================== */

import { useEffect, useState, type FormEvent } from "react";
import Button from "@/components/buttons/Button";
import { SITE } from "@/components/ui/site";
import { nextOpenDays, salonNow, WEEK } from "@/lib/hours";
import { openWhatsApp } from "@/lib/wa";

/* ==================================================================
   1. CONTENT
   ================================================================== */
type Day = ReturnType<typeof nextOpenDays>[number];
const REASONS = ["Check-up", "Assessment, not sure what I need", "Toothache", "Broken tooth", "Cleaning", "Something else"];
const WEEKDAY: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
const hh = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:00`;

/* ==================================================================
   2. SECTION
   ================================================================== */
export default function EveningBooking() {
  const [days, setDays] = useState<Day[]>([]);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<number | null>(null);
  const [nowMin, setNowMin] = useState(0);
  const [reason, setReason] = useState("Check-up");
  const [err, setErr] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const f = requestAnimationFrame(() => {
      setDays(nextOpenDays(6));
      setNowMin(salonNow().minutes);
    });
    return () => cancelAnimationFrame(f);
  }, []);

  const chosen = days[day];
  const w = chosen ? WEEK[WEEKDAY[chosen.weekday.slice(0, 3)] ?? 0] : null;
  const isToday = day === 0 && chosen && new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Johannesburg" }).format(new Date()) === chosen.iso;
  const slots: number[] = [];
  if (w && !w.closed) for (let m = toMin(w.open); m + 60 <= toMin(w.close); m += 60) if (!isToday || m >= nowMin + 30) slots.push(m);
  const summary = chosen ? `${chosen.label}${slot !== null ? `, between ${hh(slot)} and ${hh(slot + 60)}` : ""}, for ${reason.toLowerCase()}` : "";

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("website")) return;
    if (v("name").length < 2) return setErr("Please add your name.");
    if (v("phone").replace(/\D/g, "").length < 9) return setErr("Please add a number we can reach you on.");
    if (!f.get("consent")) return setErr("Please tick the box so we may use your details to reply.");
    setErr("");
    openWhatsApp([`Hi ${SITE.name}, I'd like to request an appointment: ${summary}.`, `Name: ${v("name")}`, `Number: ${v("phone")}`, v("note") && `Note: ${v("note")}`]);
    setSent(true);
  };

  return (
    <section id="contact" aria-labelledby="eve-h" className="py-section">
      <span id="book" className="block scroll-mt-28" />
      <div className="wrap">
        <h2 id="eve-h" className="text-[clamp(2.4rem,5vw,4.6rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em]">
          Ask for a time
        </h2>
        {sent ? (
          <div className="mt-10 bg-surface p-8 sm:p-12" role="status">
            <p className="text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.1]">WhatsApp is opening with your request.</p>
            <p className="mt-4 text-[18px]">Tap send, and the practice will reply to confirm what is available.</p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 font-bold text-brand underline underline-offset-4">
              Change it
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="mt-10 grid gap-10">
            <fieldset>
              <legend className="mb-4 text-[17px] font-bold">Day</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                {days.map((d, i) => (
                  <button key={d.iso} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setSlot(null); }} className={`grid min-h-24 content-between p-4 text-left transition-colors ${i === day ? "bg-foreground text-background" : "bg-surface hover:bg-surface-hover"}`}>
                    <span className="text-[15px] font-bold uppercase">{i === 0 && isToday ? "Today" : d.weekday}</span>
                    <span className="text-[24px] font-bold tracking-[-0.02em]">{d.short}</span>
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="mb-4 text-[17px] font-bold">Time</legend>
              {slots.length === 0 ? (
                <p className="text-[17px]">No more times today. Pick another day.</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {slots.map((m) => {
                    const late = m >= 17 * 60;
                    const on = slot === m;
                    return (
                      <button key={m} type="button" aria-pressed={on} onClick={() => setSlot(on ? null : m)} className={`tnum min-h-14 min-w-[7.5rem] px-4 text-[17px] font-bold transition-colors ${on ? "bg-brand text-white" : late ? "bg-accent-light text-foreground hover:bg-accent" : "bg-surface hover:bg-surface-hover"}`}>
                        {hh(m)}–{hh(m + 60)}
                      </button>
                    );
                  })}
                </div>
              )}
            </fieldset>
            <div className="grid gap-5 bg-surface p-6 sm:grid-cols-2 sm:p-10">
              <label className="grid gap-2 text-[16px] font-bold">
                Your name
                <input name="name" autoComplete="name" className="min-h-14 bg-white px-4 font-normal outline-none focus:ring-2 focus:ring-brand" />
              </label>
              <label className="grid gap-2 text-[16px] font-bold">
                Contact number
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className="min-h-14 bg-white px-4 font-normal outline-none focus:ring-2 focus:ring-brand" />
              </label>
              <label className="grid gap-2 text-[16px] font-bold">
                What for
                <select value={reason} onChange={(e) => setReason(e.target.value)} className="min-h-14 bg-white px-4 font-normal outline-none focus:ring-2 focus:ring-brand">
                  {REASONS.map((r) => (
                    <option key={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-2 text-[16px] font-bold">
                <span>
                  Note <span className="font-normal text-muted">Optional</span>
                </span>
                <input name="note" className="min-h-14 bg-white px-4 font-normal outline-none focus:ring-2 focus:ring-brand" />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <label className="flex min-h-11 cursor-pointer items-start gap-3 text-[15px] sm:col-span-2">
                <input type="checkbox" name="consent" className="mt-0.5 size-6 shrink-0 accent-[var(--brand)]" />
                <span>
                  {SITE.name} may use these details to reply about my appointment, as the{" "}
                  <a href="/privacy" className="underline underline-offset-4">
                    privacy policy
                  </a>{" "}
                  describes.
                </span>
              </label>
              <p className="text-[clamp(1.2rem,2vw,1.6rem)] font-bold leading-[1.25] sm:col-span-2" aria-live="polite">
                {summary}.
              </p>
              {err && (
                <p role="alert" className="font-bold text-red-800 sm:col-span-2">
                  {err}
                </p>
              )}
              <div className="sm:col-span-2">
                <Button type="submit" size="lg">
                  Send on WhatsApp
                </Button>
              </div>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
