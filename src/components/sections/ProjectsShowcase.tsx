"use client";

import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { projects, type Project } from "@/data/projects";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Laptop, Phone } from "@/components/ui/DeviceMockup";
import { StatusPill } from "@/components/ui/StatusPill";
import { ProjectDesktopScreen, ProjectMobileScreen } from "@/components/projects/ProjectScreens";

const EASE = [0.16, 1, 0.3, 1] as const;

function paletteVars(project: Project, theme: "dark" | "light") {
  const p = project.palette;
  return {
    "--project-bg": theme === "light" ? p.bg.light : p.bg.dark,
    "--project-accent": p.accent,
    "--project-on-accent": p.onAccent,
    "--project-glow": p.glow,
    "--project-accent-text": theme === "light" ? p.accentTextLight : p.accent,
  };
}

/** Where the two notifications float, and how strongly they follow the pointer */
const NOTE_SPOTS = [
  { className: "left-[-6%] top-[20%]", depth: 26 },
  { className: "right-[-3%] top-[-7%]", depth: -20 },
];

/**
 * Colour swap slider. Each project has its own colour world: on slide change a GSAP
 * tween moves the section's CSS variables to the next palette, and a giant gradient
 * word sits behind the mockups. Works with touchpad swipes, touch and mouse drags,
 * the arrows, the progress dashes and the keyboard.
 */
export function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" ? "light" : "dark";
  const project = projects[index];

  // Pointer parallax for the floating notes
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  /** Move by one slide (delta 1 or -1), wrapping around at both ends. */
  const goBy = useCallback((delta: number) => {
    setDirection(delta > 0 ? 1 : -1);
    setIndex((i) => (i + delta + projects.length) % projects.length);
  }, []);

  /** Jump to a slide (progress dashes). */
  const goTo = useCallback(
    (n: number) => {
      if (n === index) return;
      setDirection(n > index ? 1 : -1);
      setIndex(n);
    },
    [index],
  );

  // Tween the colour world
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const vars = paletteVars(project, theme);
    if (reduced) gsap.set(el, vars);
    else gsap.to(el, { ...vars, duration: 0.9, ease: "power2.inOut", overwrite: true });
  }, [project, theme, reduced]);

  // Arrow keys work whenever the slider is on screen, no need to click into it first
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let inView = false;
    const io = new IntersectionObserver(([entry]) => (inView = entry.isIntersecting), {
      threshold: 0.4,
    });
    io.observe(el);
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (!inView || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest("input, textarea, select, [contenteditable='true'], [role='dialog']")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        goBy(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goBy(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [goBy]);

  // Two finger swipe on a touchpad (and horizontal mouse wheels).
  // One gesture moves exactly one slide: after a slide changes, input is ignored
  // until the swipe, including its momentum, has come to rest.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let acc = 0;
    let locked = false;
    let quiet: ReturnType<typeof setTimeout> | undefined;

    const onWheel = (e: WheelEvent) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!horizontal) return; // vertical scrolling passes through untouched
      e.preventDefault(); // stops the browser's swipe to go back gesture

      clearTimeout(quiet);
      quiet = setTimeout(() => {
        locked = false;
        acc = 0;
      }, 180);

      if (locked) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 40) {
        goBy(acc > 0 ? 1 : -1);
        locked = true;
        acc = 0;
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      clearTimeout(quiet);
      el.removeEventListener("wheel", onWheel);
    };
  }, [goBy]);

  // Drag or swipe with a finger, pen or mouse
  const drag = useRef<{ x: number; y: number; id: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId, moved: false };
  }
  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (d && d.id === e.pointerId && !d.moved && Math.abs(e.clientX - d.x) > 8) {
      d.moved = true;
      // Keep receiving events even if the pointer leaves the slide while dragging
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (reduced || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }
  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      goBy(dx < 0 ? 1 : -1);
      suppressClick.current = true; // a drag that ends on a link must not open it
    }
  }
  function onClickCapture(e: MouseEvent<HTMLDivElement>) {
    if (suppressClick.current) {
      e.preventDefault();
      e.stopPropagation();
      suppressClick.current = false;
    }
  }

  const blur = reduced ? "blur(0px)" : "blur(10px)";

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      aria-roledescription="carousel"
      className="bg-project-bg relative flex min-h-[100svh] flex-col justify-center overflow-hidden overscroll-x-none py-24 md:py-28"
      style={paletteVars(projects[0], "dark") as CSSProperties}
    >
      {/* Soft light in the project's colour */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[760px] w-[760px] -translate-y-1/2 rounded-full opacity-30 blur-[100px]"
        style={{ background: "radial-gradient(closest-side, var(--project-glow), transparent)" }}
      />
      <div className="from-bg/40 pointer-events-none absolute inset-0 bg-gradient-to-b to-transparent" />

      <div className="container-site relative">
        {/* Header: title, counter and arrows */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-project-text">Selected work</p>
            <h2 id="work-title" className="display text-fg mt-3 text-[38px] md:text-[48px]">
              Projects we have built
            </h2>
          </div>
          <div className="flex items-center gap-5">
            <p className="text-muted flex items-baseline gap-2 text-sm" aria-live="polite">
              <span className="display text-fg text-2xl">0{index + 1}</span>/ 0{projects.length}
            </p>
            <div className="flex gap-2">
              <ArrowButton label="Previous project" onClick={() => goBy(-1)}>
                <ChevronLeft className="h-4 w-4" />
              </ArrowButton>
              <ArrowButton label="Next project" onClick={() => goBy(1)}>
                <ChevronRight className="h-4 w-4" />
              </ArrowButton>
            </div>
          </div>
        </div>

        <div
          className="relative mt-8 cursor-grab touch-pan-y select-none active:cursor-grabbing md:mt-10"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (drag.current = null)}
          onClickCapture={onClickCapture}
          onDragStart={(e) => e.preventDefault()}
          onPointerMove={onPointerMove}
          onPointerLeave={() => {
            mx.set(0);
            my.set(0);
          }}
        >
          {/* Giant gradient word behind the mockups */}
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.p
              key={project.slug + "-word"}
              aria-hidden="true"
              className="pointer-events-none absolute top-0 right-0 left-0 overflow-hidden text-center font-sans text-[19vw] leading-[0.9] font-extrabold tracking-[-0.03em] whitespace-nowrap select-none md:text-[14vw] lg:left-[12%] lg:text-left lg:text-[12.5vw] xl:text-[164px]"
              style={{
                backgroundImage: `linear-gradient(180deg, ${project.wordGradient[0]} 10%, ${project.wordGradient[1]} 90%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
              initial={{ opacity: 0, x: reduced ? 0 : 140 * direction, filter: blur }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: reduced ? 0 : -140 * direction, filter: blur }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {project.word}
            </motion.p>
          </AnimatePresence>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
              className="relative grid gap-10 pt-[11vw] md:pt-[8vw] lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-6 lg:pt-0"
              initial={{ opacity: 0, filter: blur }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: blur }}
              transition={{ duration: reduced ? 0.25 : 0.45, ease: EASE }}
            >
              <div className="order-2 pb-2 lg:order-1 lg:pb-6">
                <StatusPill status={project.status} />
                <h3 className="display text-fg mt-4 max-w-sm text-[32px] leading-[1.05] md:text-[40px]">
                  {project.name}
                </h3>
                <p className="text-muted mt-3 max-w-sm text-[15px]">{project.summary}</p>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-project-text group mt-6 inline-flex items-center gap-2 border-b border-current pb-1 text-sm font-semibold"
                >
                  View project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>

              <motion.div
                className="relative order-1 mx-auto w-[92%] max-w-[600px] lg:order-2 lg:mt-[90px] lg:mr-[4%] lg:w-full"
                initial={{ y: reduced ? 0 : 40 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
              >
                <Laptop
                  priority={index === 0}
                  src={project.screenshots.desktop[0]}
                  screen={<ProjectDesktopScreen slug={project.slug} />}
                  alt={`${project.name} on a laptop`}
                />
                <Phone
                  src={project.screenshots.mobile}
                  screen={<ProjectMobileScreen slug={project.slug} />}
                  alt={`${project.name} on a phone`}
                  className="absolute right-[-4%] -bottom-[6%] w-[21%]"
                />
                {project.notes.map((n, i) => (
                  <Note
                    key={n.text}
                    text={n.text}
                    color={n.color}
                    spot={NOTE_SPOTS[i % NOTE_SPOTS.length]}
                    sx={sx}
                    sy={sy}
                    delay={0.3 + i * 0.12}
                    reduced={reduced}
                  />
                ))}
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Progress dashes */}
        <div
          className="mt-10 flex justify-end gap-2 md:mt-6"
          role="tablist"
          aria-label="Choose a project"
        >
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Show project ${i + 1}: ${p.name}`}
              onClick={() => goTo(i)}
              className="group grid h-6 place-items-center"
            >
              <span
                className={`block h-[3px] rounded-full transition-all duration-500 ${
                  i === index ? "bg-gold w-9" : "bg-fg/20 group-hover:bg-fg/45 w-6"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArrowButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="border-fg/15 text-fg hover:border-gold hover:bg-gold hover:text-on-gold grid h-10 w-10 place-items-center rounded-full border transition-colors"
    >
      {children}
    </button>
  );
}

function Note({
  text,
  color,
  spot,
  sx,
  sy,
  delay,
  reduced,
}: {
  text: string;
  color: string;
  spot: { className: string; depth: number };
  sx: MotionValue<number>;
  sy: MotionValue<number>;
  delay: number;
  reduced: boolean;
}) {
  const x = useTransform(sx, (v) => v * spot.depth * 2);
  const y = useTransform(sy, (v) => v * spot.depth * 2);
  return (
    <motion.div className={`absolute z-10 ${spot.className}`} style={{ x, y }}>
      <motion.div
        initial={{ opacity: 0, y: reduced ? 0 : 16, scale: reduced ? 1 : 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay, duration: 0.6, ease: EASE }}
        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#121a33]/90 py-2 pr-4 pl-2 text-[11px] font-medium whitespace-nowrap text-white shadow-[0_20px_40px_-18px_rgba(0,0,0,0.7)] backdrop-blur-md md:text-xs"
      >
        <span className="h-5 w-5 rounded-md" style={{ background: color }} />
        {text}
      </motion.div>
    </motion.div>
  );
}
