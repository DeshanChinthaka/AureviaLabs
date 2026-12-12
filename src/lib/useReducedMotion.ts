"use client";

import { useMediaQuery } from "./useMediaQuery";

/**
 * True when the visitor has asked their device to reduce motion.
 * Scroll scrubs, slider tweens and smooth scrolling are skipped when it is on.
 */
export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
