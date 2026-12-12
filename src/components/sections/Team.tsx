"use client";

import { Mail } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { team, type TeamMember } from "@/data/team";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Reveal } from "@/components/motion/Reveal";

export function Team() {
  return (
    <section id="team" aria-labelledby="team-title" className="section-pad relative">
      <div className="container-site relative">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-gold">The team</p>
            <SplitTextReveal
              id="team-title"
              className="display text-fg mt-4 text-[44px] leading-[1.02] md:text-[60px]"
            >
              Two founders, one standard.
            </SplitTextReveal>
          </div>
          <Reveal>
            <p className="text-muted max-w-sm text-base md:justify-self-end md:text-[17px]">
              A developer and a QA engineer, building together. Small enough to care, careful enough
              to trust.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {team.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.1}>
              <TeamCard member={m} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

/** Largest tilt in degrees when the pointer sits on a card's edge */
const MAX_TILT = 7;

/**
 * The card leans toward the mouse, a soft gold light follows the cursor and
 * the avatar drifts a little further than the card, for a sense of depth.
 * Only on devices with a real mouse, and never with reduced motion.
 */
function TeamCard({ member }: { member: TeamMember }) {
  const ref = useRef<HTMLElement>(null);
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const enabled = canHover && !reduced;

  // Target and current pointer position, both in 0..1 across the card
  const target = useRef({ x: 0.5, y: 0.5, on: 0 });
  const current = useRef({ x: 0.5, y: 0.5, on: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function tick() {
    const el = ref.current;
    if (!el) return;
    const t = target.current;
    const c = current.current;
    c.x += (t.x - c.x) * 0.14;
    c.y += (t.y - c.y) * 0.14;
    c.on += (t.on - c.on) * 0.12;
    el.style.setProperty("--mx", `${(c.x * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(c.y * 100).toFixed(2)}%`);
    el.style.setProperty("--rx", `${((0.5 - c.y) * 2 * MAX_TILT * c.on).toFixed(3)}deg`);
    el.style.setProperty("--ry", `${((c.x - 0.5) * 2 * MAX_TILT * c.on).toFixed(3)}deg`);
    el.style.setProperty("--px", `${((c.x - 0.5) * 14 * c.on).toFixed(2)}px`);
    el.style.setProperty("--py", `${((c.y - 0.5) * 14 * c.on).toFixed(2)}px`);
    el.style.setProperty("--glow", c.on.toFixed(3));
    const settled =
      Math.abs(t.x - c.x) < 0.001 && Math.abs(t.y - c.y) < 0.001 && Math.abs(t.on - c.on) < 0.001;
    frame.current = settled ? 0 : requestAnimationFrame(tick);
  }

  function start() {
    if (!frame.current) frame.current = requestAnimationFrame(tick);
  }

  function onMove(e: PointerEvent<HTMLElement>) {
    if (!enabled || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    target.current = {
      x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)),
      y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)),
      on: 1,
    };
    start();
  }

  function onLeave() {
    target.current = { x: 0.5, y: 0.5, on: 0 };
    start();
  }

  return (
    <div className="h-full [perspective:1100px]">
      <article
        ref={ref}
        data-team-card
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ transformStyle: "preserve-3d" }}
        className="group rounded-card border-line bg-surface hover:border-gold/60 relative flex h-full transform-[rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] items-start gap-5 overflow-hidden border p-6 transition-[border-color,box-shadow] duration-500 will-change-transform hover:shadow-[0_30px_60px_-34px_var(--gold)] md:gap-6 md:p-7"
      >
        {/* Gold light that follows the cursor */}
        <span
          className="pointer-events-none absolute inset-0 opacity-[var(--glow,0)]"
          style={{
            background:
              "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), color-mix(in srgb, var(--gold) 16%, transparent), transparent 60%)",
          }}
          aria-hidden="true"
        />
        {/* Thin gold edge that lights up nearest the cursor */}
        <span
          className="rounded-card pointer-events-none absolute inset-0 border border-transparent opacity-[var(--glow,0)]"
          style={{
            background:
              "radial-gradient(260px circle at var(--mx,50%) var(--my,50%), var(--gold), transparent 70%) border-box",
            mask: "linear-gradient(#000 0 0) padding-box exclude, linear-gradient(#000 0 0)",
          }}
          aria-hidden="true"
        />
        <div className="relative h-20 w-20 shrink-0 translate-x-[var(--px,0px)] translate-y-[var(--py,0px)] overflow-hidden rounded-full md:h-24 md:w-24">
          {member.photo ? (
            <Image
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <span
              className="display grid h-full w-full place-items-center text-3xl text-[#D4AF37] md:text-4xl"
              style={{ background: "radial-gradient(circle at 35% 30%, #2a3c86, #0b1631 75%)" }}
              aria-hidden="true"
            >
              {initials(member.name)}
            </span>
          )}
        </div>
        <div className="relative min-w-0">
          <h3 className="display text-fg text-[28px] leading-tight">{member.name}</h3>
          <p className="text-gold mt-1 text-xs font-semibold">{member.role}</p>
          <p className="text-muted mt-3 text-sm">{member.bio}</p>
          <a
            href={`mailto:${member.email}`}
            className="text-fg hover:text-gold mt-4 inline-flex items-center gap-2 text-xs transition-colors"
          >
            <Mail className="text-muted h-3.5 w-3.5" />
            {member.email}
          </a>
        </div>
      </article>
    </div>
  );
}
