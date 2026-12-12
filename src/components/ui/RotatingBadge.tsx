import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/site";

/** Circular "DESIGNED · BUILT · TESTED ·" text rotating slowly around a gold arrow button. */
export function RotatingBadge({
  href = "#work",
  className,
}: {
  href?: string;
  className?: string;
}) {
  const text = site.hero.badge.repeat(2);
  return (
    <a
      href={href}
      aria-label="Scroll to our work"
      className={`group grid h-32 w-32 place-items-center md:h-36 md:w-36 ${className ?? ""}`}
    >
      <svg
        viewBox="0 0 200 200"
        className="spin-slow text-fg absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[15px] font-semibold tracking-[0.18em]">
          <textPath href="#badge-circle" textLength="488" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="bg-gold text-on-gold grid h-14 w-14 place-items-center rounded-full transition-transform duration-500 group-hover:scale-110 md:h-16 md:w-16">
        <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
      </span>
    </a>
  );
}
