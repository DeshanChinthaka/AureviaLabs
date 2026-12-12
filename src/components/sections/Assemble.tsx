"use client";

import { Check } from "lucide-react";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";

type Piece = {
  id: string;
  /** Assembled position and size, in % of the stage */
  box: [left: number, top: number, width: number, height: number];
  /** Where it floats before assembly: offsets as a fraction of the stage, plus rotation */
  from: [dx: number, dy: number, rotate: number];
  className?: string;
  children: ReactNode;
};

const card =
  "rounded-[1cqw] border border-white/[0.07] bg-[#141d3d] shadow-[0_2cqw_4cqw_-1.5cqw_rgba(0,0,0,0.7)]";
const label = "text-[1.15cqw] text-white/55";

const bars = [0.42, 0.55, 0.48, 0.7, 0.62, 0.95, 0.78];
const orders: [string, string][] = [
  ["#1042", "Paid"],
  ["#1041", "Paid"],
  ["#1040", "Ready"],
  ["#1039", "Paid"],
  ["#1038", "Paid"],
];
const statusColour = (s: string) => (s === "Ready" ? "text-[#E6C873]" : "text-[#3CCF6E]");

const PIECES: Piece[] = [
  {
    id: "topbar",
    box: [5, 3, 80, 8],
    from: [0.12, -0.42, -7],
    className: "flex items-center justify-between rounded-t-[1cqw] rounded-b-none px-[2cqw]",
    children: (
      <>
        <span className="flex items-center gap-[0.8cqw] text-[1.4cqw] font-semibold text-white">
          <span className="h-[1cqw] w-[1cqw] rounded-[0.2cqw] bg-[#D4AF37]" /> Aurevia Dashboard
        </span>
        <span className="text-[1.25cqw] text-white/45">Search orders, customers…</span>
        <span className="h-[2.4cqw] w-[2.4cqw] rounded-full bg-[#D4AF37]" />
      </>
    ),
  },
  {
    id: "sidebar",
    box: [5, 11, 13, 79],
    from: [-0.38, 0.18, -14],
    className: "rounded-t-none rounded-br-none p-[1.6cqw]",
    children: (
      <>
        <p className="text-[1.4cqw] font-semibold text-[#D4AF37]">Menu</p>
        <div className="mt-[1.2cqw] space-y-[0.5cqw] text-[1.15cqw] text-white/60">
          {["Overview", "Orders", "Products", "Customers", "Reports", "Settings"].map((m) => (
            <p key={m}>{m}</p>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "orders-today",
    box: [20, 14, 20.5, 17],
    from: [-0.28, -0.32, 10],
    className: "p-[1.4cqw]",
    children: (
      <>
        <p className={label}>Orders today</p>
        <p className="display mt-[0.3cqw] text-[3.2cqw] text-white">128</p>
        <p className="text-[1.05cqw] text-[#E6C873]">+12% vs last week</p>
      </>
    ),
  },
  {
    id: "revenue",
    box: [43, 14, 20.5, 17],
    from: [0.18, -0.5, -6],
    className: "p-[1.4cqw]",
    children: (
      <>
        <p className={label}>Revenue</p>
        <p className="display mt-[0.3cqw] text-[3.2cqw] text-white">Rs 214k</p>
        <p className="text-[1.05cqw] text-[#3CCF6E]">On track</p>
      </>
    ),
  },
  {
    id: "tests",
    box: [66, 14, 17, 17],
    from: [0.48, -0.22, 12],
    className: "p-[1.4cqw]",
    children: (
      <>
        <p className={label}>Test suite</p>
        <p className="display mt-[0.3cqw] text-[3.2cqw] text-[#3CCF6E]">Passing</p>
        <p className="text-[1.05cqw] text-white/50">UI, API and load tests</p>
      </>
    ),
  },
  {
    id: "chart",
    box: [20, 34, 43.5, 34],
    from: [-0.22, 0.4, -10],
    className: "flex flex-col p-[1.6cqw]",
    children: (
      <>
        <p className="text-[1.35cqw] font-semibold text-white">Weekly sales</p>
        <div className="mt-[1.2cqw] flex flex-1 items-end gap-[1cqw]">
          {bars.map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-t-[0.3cqw]"
              style={{
                height: `${h * 100}%`,
                background:
                  i === 5 ? "linear-gradient(#E6C873,#B8901F)" : "linear-gradient(#4C63F0,#2E3FB8)",
              }}
            />
          ))}
        </div>
      </>
    ),
  },
  {
    id: "orders",
    box: [66, 34, 17, 54],
    from: [0.46, 0.28, 8],
    className: "p-[1.6cqw]",
    children: (
      <>
        <p className="text-[1.35cqw] font-semibold text-white">Recent orders</p>
        <div className="mt-[0.8cqw]">
          {orders.map(([id, s]) => (
            <p
              key={id}
              className="flex justify-between border-b border-white/[0.07] py-[0.8cqw] text-[1.25cqw] text-white/80"
            >
              <span>{id}</span>
              <span className={statusColour(s)}>{s}</span>
            </p>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "new-order",
    box: [20, 71, 12, 12],
    from: [-0.42, 0.48, 18],
    className:
      "grid place-items-center border-transparent bg-[#D4AF37] text-[1.3cqw] font-semibold text-[#0b1631]",
    children: <span>+ New order</span>,
  },
  {
    id: "code",
    box: [34, 71, 29.5, 15],
    from: [0.22, 0.55, -12],
    className: "p-[1.4cqw] font-mono text-[1.15cqw] leading-[1.6] text-white/75",
    children: (
      <>
        <p>
          <span className="text-[#C792EA]">await</span> db.order.create({"{"}
        </p>
        <p className="pl-[1.6cqw]">
          data: {"{"} items, total {"}"}
        </p>
        <p>{"})"}</p>
      </>
    ),
  },
  {
    id: "phone",
    box: [80, 46, 14, 52],
    from: [0.24, 0.08, 14],
    className: "rounded-[2cqw] border-white/10 bg-[#101836] p-[1.4cqw]",
    children: (
      <>
        <p className="text-[1.3cqw] font-semibold text-[#D4AF37]">Orders</p>
        <div className="mt-[0.6cqw] space-y-[1cqw] text-[1.2cqw] text-white/80">
          {orders.slice(0, 3).map(([id, s]) => (
            <p key={id} className="flex justify-between">
              <span>{id}</span>
              <span className={statusColour(s)}>{s}</span>
            </p>
          ))}
        </div>
        <span className="mt-[1.6cqw] block rounded-full bg-[#D4AF37] py-[0.6cqw] text-center text-[1.2cqw] font-semibold text-[#0b1631]">
          Checkout
        </span>
      </>
    ),
  },
  {
    id: "deployed",
    box: [52, 4.2, 19, 5.6],
    from: [0.28, -0.55, 6],
    className:
      "flex items-center justify-center gap-[0.6cqw] rounded-full border-[#3CCF6E]/70 bg-[#0e1a2a] text-[1.25cqw] font-semibold text-white",
    children: (
      <>
        <Check className="h-[1.3cqw] w-[1.3cqw] text-[#3CCF6E]" /> Deployed to production
      </>
    ),
  },
];

/**
 * "Every piece, built to fit." Screens, data, code and tests float apart, then
 * fly together into one working dashboard as the visitor scrolls.
 */
export function Assemble() {
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const isPhone = useMediaQuery("(max-width: 767px)");

  useGSAP(
    () => {
      if (reduced) return;
      const stage = stageRef.current!;
      const pieces = gsap.utils.toArray<HTMLElement>("[data-piece]");

      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: isPhone ? "+=140%" : "+=190%",
          scrub: true,
          pin: true,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      });

      pieces.forEach((el, i) => {
        const [dx, dy, rot] = PIECES[i].from;
        tl.fromTo(
          el,
          {
            x: () => stage.offsetWidth * dx,
            y: () => stage.offsetHeight * dy,
            rotate: rot,
            scale: 0.86,
            autoAlpha: 0.35,
          },
          { x: 0, y: 0, rotate: 0, scale: 1, autoAlpha: 1, duration: 0.7 },
          (i / PIECES.length) * 0.45,
        );
      });
      tl.fromTo("[data-shell]", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0.85);
      tl.to("[data-caption='scroll']", { autoAlpha: 0, duration: 0.1 }, 1.05);
      tl.fromTo("[data-caption='done']", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 1.1);
      // Hold, then push in towards the screen on the way out
      tl.to(stage, { scale: 1.14, yPercent: -4, duration: 0.5, ease: "power1.in" }, 1.45);
      tl.to("[data-assemble-head]", { autoAlpha: 0.15, duration: 0.4, ease: "none" }, 1.5);
    },
    { dependencies: [reduced, isPhone], scope: ref, revertOnUpdate: true },
  );

  return (
    <section
      ref={ref}
      aria-labelledby="assemble-title"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24 pb-10 md:pt-[88px] md:pb-8"
    >
      <div className="container-site relative">
        <div data-assemble-head className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-gold">How a project comes together</p>
            <h2
              id="assemble-title"
              className="display text-fg mt-4 text-[44px] leading-[1.02] md:text-[64px]"
            >
              Every piece,
              <br />
              built to fit.
            </h2>
          </div>
          <p className="text-muted max-w-sm text-base md:justify-self-end md:text-[17px]">
            Screens, data, code and tests, designed separately and assembled into one system that
            just works.
          </p>
        </div>

        <div
          ref={stageRef}
          className="@container relative mx-auto mt-10 aspect-[16/10] w-full md:mt-6"
          style={{ maxWidth: "min(860px, calc((100svh - 330px) * 1.6))" }}
        >
          {/* Laptop body that appears once the screen is complete */}
          <div data-shell className="pointer-events-none absolute inset-0" aria-hidden="true">
            <span className="absolute top-[1%] left-[3%] h-[91%] w-[84%] rounded-[1.4cqw] border border-white/10 bg-[#0a1024]" />
            <span className="absolute top-[92%] left-[-2%] h-[2.2%] w-[94%] rounded-b-[1.4cqw] bg-gradient-to-b from-[#2a2f3d] to-[#11141c]" />
          </div>

          {PIECES.map((p) => (
            <div
              key={p.id}
              data-piece
              className={`absolute ${card} ${p.className ?? ""}`}
              style={
                {
                  left: `${p.box[0]}%`,
                  top: `${p.box[1]}%`,
                  width: `${p.box[2]}%`,
                  height: `${p.box[3]}%`,
                } as CSSProperties
              }
              aria-hidden="true"
            >
              {p.children}
            </div>
          ))}
        </div>

        <div className="relative mt-6 h-5 text-center" aria-hidden="true">
          <p
            data-caption="scroll"
            className={`eyebrow text-gold absolute inset-0 ${reduced ? "invisible" : ""}`}
          >
            Scroll to assemble
          </p>
          <p
            data-caption="done"
            className={`eyebrow text-gold absolute inset-0 ${reduced ? "" : "invisible"}`}
          >
            Assembled. Tested. Ready to ship.
          </p>
        </div>
      </div>
    </section>
  );
}
