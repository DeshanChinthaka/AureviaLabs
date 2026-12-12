"use client";

import { useEffect, useRef, useState } from "react";
import { LOADED_EVENT } from "@/lib/events";
import { getLenis } from "@/lib/lenis";

const SEEN_KEY = "aurevia-intro-seen";
const MIN_TIME = 2400; // ms the counter takes to reach 100
const MAX_TIME = 4500; // never wait longer than this for fonts and images

type Dot = {
  t: number; // position along the helix, 0 at the top and 1 at the bottom
  kind: 0 | 1 | 2; // strand A, strand B or a rung between them
  u: number; // position along a rung
  jx: number;
  jy: number;
  size: number;
  phase: number;
  vx: number; // burst velocity once loading is done
  vy: number;
};

/**
 * Inline script for <head>: skips the loader on repeat visits in the same tab
 * session and for people who prefer reduced motion, before anything paints.
 */
export const loaderBootScript = `(function(){try{var d=document.documentElement;var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||sessionStorage.getItem('${SEEN_KEY}')){d.classList.add('intro-seen');d.dataset.loaded='true';}else{d.classList.add('intro-running');}}catch(e){document.documentElement.dataset.loaded='true';}})();`;

function finish() {
  const html = document.documentElement;
  html.dataset.loaded = "true";
  html.classList.remove("intro-running");
  window.dispatchEvent(new Event(LOADED_EVENT));
}

/**
 * First visit intro: a gold particle helix turns while a counter climbs to 100%,
 * then the particles burst into a cloud and the page fades in behind it.
 */
export function Loader() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [state, setState] = useState<"running" | "leaving" | "gone">("running");

  useEffect(() => {
    const html = document.documentElement;
    // Repeat visit or reduced motion: CSS already hides the loader
    if (html.classList.contains("intro-seen")) {
      if (html.dataset.loaded !== "true") finish();
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) {
      html.classList.add("intro-seen");
      finish();
      return;
    }

    if (!window.location.hash) window.scrollTo(0, 0);
    getLenis()?.stop();

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = w < 768 ? 650 : 1100;
    const dots: Dot[] = Array.from({ length: count }, (_, i) => {
      const kind = (i % 5 === 4 ? 2 : i % 2) as 0 | 1 | 2;
      const a = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 1.6;
      return {
        t: kind === 2 ? Math.round(Math.random() * 22) / 22 : Math.random(),
        kind,
        u: Math.random(),
        jx: (Math.random() - 0.5) * 7,
        jy: (Math.random() - 0.5) * 7,
        size: 0.6 + Math.random() * 1.3,
        phase: Math.random() * Math.PI * 2,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
      };
    });

    // Real readiness: fonts plus the window load event, whichever is later
    let ready = false;
    const loaded = new Promise<void>((res) =>
      document.readyState === "complete"
        ? res()
        : window.addEventListener("load", () => res(), { once: true }),
    );
    Promise.all([document.fonts?.ready ?? Promise.resolve(), loaded]).then(() => (ready = true));

    const light = html.classList.contains("light");
    const front = light ? "11,22,49" : "244,226,170";
    const back = light ? "166,124,31" : "212,175,55";

    const start = performance.now();
    let burstAt = 0;
    let raf = 0;
    let shown = 0;

    const frame = (now: number) => {
      const elapsed = now - start;
      // The counter eases towards 100 over MIN_TIME, but holds at 94 until the page is ready
      const target = Math.min(1, elapsed / MIN_TIME);
      let pct = 1 - Math.pow(1 - target, 2.2);
      if (!ready && elapsed < MAX_TIME) pct = Math.min(pct, 0.94);
      shown += (pct - shown) * 0.12;
      if (pct >= 1 && shown > 0.995) shown = 1;
      const value = Math.round(shown * 100);
      if (percentRef.current) percentRef.current.textContent = `${value}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${shown})`;

      if (shown === 1 && !burstAt) {
        burstAt = now;
        setState("leaving");
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
        getLenis()?.start();
        finish();
      }

      // Draw the helix
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2;
      const helixH = Math.min(h * 0.5, 460);
      const top = h * 0.42 - helixH / 2;
      const radius = Math.min(w * 0.11, 78);
      const spin = now * 0.0011;
      const burst = burstAt ? Math.min(1, (now - burstAt) / 900) : 0;
      const be = 1 - Math.pow(1 - burst, 3);

      for (const d of dots) {
        const angle = d.t * Math.PI * 4.2 + spin;
        const ax = Math.cos(angle) * radius;
        const az = Math.sin(angle);
        const bx = Math.cos(angle + Math.PI) * radius;
        const bz = Math.sin(angle + Math.PI);
        let x: number;
        let z: number;
        if (d.kind === 0) {
          x = ax;
          z = az;
        } else if (d.kind === 1) {
          x = bx;
          z = bz;
        } else {
          x = ax + (bx - ax) * d.u;
          z = az + (bz - az) * d.u;
        }
        let px = cx + x + d.jx * (d.kind === 2 ? 0.35 : 1);
        let py = top + d.t * helixH + d.jy * 0.5;

        // Burst: every dot flies outwards into a soft cloud
        if (be > 0) {
          const spread = 260 * be;
          px += d.vx * spread + (cx - px) * be * 0.35;
          py += d.vy * spread * 0.8 + (h * 0.45 - py) * be * 0.35;
        }

        const depth = (z + 1) / 2; // 0 back, 1 front
        const twinkle = 0.75 + 0.25 * Math.sin(now * 0.004 + d.phase);
        const alpha = (0.25 + depth * 0.75) * twinkle * (d.kind === 2 ? 0.55 : 1) * (1 - be * 0.85);
        ctx.fillStyle = `rgba(${depth > 0.6 ? front : back},${alpha})`;
        const s = d.size * (0.7 + depth * 0.6);
        ctx.fillRect(px, py, s, s);
      }

      if (burst < 1) raf = requestAnimationFrame(frame);
      else setState("gone");
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  if (state === "gone") return null;

  return (
    <div
      aria-hidden="true"
      className={`loader bg-bg fixed inset-0 z-[90] transition-opacity duration-700 ${
        state === "leaving" ? "pointer-events-none opacity-0 delay-300" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 top-[calc(42%+min(25vh,230px)+16px)] flex flex-col items-center">
        <p className="eyebrow text-gold text-[10px] tracking-[0.35em]">Aurevia Labs</p>
        <p className="display text-fg mt-3 text-5xl tabular-nums md:text-6xl">
          <span ref={percentRef}>0%</span>
        </p>
        <span className="bg-line relative mt-3 block h-px w-32 overflow-hidden">
          <span
            ref={barRef}
            className="bg-gold absolute inset-0 origin-left"
            style={{ transform: "scaleX(0)" }}
          />
        </span>
        <p className="eyebrow text-muted mt-3 text-[9px] tracking-[0.3em]">
          Loading the experience
        </p>
      </div>
    </div>
  );
}
