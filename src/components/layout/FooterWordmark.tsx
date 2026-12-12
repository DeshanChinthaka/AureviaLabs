"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

/**
 * Giant, widely spaced wordmark. A blue, cream, gold and ember gradient slowly
 * flows through the letters, and they rise into place when scrolled into view.
 */
export function FooterWordmark({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return (
    <div className="container-site relative mt-6 select-none" aria-hidden="true">
      <motion.p
        className="wordmark-flow flex justify-between overflow-hidden font-sans text-[17vw] leading-[1] font-extrabold xl:text-[200px]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "0px 0px -5% 0px" }}
        transition={{ staggerChildren: reduced ? 0 : 0.06 }}
      >
        {text.split("").map((ch, i) => (
          <motion.span
            key={i}
            className="inline-block"
            style={{ "--i": i } as CSSProperties}
            variants={{
              hidden: { y: reduced ? 0 : "100%", opacity: reduced ? 0 : 1 },
              show: {
                y: "0%",
                opacity: 1,
                transition: { duration: reduced ? 0.3 : 1, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {ch}
          </motion.span>
        ))}
      </motion.p>
    </div>
  );
}
