"use client";

/* ==================================================================
   FOOTER (Dr BA Motema Inc)
   ------------------------------------------------------------------
   Rendered once in app/layout.tsx.

   A calm teal-mist close: columns for the practice, links, contact
   and hours on top, then the wordmark set across the full width of
   the page (the tooth standing in for the N), and a bottom row with
   privacy, copyright, the studio credit and "Back to top".

   Sections in this file:
     1. CONTENT
     2. FOOTER
   ================================================================== */

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui/brand/Logo";
import { onSectionClick } from "@/components/ui/navbar/sections";
import { FOOTER_LINKS, SITE } from "@/components/ui/site";
import { WEEK } from "@/lib/hours";
import { copyright, scrollToTop, useYear } from "./footerTools";

/* ==================================================================
   1. CONTENT
   ================================================================== */
const ABOUT = "A dental practice at 10 Constantia Street, Reitzpark, for people with full days.";

/* ==================================================================
   2. FOOTER
   ================================================================== */
export default function Footer() {
  const year = useYear();
  const pathname = usePathname();
  const router = useRouter();
  const hours = [
    { d: "Monday to Friday", h: WEEK[0].closed ? "Closed" : `${WEEK[0].open} to ${WEEK[0].close}` },
    { d: "Saturday", h: WEEK[5].closed ? "Closed" : `${WEEK[5].open} to ${WEEK[5].close}` },
    { d: "Sunday", h: WEEK[6].closed ? "Closed" : `${WEEK[6].open} to ${WEEK[6].close}` },
  ];
  return (
    <footer className="bg-surface text-foreground">
      <div className="wrap pt-[clamp(4rem,8vw,6rem)]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <p className="max-w-xs text-[18px]">{ABOUT}</p>
            <a href={`tel:${SITE.phone.tel}`} className="f-head mt-6 block text-[34px] font-semibold text-brand">
              {SITE.phone.display}
            </a>
          </div>
          <nav aria-label="Footer">
            <p className="font-semibold">Explore</p>
            <ul className="mt-3 grid gap-2 text-[16px]">
              {FOOTER_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={(e) => onSectionClick(e, l.href, pathname, router)} className="hover:text-brand hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="font-semibold">Visit</p>
            <address className="mt-3 grid gap-2 text-[16px] not-italic">
              <span>
                {SITE.street}
                <br />
                {SITE.streetLine2}, {SITE.town}
              </span>
              <a href={`mailto:${SITE.email}`} className="break-all hover:text-brand">
                {SITE.email}
              </a>
              <a href={SITE.maps} target="_blank" rel="noopener noreferrer" className="font-semibold text-[color-mix(in_oklch,var(--brand)_80%,black)] underline decoration-accent decoration-2 underline-offset-4">
                Directions
              </a>
            </address>
          </div>
          <div>
            <p className="font-semibold">Hours</p>
            <dl className="mt-3 grid gap-2 text-[16px] tnum">
              {hours.map((h) => (
                <div key={h.d}>
                  <dt className="text-muted">{h.d}</dt>
                  <dd>{h.h}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <p aria-hidden="true" className="mt-16 text-[clamp(3.4rem,12vw,12rem)] leading-[0.9]">
          <Logo />
        </p>
        <div className="flex flex-col gap-4 py-8 text-[14px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copyright(year)}.{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-foreground">
              Privacy policy
            </Link>
          </p>
          <div className="flex items-center gap-6">
            <a href={SITE.credit.href} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
              {SITE.credit.label}
            </a>
            <button type="button" onClick={scrollToTop} className="min-h-11 rounded-control bg-white px-4 py-2 font-medium text-foreground hover:bg-white/70">
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
