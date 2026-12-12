"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis, setLenis } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";

/** Soft, weighty scrolling with Lenis, driven by the GSAP ticker so ScrollTrigger stays in sync. */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 1,
      anchors: { offset: -72 },
      autoRaf: false,
    });
    setLenis(lenis);

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduced]);

  // Start each new page at the top, then let ScrollTrigger re-measure.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());

    // Links such as /#contact: the browser jumps to the anchor before the pinned
    // sections add their scroll space, which would leave the page too far down.
    // Jump again after each layout refresh in the first moments after loading.
    const target = decodeURIComponent(window.location.hash.slice(1));
    if (!target) return () => cancelAnimationFrame(id);
    const jump = () => {
      const el = document.getElementById(target);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 72;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
      else window.scrollTo(0, y);
    };
    ScrollTrigger.addEventListener("refresh", jump);
    const stop = setTimeout(() => ScrollTrigger.removeEventListener("refresh", jump), 1500);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(stop);
      ScrollTrigger.removeEventListener("refresh", jump);
    };
  }, [pathname]);

  return null;
}
