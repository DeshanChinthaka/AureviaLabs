"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Reveal } from "@/components/motion/Reveal";

const gauss = (x: number, mu: number, sigma: number) =>
  Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma));

/**
 * A ribbon of fine gold lines rolls across a faint globe grid. The ribbon's
 * crest drifts on its own, and the pointer presses a ripple into it.
 */
function WaveCanvas({ still }: { still: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !canvas || !ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (still) draw(9000);
    };

    const mouse = { x: -1, y: -1, sx: -1, sy: -1, power: 0 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      if (mouse.sx < 0) {
        mouse.sx = mouse.x;
        mouse.sy = mouse.y;
      }
    };
    const onLeave = () => (mouse.x = mouse.y = -1);

    let light = document.documentElement.classList.contains("light");
    const mo = new MutationObserver(() => {
      light = document.documentElement.classList.contains("light");
      if (still) draw(9000);
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    function drawGlobe(t: number) {
      const R = Math.max(w * 0.62, h * 0.9);
      const gx = w / 2;
      const gy = h * 1.02;
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = light ? "rgba(11,22,49,0.1)" : "rgba(212,175,55,0.13)";
      // Latitudes
      for (let i = 1; i < 9; i++) {
        const lat = (i / 9) * (Math.PI / 2);
        const y = gy - Math.sin(lat) * R;
        const rx = Math.cos(lat) * R;
        ctx!.beginPath();
        ctx!.ellipse(gx, y, rx, rx * 0.12, 0, 0, Math.PI * 2);
        ctx!.stroke();
      }
      // Meridians, turning slowly
      const rot = t * 0.00004;
      for (let i = 0; i < 12; i++) {
        const lon = (i / 12) * Math.PI + rot;
        const rx = Math.abs(Math.cos(lon)) * R;
        ctx!.beginPath();
        ctx!.ellipse(gx, gy, rx, R, 0, Math.PI, Math.PI * 2);
        ctx!.stroke();
      }
    }

    function draw(t: number) {
      const LINES = w < 700 ? 34 : 56;
      ctx!.clearRect(0, 0, w, h);
      drawGlobe(t);

      // Smooth the pointer so the ripple trails behind it
      const active = mouse.x >= 0;
      if (active) {
        mouse.sx += (mouse.x - mouse.sx) * 0.08;
        mouse.sy += (mouse.y - mouse.sy) * 0.08;
      }
      mouse.power += ((active ? 1 : 0) - mouse.power) * 0.05;

      const cy = h * 0.6;
      const crest = w * (0.5 + 0.18 * Math.sin(t * 0.00028));
      const height = Math.min(h * 0.2, 150);
      const step = w < 700 ? 10 : 7;

      for (let j = LINES - 1; j >= 0; j--) {
        const k = j / (LINES - 1); // 0 is the top (brightest) line
        const grad = ctx!.createLinearGradient(0, 0, w, 0);
        const a = k === 0 ? 1 : 0.08 + (1 - k) * 0.3;
        const warm = light ? "166,124,31" : "240,196,104";
        const ember = light ? "190,90,40" : "232,120,62";
        const cool = light ? "30,58,138" : "96,112,230";
        const base = k > 0.72 ? cool : ember;
        grad.addColorStop(0, `rgba(${base},${a * 0.8})`);
        grad.addColorStop(0.42, `rgba(${warm},${a})`);
        grad.addColorStop(0.75, `rgba(${ember},${a * 0.9})`);
        grad.addColorStop(1, `rgba(${k > 0.5 ? cool : warm},${a * 0.8})`);
        ctx!.strokeStyle = grad;
        ctx!.lineWidth = k === 0 ? 2 : 0.8;

        ctx!.beginPath();
        for (let x = -step; x <= w + step; x += step) {
          const u = x / w;
          // Ribbon thickness grows towards the middle, and lines fan out under the crest
          const spread = (36 + 120 * Math.sin(Math.PI * Math.min(1, Math.max(0, u)))) * k;
          const bump = gauss(x, crest, w * 0.16) * height * (1 - k * 0.45);
          const drift = Math.sin(u * 6 + t * 0.0006 + k * 1.4) * 10 * (0.4 + k);
          const tilt = (0.5 - u) * h * 0.12;
          let y = cy + tilt - bump + spread + drift;
          if (mouse.power > 0.01) {
            const near = gauss(x, mouse.sx, 70) * Math.exp(-Math.abs(mouse.sy - y) / 140);
            y +=
              Math.sin(t * 0.008 + k * 6) * near * 26 * mouse.power +
              near * 30 * mouse.power * (k - 0.3);
          }
          if (x === -step) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
      }
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    if (still) {
      return () => {
        ro.disconnect();
        mo.disconnect();
      };
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    let raf = 0;
    let visible = false;
    const loop = (t: number) => {
      draw(t);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(wrap);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [still]);

  return (
    <div ref={wrapRef} className="absolute inset-0" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

/** "Design that moves the way your business does." */
export function DesignWave() {
  const reduced = useReducedMotion();
  return (
    <section
      aria-labelledby="wave-title"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden py-24 md:py-28"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 75%, color-mix(in srgb, #8a4a14 22%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />
      <WaveCanvas still={reduced} />

      <div className="container-site relative grid gap-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow text-gold">{site.name}</p>
          <h2
            id="wave-title"
            className="display text-fg mt-4 text-[42px] leading-[1.05] md:text-[64px]"
          >
            Design that moves
            <br />
            the way <em className="text-gold">your business</em> does.
          </h2>
        </div>
        <Reveal>
          <p className="text-muted max-w-xs text-base md:justify-self-end md:pt-10 md:text-[17px]">
            Fast, modern and tested. Software that feels as good as it looks, on every screen.
          </p>
        </Reveal>
      </div>

      <div className="container-site relative mt-[45svh] grid grid-cols-1 gap-6 sm:grid-cols-3 md:mt-0">
        {site.facts.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 0.08}
            className={i === 1 ? "sm:text-center" : i === 2 ? "sm:text-right" : ""}
          >
            <p className="text-fg text-sm font-semibold">{f.title}</p>
            <p className="text-muted text-xs">{f.line}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
