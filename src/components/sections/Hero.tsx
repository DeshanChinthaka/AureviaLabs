"use client";

import { motion } from "motion/react";
import { useRef, useState } from "react";
import { site } from "@/data/site";
import { gsap, useGSAP, type ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useSiteLoaded } from "@/lib/useSiteLoaded";
import { ParticleScene, type ParticleSceneHandle } from "@/components/motion/ParticleScene";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { RotatingBadge } from "@/components/ui/RotatingBadge";

const EASE = [0.16, 1, 0.3, 1] as const;
const LINES: { text: string; accent?: boolean }[] = [
  { text: "We build software" },
  { text: "that works the" },
  { text: "first time.", accent: true },
];

/**
 * Pinned scroll scene. While the hero is pinned, scrolling reshapes the
 * particles from a sphere (Design) to a laptop (Build) to a shield (Test).
 * The stage tabs fill up and the line under the headline follows along.
 */
export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<ParticleSceneHandle>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const reduced = useReducedMotion();
  const loaded = useSiteLoaded();
  const isPhone = useMediaQuery("(max-width: 767px)");
  const [stage, setStage] = useState(0);
  const { hero } = site;
  const intro = loaded || reduced;

  useGSAP(
    () => {
      if (reduced) return;
      const fills = gsap.utils.toArray<HTMLElement>("[data-stage-fill]");
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: isPhone ? "+=170%" : "+=240%",
          scrub: true,
          pin: true,
          fastScrollEnd: true,
          onUpdate: (self) => {
            sceneRef.current?.setProgress(self.progress);
            const s = Math.min(2, Math.floor(self.progress * 3.2));
            setStage((prev) => (prev === s ? prev : s));
          },
        },
      });
      triggerRef.current = tl.scrollTrigger ?? null;
      fills.forEach((el, i) => {
        tl.fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: 1 }, i);
      });
      // The copy drifts up and fades as the scene dissolves at the very end
      tl.to("[data-hero-copy]", { y: -40, autoAlpha: 0.15, duration: 0.5 }, 2.7);
    },
    { dependencies: [reduced, isPhone], scope: sectionRef, revertOnUpdate: true },
  );

  /** Clicking a stage tab scrolls to that part of the pinned scene. */
  function jumpTo(i: number) {
    const st = triggerRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (i / 3.2 + 0.08);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  }

  const shownStage = reduced ? 2 : stage;

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Giant outlined wordmark, barely there */}
      <p
        aria-hidden="true"
        className="outline-text display pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[26vw] leading-none whitespace-nowrap select-none"
      >
        {site.wordmark}
      </p>

      <div className="container-site relative z-10 grid w-full items-center gap-2 pt-28 pb-10 md:pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-0 lg:pt-24">
        <div data-hero-copy className="relative z-10">
          <motion.p
            className="eyebrow text-gold"
            initial={{ opacity: 0, y: 12 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.05 }}
          >
            {hero.eyebrow}
          </motion.p>

          <h1
            id="hero-title"
            className="display text-fg mt-5 text-[46px] leading-[1.04] sm:text-[60px] lg:text-[62px] xl:text-[74px]"
          >
            {LINES.map((line, i) => (
              <span key={line.text} className="split-line-mask block overflow-hidden">
                <motion.span
                  className={`block ${line.accent ? "text-gold italic" : ""}`}
                  initial={reduced ? false : { y: "110%" }}
                  animate={intro ? { y: "0%" } : undefined}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.12 + i * 0.09 }}
                >
                  {line.text}
                </motion.span>
                {/* Keeps the words apart for screen readers and copy and paste */}
                {i < LINES.length - 1 && " "}
              </span>
            ))}
          </h1>

          {/* The line under the headline changes with each stage */}
          <motion.div
            className="mt-6 grid max-w-md"
            initial={{ opacity: 0 }}
            animate={intro ? { opacity: 1 } : undefined}
            transition={{ duration: 0.8, delay: 0.5 }}
            aria-live="polite"
          >
            {hero.stages.map((s, i) => (
              <p
                key={s.label}
                className={`text-muted col-start-1 row-start-1 text-base transition-all duration-500 md:text-[17px] ${
                  i === shownStage
                    ? "translate-y-0 opacity-100"
                    : "pointer-events-none translate-y-2 opacity-0"
                }`}
                aria-hidden={i !== shownStage}
              >
                {s.line}
              </p>
            ))}
          </motion.div>

          {/* Stage tabs */}
          <motion.div
            className="mt-6 grid max-w-[400px] grid-cols-3 gap-4"
            initial={{ opacity: 0, y: 12 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {hero.stages.map((s, i) => (
              <button
                key={s.label}
                type="button"
                onClick={() => jumpTo(i)}
                className="group text-left"
                aria-label={`Go to stage ${i + 1}: ${s.label}`}
              >
                <span
                  className={`eyebrow block text-[11px] transition-colors ${
                    i <= shownStage ? "text-fg" : "text-muted group-hover:text-fg"
                  }`}
                >
                  0{i + 1} {s.label}
                </span>
                <span className="bg-line relative mt-2.5 block h-[2px] overflow-hidden rounded-full">
                  <span
                    data-stage-fill
                    className="bg-gold absolute inset-0 origin-left"
                    style={{ transform: `scaleX(${reduced ? 1 : 0})` }}
                  />
                </span>
              </button>
            ))}
          </motion.div>

          <motion.div
            className="mt-9 flex flex-wrap gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={intro ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.7 }}
          >
            <Magnetic>
              <Button href="/#work">See our work</Button>
            </Magnetic>
            <Magnetic>
              <Button href="/#contact" variant="outline">
                Start a project
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="relative -mx-5 h-[42svh] min-h-[280px] md:mx-0 lg:h-[78svh] lg:max-h-[720px]"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={intro ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 1.6, ease: EASE, delay: 0.2 }}
        >
          <ParticleScene
            ref={sceneRef}
            still={reduced ? 0.78 : undefined}
            className="h-full w-full"
          />
        </motion.div>
      </div>

      <RotatingBadge className="absolute right-6 bottom-8 z-10 hidden lg:grid xl:right-10" />
    </section>
  );
}
