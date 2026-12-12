import Link from "next/link";
import { site } from "@/data/site";

/** Gold monogram "A": two strokes and a horizontal path line inside a thin rounded square. */
export function LogoMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="3" y="3" width="58" height="58" rx="13" stroke="currentColor" strokeWidth="2" />
      <path
        d="M19.5 49 L32 14.5 L44.5 49"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 36.5 H47" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="49.5" cy="36.5" r="2" fill="currentColor" />
    </svg>
  );
}

/** Full logo: monogram plus the AUREVIA LABS wordmark. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${site.name}, home`}
      className={`group inline-flex items-center gap-3 ${className ?? ""}`}
    >
      <LogoMark className="text-gold h-9 w-9 transition-transform duration-500 group-hover:rotate-[8deg]" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-fg text-[22px] font-semibold tracking-[0.14em]">
          {site.wordmark}
        </span>
        <span className="text-gold mt-1 flex items-center gap-1.5">
          <span className="h-px flex-1 bg-current opacity-70" />
          <span className="text-[8px] font-semibold tracking-[0.42em]">LABS</span>
          <span className="h-px flex-1 bg-current opacity-70" />
        </span>
      </span>
    </Link>
  );
}
