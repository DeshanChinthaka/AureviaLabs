"use client";

import { useRef, useState } from "react";
import { site } from "@/data/site";
import { gsap, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Reveal } from "@/components/motion/Reveal";

/** Five numbered steps on a line that fills with gold as the visitor scrolls. */
export function Process() {
  const ref = useRef<HTMLElement>(null);
  const steps = site.process;
  const reduced = useReducedMotion();
  const [reached, setReached] = useState(-1);
  const shownReached = reduced ? steps.length - 1 : reached;

  useGSAP(
    () => {
      if (reduced) return;
      gsap.fromTo(
        "[data-process-fill]",
        { "--fill": 0 },
        {
          "--fill": 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-process-track]",
            start: "top 80%",
            end: "top 30%",
            scrub: 0.4,
            onUpdate: (self) => {
              // A step lights up as the line reaches its circle
              const i = Math.min(
                steps.length - 1,
                Math.floor(self.progress * (steps.length - 1) + 0.05),
              );
              setReached((prev) => (prev === i ? prev : i));
            },
            onLeaveBack: () => setReached(-1),
          },
        },
      );
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <section
      ref={ref}
      id="process"
      aria-labelledby="process-title"
      className="section-pad relative"
    >
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-gold">How we work</p>
            <SplitTextReveal
              id="process-title"
              className="display text-fg mt-4 text-[44px] leading-[1.02] md:text-[60px]"
            >
              Five steps. Testing is never the last thought.
            </SplitTextReveal>
          </div>
          <Reveal>
            <p className="text-muted max-w-sm text-base md:justify-self-end md:text-[17px]">
              A QA engineer is part of the team from day one, so problems are caught while they are
              still cheap to fix.
            </p>
          </Reveal>
        </div>

        <div data-process-track className="relative mt-16 md:mt-20">
          {/* Line from the first circle to the last: vertical on phones, horizontal on desktop */}
          <div
            data-process-fill
            className="pointer-events-none absolute top-[22px] bottom-[22px] left-[21px] w-px md:top-[21px] md:right-[10%] md:bottom-auto md:left-[10%] md:h-px md:w-auto"
            style={{ ["--fill" as string]: reduced ? 1 : 0 }}
            aria-hidden="true"
          >
            <span className="bg-line absolute inset-0" />
            <span className="bg-gold absolute inset-0 origin-top scale-y-[var(--fill)] shadow-[0_0_10px_var(--gold)] md:origin-left md:scale-x-[var(--fill)] md:scale-y-100" />
          </div>

          <ol className="relative grid gap-10 md:grid-cols-5 md:gap-4">
            {steps.map((step, i) => {
              const on = i <= shownReached;
              const highlight = "highlight" in step && step.highlight;
              return (
                <li
                  key={step.title}
                  className="relative flex gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  <span
                    className={`display relative grid h-11 w-11 shrink-0 place-items-center rounded-full border text-lg transition-all duration-500 ${
                      on
                        ? "border-gold bg-surface-2 text-fg shadow-[0_0_24px_-4px_var(--gold)]"
                        : "border-line bg-bg text-muted"
                    }`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="md:mt-5">
                    <h3
                      className={`text-[17px] font-semibold transition-colors duration-500 ${
                        on ? "text-fg" : "text-fg/70"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="text-muted mt-2 max-w-[220px] text-sm md:mx-auto">{step.line}</p>
                    {highlight && (
                      <span className="eyebrow bg-gold text-on-gold mt-4 inline-block rounded-full px-3 py-1 text-[10px]">
                        Built in QA
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
