/* ==================================================================
   MOTION PRESET (Dr BA Motema Inc)
   ------------------------------------------------------------------
   From the brand: a dentist who talks you through it. Motion is
   patient and clear, like an explanation: headings slide in from the
   left as if written on a board, copy settles slowly, and the scroll
   has a soft, unhurried glide.
   ================================================================== */

export type HeadingStyle = "rise" | "fade" | "blur" | "slide" | "tilt" | "clip" | "none";

export const MOTION = {
  ease: "power3.out",
  css: "cubic-bezier(0.65, 0, 0.35, 1)",
  lerp: 0.08,
  heading: { style: "clip" as HeadingStyle, duration: 1.15, stagger: 0.05 },
  up: { distance: 16, duration: 1.1, stagger: 0.1 },
};
