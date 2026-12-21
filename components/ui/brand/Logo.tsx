/* ==================================================================
   LOGO (Dr BA Motema Inc)
   ------------------------------------------------------------------
   <Mark className="size-10" />    the tooth M: two green halves of a
                                   molar, an orange chevron between them
   <Logo tone="dark" />            the tooth M standing in for the M of
                                   MOTEMA, so the name reads M-OTEMA

   From the brand kit: an M built from two Reitz-green blocks with a
   sunset-orange chevron between them, like a door open late. The
   green blocks are drawn as the two halves of a molar (rounded cusps
   on top, a root running down from each), so the M is also a tooth.
   ================================================================== */

/** The two halves of the tooth and the chevron, in the 0 14 126 112 box. */
export const TOOTH_LEFT = "M4 40 C4 25 12 16 23 16 C31 16 37 21 40 28 L40 76 C40 98 37 115 31 121 C27 125 21 124 20 116 C18 100 15 86 10 75 C6 66 4 54 4 40 Z";
export const TOOTH_RIGHT = "M122 40 C122 25 114 16 103 16 C95 16 89 21 86 28 L86 76 C86 98 89 115 95 121 C99 125 105 124 106 116 C108 100 111 86 116 75 C120 66 122 54 122 40 Z";
export const TOOTH_CHEVRON = "M40 28 L63 60 L86 28 L86 60 L63 93 L40 60 Z";
export const MARK_VIEWBOX = "0 14 126 112";

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)" }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} aria-hidden="true">
      <path d={TOOTH_LEFT} fill={line} />
      <path d={TOOTH_RIGHT} fill={line} />
      <path d={TOOTH_CHEVRON} fill={diag} />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--foreground)" : "#fbf7f0";
  return (
    <span className={`f-head inline-flex items-center gap-[0.05em] font-extrabold uppercase tracking-[-0.01em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Dr BA Motema Inc</span>
      {/* the tooth M is the first letter: cusps level with the capitals, roots dipping just under the line */}
      <Mark className="h-[0.9em] w-auto translate-y-[0.08em]" line={tone === "dark" ? "var(--brand)" : "#5fbf84"} />
      <span aria-hidden="true">otema</span>
    </span>
  );
}
