"use client";

import { useEffect, useImperativeHandle, useRef, type Ref } from "react";

export type ParticleSceneHandle = {
  /** Scroll progress through the hero, 0 to 1 */
  setProgress: (progress: number) => void;
};

type Props = {
  ref?: Ref<ParticleSceneHandle>;
  className?: string;
  /** Draw a single still frame at this progress (reduced motion) */
  still?: number;
};

type P = {
  // Targets in a unit space centred on 0, roughly -1 to 1
  ax: number;
  ay: number;
  az: number; // sphere (Design)
  bx: number;
  by: number; // laptop with code (Build)
  cx: number;
  cy: number; // shield with a check (Test)
  dx: number;
  dy: number; // loose cloud (the end)
  delay: number;
  size: number;
  phase: number;
  tone: number; // 0 gold, 1 cream, 2 pale blue
  ox: number; // pointer push, smoothed
  oy: number;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Random point on a polyline (by length), with a little jitter. */
function onPath(pts: [number, number][], jitter: number): [number, number] {
  const lens: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    lens.push(l);
    total += l;
  }
  let r = Math.random() * total;
  for (let i = 0; i < lens.length; i++) {
    if (r <= lens[i]) {
      const t = r / lens[i];
      return [
        pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t + rand(-jitter, jitter),
        pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t + rand(-jitter, jitter),
      ];
    }
    r -= lens[i];
  }
  return pts[0];
}

/** Shield outline as a closed polyline. */
function shieldPath(scale: number): [number, number][] {
  const pts: [number, number][] = [];
  const n = 40;
  // Right half from the top centre down to the tip, then mirror
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let x: number;
    let y: number;
    if (t < 0.25) {
      const k = t / 0.25; // top edge dips slightly towards the shoulder
      x = k * 0.78;
      y = -0.92 + Math.sin(k * Math.PI) * 0.06 + k * 0.12;
    } else if (t < 0.6) {
      const k = (t - 0.25) / 0.35; // straight-ish side
      x = 0.78 - k * 0.04;
      y = -0.8 + k * 0.8;
    } else {
      const k = (t - 0.6) / 0.4; // curve into the tip
      x = 0.74 * Math.cos((k * Math.PI) / 2);
      y = 0 + Math.sin((k * Math.PI) / 2) * 0.98;
    }
    pts.push([x * scale, y * scale]);
  }
  const left = pts
    .slice()
    .reverse()
    .map(([x, y]) => [-x, y] as [number, number]);
  return [...left, ...pts.slice(1)];
}

function buildParticles(count: number): P[] {
  // Laptop geometry (unit space)
  const screen: [number, number][] = [
    [-0.78, -0.86],
    [0.92, -0.92],
    [0.86, 0.3],
    [-0.74, 0.34],
    [-0.78, -0.86],
  ];
  const base: [number, number][] = [
    [-0.74, 0.34],
    [0.86, 0.3],
    [1.12, 0.74],
    [-1.06, 0.8],
    [-0.74, 0.34],
  ];
  const codeRows = Array.from({ length: 11 }, (_, i) => ({
    y: -0.72 + i * 0.09,
    x0: -0.6 + (i % 4) * 0.08 + (i % 3 === 0 ? 0 : 0.06),
    len: 0.35 + ((i * 37) % 10) / 14,
  }));
  const outer = shieldPath(1);
  const inner = shieldPath(0.8);
  const tick: [number, number][] = [
    [-0.36, 0.02],
    [-0.08, 0.3],
    [0.44, -0.32],
  ];

  return Array.from({ length: count }, (_, i) => {
    // Sphere: even spread over the surface
    const k = i + 0.5;
    const phi = Math.acos(1 - (2 * k) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * k;
    const ax = Math.cos(theta) * Math.sin(phi);
    const ay = Math.cos(phi);
    const az = Math.sin(theta) * Math.sin(phi);

    // Laptop
    const r = Math.random();
    let b: [number, number];
    if (r < 0.32) b = onPath(screen, 0.012);
    else if (r < 0.58) {
      const row = codeRows[Math.floor(Math.random() * codeRows.length)];
      b = [row.x0 + Math.random() * row.len, row.y + rand(-0.008, 0.008)];
    } else if (r < 0.84) {
      // Keyboard: rows of key dots inside the base
      const row = Math.floor(Math.random() * 5);
      const t = row / 5;
      const col = Math.floor(Math.random() * 14);
      const y = 0.42 + t * 0.32;
      const xl = -0.72 - t * 0.28;
      const xr = 0.86 + t * 0.2;
      b = [
        xl + 0.05 + ((xr - xl - 0.1) * (col + 0.5)) / 14 + rand(-0.02, 0.02),
        y + rand(-0.015, 0.015),
      ];
    } else b = onPath(base, 0.012);

    // Shield
    const s = Math.random();
    let c: [number, number];
    if (s < 0.34) c = onPath(outer, 0.018);
    else if (s < 0.54) c = onPath(inner, 0.014);
    else if (s < 0.86) c = onPath(tick, 0.035);
    else {
      const a = Math.random() * Math.PI * 2;
      const d = Math.sqrt(Math.random()) * 0.55;
      c = [Math.cos(a) * d, Math.sin(a) * d - 0.05];
    }

    // Cloud
    const ca = Math.random() * Math.PI * 2;
    const cd = 0.4 + Math.pow(Math.random(), 0.6) * 1.3;

    return {
      ax,
      ay,
      az,
      bx: b[0],
      by: b[1],
      cx: c[0],
      cy: c[1],
      dx: Math.cos(ca) * cd,
      dy: Math.sin(ca) * cd * 0.8,
      delay: Math.random() * 0.4,
      size: rand(1, 2.2),
      phase: Math.random() * Math.PI * 2,
      tone: Math.random() < 0.55 ? 0 : Math.random() < 0.75 ? 1 : 2,
      ox: 0,
      oy: 0,
    };
  });
}

/** Per particle morph amount for a section of the scroll, staggered by its delay. */
function morph(p: number, from: number, to: number, delay: number) {
  const t = clamp((p - from) / (to - from));
  return smooth(clamp((t - delay) / 0.6));
}

/**
 * The hero's particle scene: a slowly turning sphere of gold dust (Design)
 * reshapes into a laptop full of code (Build), then a shield with a check
 * mark (Test), and finally dissolves. The pointer pushes particles aside.
 */
export function ParticleScene({ ref, className, still }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progress = useRef(still ?? 0);
  const shown = useRef(still ?? 0);

  useImperativeHandle(ref, () => ({
    setProgress: (v: number) => {
      progress.current = clamp(v);
    },
  }));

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
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const particles = buildParticles(w < 500 ? 1100 : 2200);
    const pointer = { x: -9999, y: -9999 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    if (still === undefined) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    const colours = () => {
      const light = document.documentElement.classList.contains("light");
      return light
        ? ["166,124,31", "11,22,49", "30,58,138"]
        : ["230,200,115", "246,236,208", "160,180,255"];
    };
    let tones = colours();
    const mo = new MutationObserver(() => (tones = colours()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && still === undefined) loop();
    });
    io.observe(wrap);

    let raf = 0;
    const draw = (now: number) => {
      // Ease the scroll value a touch so fast flicks still morph smoothly
      shown.current += (progress.current - shown.current) * 0.18;
      const p = shown.current;
      const size = Math.min(w * 0.44, h * 0.4);
      const cxs = w / 2;
      const cys = h / 2;
      const rot = now * 0.00025;
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);
      const wob = now * 0.0012;

      ctx.clearRect(0, 0, w, h);
      for (const pt of particles) {
        // Sphere, turning slowly with a soft wobble on its edge
        const rx = pt.ax * cosR - pt.az * sinR;
        const rz = pt.ax * sinR + pt.az * cosR;
        const bump = 1 + 0.05 * Math.sin(pt.ay * 5 + wob) + 0.04 * Math.cos(rx * 4 - wob);
        let x = rx * bump;
        let y = pt.ay * bump;
        let depth = (rz + 1) / 2;

        const m1 = morph(p, 0.16, 0.36, pt.delay);
        const m2 = morph(p, 0.5, 0.7, pt.delay);
        const m3 = morph(p, 0.84, 1, pt.delay);
        x += (pt.bx - x) * m1;
        y += (pt.by - y) * m1;
        depth += (0.8 - depth) * m1;
        x += (pt.cx - x) * m2;
        y += (pt.cy - y) * m2;
        x += (pt.dx - x) * m3;
        y += (pt.dy - y) * m3;

        let sx = cxs + x * size;
        let sy = cys + y * size;

        // Pointer pushes nearby particles away
        const ddx = sx - pointer.x;
        const ddy = sy - pointer.y;
        const dist = Math.hypot(ddx, ddy);
        let tx = 0;
        let ty = 0;
        if (dist < 110 && dist > 0.1) {
          const f = Math.pow(1 - dist / 110, 2) * 46;
          tx = (ddx / dist) * f;
          ty = (ddy / dist) * f;
        }
        pt.ox += (tx - pt.ox) * 0.12;
        pt.oy += (ty - pt.oy) * 0.12;
        sx += pt.ox;
        sy += pt.oy;

        const twinkle = 0.7 + 0.3 * Math.sin(now * 0.003 + pt.phase);
        const alpha = Math.min(1, (0.35 + depth * 0.8) * twinkle) * (1 - m3 * 0.92);
        if (alpha < 0.02) continue;
        ctx.fillStyle = `rgba(${tones[pt.tone]},${alpha})`;
        const s = pt.size * (0.65 + depth * 0.55);
        ctx.fillRect(sx, sy, s, s);
      }

      // Let the wrapper's CSS glow follow the scene: gold rises at the shield
      wrap.style.setProperty(
        "--gold-glow",
        String(clamp((p - 0.5) * 3) * (1 - clamp((p - 0.86) * 6))),
      );
    };

    function loop() {
      cancelAnimationFrame(raf);
      const tick = (now: number) => {
        draw(now);
        if (visible) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    if (still !== undefined) {
      draw(0);
      const redraw = () => draw(0);
      ro.disconnect();
      const ro2 = new ResizeObserver(() => {
        resize();
        redraw();
      });
      ro2.observe(wrap);
      const mo2 = new MutationObserver(() => {
        tones = colours();
        redraw();
      });
      mo2.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      return () => {
        ro2.disconnect();
        mo2.disconnect();
        mo.disconnect();
        io.disconnect();
      };
    }

    loop();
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
    <div ref={wrapRef} className={`relative ${className ?? ""}`} aria-hidden="true">
      {/* Soft navy halo, plus a gold one that warms up when the shield forms */}
      <div className="glow-navy pointer-events-none absolute top-1/2 left-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
      <div
        className="glow-gold pointer-events-none absolute top-1/2 left-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ opacity: "var(--gold-glow, 0)" }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}