/* ==================================================================
   LOGO (Dr BA Motema Inc)
   ------------------------------------------------------------------
   <Mark className="size-10" />    the M: two green uprights, an orange chevron
   <Logo tone="dark" />            the M beside MOTEMA

   From the brand kit: an M built from two Reitz-green blocks with a
   sunset-orange chevron between them, like a door open late.
   ================================================================== */

export function Mark({ className = "", line = "var(--brand)", diag = "var(--accent)" }: { className?: string; line?: string; diag?: string; heavy?: boolean }) {
  return (
    <svg viewBox="0 14 126 112" className={className} aria-hidden="true">
      <rect x="6" y="20" width="26" height="100" rx="3" fill={line} />
      <rect x="94" y="20" width="26" height="100" rx="3" fill={line} />
      <polygon points="32,20 63,72 94,20 94,52 63,104 32,52" fill={diag} />
    </svg>
  );
}

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const ink = tone === "dark" ? "var(--foreground)" : "#fbf7f0";
  return (
    <span className={`f-head inline-flex items-center gap-[0.28em] font-extrabold uppercase tracking-[-0.01em] ${className}`} style={{ color: ink }}>
      <span className="sr-only">Dr BA Motema Inc</span>
      <Mark className="h-[0.82em] w-auto" line={tone === "dark" ? "var(--brand)" : "#5fbf84"} />
      <span aria-hidden="true">Motema</span>
    </span>
  );
}
