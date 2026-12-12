import type { ProjectStatus } from "@/data/projects";

/** Green "Live" or gold "In development" pill. */
export function StatusPill({ status, className }: { status: ProjectStatus; className?: string }) {
  const live = status === "live";
  return (
    <span
      className={`eyebrow inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] ${
        live ? "border-live/40 bg-live/10 text-live" : "border-gold/40 bg-gold/10 text-gold"
      } ${className ?? ""}`}
    >
      <span className="relative flex h-2 w-2">
        {live && (
          <span className="bg-live absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none" />
        )}
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${live ? "bg-live" : "bg-gold"}`}
        />
      </span>
      {live ? "Live" : "In development"}
    </span>
  );
}
