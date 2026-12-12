"use client";

import { useRef, type ElementType } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Props = {
  children: string;
  as?: ElementType;
  className?: string;
  id?: string;
  /** "view" reveals when scrolled into view, "load" plays straight away */
  trigger?: "view" | "load";
  delay?: number;
};

/**
 * Heading split into lines that slide up from behind a mask as they enter the screen.
 */
export function SplitTextReveal({
  children,
  as: Tag = "h2",
  className,
  id,
  trigger = "view",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (reduced) {
        el.setAttribute("data-split-ready", "");
        return;
      }

      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit(self) {
          el.setAttribute("data-split-ready", "");
          self.masks?.forEach((m) => m.classList.add("split-line-mask"));
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.09,
            delay,
            scrollTrigger:
              trigger === "view" ? { trigger: el, start: "top 88%", once: true } : undefined,
          });
        },
      });

      return () => split.revert();
    },
    { dependencies: [reduced], scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={className} data-split="">
      {children}
    </Tag>
  );
}
