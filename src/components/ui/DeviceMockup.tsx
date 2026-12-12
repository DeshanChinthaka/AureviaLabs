import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Laptop and phone frames drawn in code. Pass a screenshot `src`, a `screen`
 * (any React content, sized in cqw), or neither for a styled placeholder.
 */

const accent = "var(--project-accent, var(--gold))";

/** Fake interface used until real screenshots are added. */
export function ScreenPlaceholder({
  variant = "desktop",
  label,
  seed = 0,
}: {
  variant?: "desktop" | "mobile";
  label?: string;
  seed?: number;
}) {
  const bars = [0.42, 0.7, 0.55, 0.9, 0.62, 0.78, 0.5].map(
    (v, i) => ((v + seed * 0.17 * (i % 3)) % 1) * 0.7 + 0.3,
  );

  if (variant === "mobile") {
    return (
      <div className="flex h-full w-full flex-col gap-2 bg-[#0b1020] p-3 pt-7 text-[7px] text-white/70">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-white">{label ?? "Dashboard"}</span>
          <span className="h-4 w-4 rounded-full" style={{ background: accent }} />
        </div>
        <div
          className="rounded-lg p-2"
          style={{ background: `color-mix(in srgb, ${accent} 22%, transparent)` }}
        >
          <div className="h-1.5 w-1/2 rounded bg-white/50" />
          <div className="mt-1.5 h-3 w-2/3 rounded" style={{ background: accent }} />
        </div>
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-white/5 p-2">
            <span className="h-5 w-5 shrink-0 rounded-md bg-white/10" />
            <span className="flex-1 space-y-1">
              <span className="block h-1.5 w-3/4 rounded bg-white/30" />
              <span className="block h-1.5 w-1/2 rounded bg-white/15" />
            </span>
          </div>
        ))}
        <div className="mt-auto h-7 rounded-full" style={{ background: accent }} />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full bg-[#0b1020] text-white/70">
      <div className="hidden w-[18%] flex-col gap-2 border-r border-white/5 p-[3%] sm:flex">
        <span className="mb-2 h-3 w-3 rounded" style={{ background: accent }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            className={`h-1.5 rounded ${i === 1 ? "w-4/5" : "w-3/5"} ${i === 1 ? "" : "bg-white/15"}`}
            style={i === 1 ? { background: accent } : undefined}
          />
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[4%] p-[3%]">
        <div className="flex items-center justify-between">
          <span className="truncate text-[clamp(6px,1.1vw,11px)] font-semibold text-white/90">
            {label ?? "Overview"}
          </span>
          <span className="flex gap-1">
            <span className="h-2 w-6 rounded-full bg-white/10" />
            <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
          </span>
        </div>
        <div className="grid grid-cols-3 gap-[3%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md bg-white/5 p-[8%]">
              <div className="h-1 w-1/2 rounded bg-white/25" />
              <div
                className="mt-1.5 h-2 w-3/4 rounded"
                style={i === 0 ? { background: accent } : { background: "rgba(255,255,255,.4)" }}
              />
            </div>
          ))}
        </div>
        <div className="flex flex-1 gap-[3%]">
          <div className="flex flex-[2] items-end gap-[4%] rounded-md bg-white/5 p-[4%]">
            {bars.map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${h * 100}%`,
                  background: i === 3 ? accent : "rgba(255,255,255,.18)",
                }}
              />
            ))}
          </div>
          <div className="flex flex-1 flex-col gap-1.5 rounded-md bg-white/5 p-[4%]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex items-center gap-1">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: i === 0 ? accent : "rgba(255,255,255,.25)" }}
                />
                <span className="h-1 flex-1 rounded bg-white/15" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Laptop({
  src,
  screen,
  alt = "",
  label,
  seed,
  className,
  priority,
  sizes = "(min-width: 1024px) 640px, 90vw",
}: {
  src?: string;
  screen?: ReactNode;
  alt?: string;
  label?: string;
  seed?: number;
  className?: string;
  priority?: boolean;
  /** How wide the laptop is shown, so the browser loads a sharp enough image */
  sizes?: string;
}) {
  return (
    <div className={`relative w-full ${className ?? ""}`}>
      <div className="rounded-t-[14px] border border-white/10 bg-[#05070d] p-[1.6%] pb-[2.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7)]">
        <div className="@container relative aspect-[16/9.1] w-full overflow-hidden rounded-[4px] bg-[#0b1020]">
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              sizes={sizes}
              className="object-cover object-top"
              priority={priority}
            />
          ) : screen ? (
            screen
          ) : (
            <ScreenPlaceholder label={label} seed={seed} />
          )}
        </div>
      </div>
      <div className="relative mx-[-6%] h-[10px] rounded-b-[14px] bg-gradient-to-b from-[#2a2f3d] to-[#11141c] md:h-[14px]">
        <span className="absolute top-0 left-1/2 h-[40%] w-[14%] -translate-x-1/2 rounded-b-md bg-[#0b0d13]" />
      </div>
    </div>
  );
}

export function Phone({
  src,
  screen,
  alt = "",
  label,
  className,
}: {
  src?: string;
  screen?: ReactNode;
  alt?: string;
  label?: string;
  className?: string;
}) {
  return (
    // The outer box takes the size and position. The frame sits inside it, so
    // its 5% bezel is measured from the phone's own width, wherever it is placed.
    <div className={className}>
      <div className="aspect-[9/19] rounded-[22%/10.5%] border border-white/10 bg-[#05070d] p-[5%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)]">
        <div className="@container relative h-full w-full overflow-hidden rounded-[18%/8.5%] bg-[#0b1020]">
          {src ? (
            <Image src={src} alt={alt} fill sizes="240px" className="object-cover object-top" />
          ) : screen ? (
            screen
          ) : (
            <ScreenPlaceholder variant="mobile" label={label} />
          )}
          <span className="absolute top-[1.8%] left-1/2 h-[3%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </div>
  );
}
