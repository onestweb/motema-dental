/* ==================================================================
   BUTTON (the one button for the whole site)
   ------------------------------------------------------------------
   <Button href="/tonight">Book tonight</Button>
   <Button variant="light" href={whatsappHref()} external>WhatsApp us</Button>
   <Button type="submit" variant="sage">Send</Button>

   Props: href (makes it a link), external (new tab), variant
   ("solid" | "sage" | "light" | "ghost"), size ("md" | "lg"),
   onClick, type, className, arrow, children.

   Rollover (from kopp's "11 buttons", Virugroup): a hard-edged block
   in bold capitals. On hover the words roll up and a fresh copy rolls
   in from below while the block turns from sunset orange to Reitz
   green: the evening shift taking over.
   ================================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  external?: boolean;
  variant?: "solid" | "sage" | "light" | "ghost";
  size?: "md" | "lg";
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  arrow?: boolean;
};

const V = {
  solid: "bg-accent text-foreground hover:bg-brand hover:text-white",
  sage: "bg-brand text-white hover:bg-accent hover:text-foreground",
  light: "bg-[#fbf7f0] text-foreground hover:bg-accent",
  ghost: "bg-transparent text-current ring-[3px] ring-inset ring-current hover:bg-accent hover:text-foreground hover:ring-accent",
};

export function buttonClasses(variant: Props["variant"] = "solid", size: Props["size"] = "md") {
  return `group inline-flex items-center gap-4 f-head font-extrabold uppercase tracking-[-0.005em] transition-colors duration-500 ease-site ${size === "lg" ? "min-h-16 px-8 text-[18px]" : "min-h-12 px-5 text-[15px]"} ${V[variant]}`;
}

function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="relative block h-[1.2em] overflow-hidden leading-[1.2em]">
      <span className="block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">{children}</span>
      <span aria-hidden="true" className="absolute inset-x-0 top-full block transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:-translate-y-full">
        {children}
      </span>
    </span>
  );
}

export default function Button({ children, href, external, variant = "solid", size = "md", type = "button", onClick, className = "", arrow = true }: Props) {
  const inner = (
    <>
      <Roll>{children}</Roll>
      {arrow && (
        <span aria-hidden="true" className="[transition-delay:60ms]">
          <Roll>&rarr;</Roll>
        </span>
      )}
    </>
  );
  const cls = `${buttonClasses(variant, size)} ${className}`;
  if (href) {
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}
