/**
 * Mock app screens for each project, drawn in HTML so they stay sharp at any
 * size. Everything is sized in container units (cqw), so the same screen works
 * in a small phone mockup or a full width laptop. Real screenshots in
 * projects.ts always take priority over these.
 */

import type { ComponentType } from "react";

type ScreenProps = { slug: string };

const bars = [0.45, 0.62, 0.55, 0.78, 0.7, 1, 0.82];

/* ------------------------------------------------------------------ */
/* Tuition Institute                                                   */
/* ------------------------------------------------------------------ */

function InstituteDesktop() {
  return (
    <div className="flex h-full w-full bg-[#0f1838] text-[1.3cqw] text-white/80">
      <div className="flex w-[17%] flex-col gap-[1.6cqw] border-r border-white/5 bg-[#0c1430] p-[2cqw]">
        <span className="font-semibold text-[#D4AF37]">Institute MS</span>
        {["Classes", "Attendance", "Payments", "Teachers", "Reports"].map((s) => (
          <span key={s} className="text-white/45">
            {s}
          </span>
        ))}
      </div>
      <div className="flex flex-1 flex-col gap-[1.6cqw] p-[2cqw]">
        <p className="text-[1.6cqw] font-semibold text-white">Good morning, Admin</p>
        <div className="grid grid-cols-3 gap-[1.4cqw]">
          {[
            ["Students", "1,248"],
            ["Classes today", "18"],
            ["Fees this month", "Rs 842k"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-[0.8cqw] bg-white/[0.06] p-[1.2cqw]">
              <p className="text-[1cqw] text-white/45">{k}</p>
              <p className="mt-[0.3cqw] text-[1.9cqw] font-semibold text-white">{v}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-1 gap-[1.4cqw]">
          <div className="flex flex-[1.6] flex-col rounded-[0.8cqw] bg-white/[0.06] p-[1.4cqw]">
            <p className="text-[1.1cqw] text-white/60">Monthly enrolments</p>
            <div className="mt-[1cqw] flex flex-1 items-end gap-[0.9cqw]">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t-[0.3cqw]"
                  style={{
                    height: `${h * 85}%`,
                    background:
                      i === 5
                        ? "linear-gradient(#E6C873,#B8901F)"
                        : "linear-gradient(#5468F0,#3241B8)",
                  }}
                />
              ))}
            </div>
          </div>
          <div className="flex flex-1 flex-col gap-[0.9cqw] rounded-[0.8cqw] bg-white/[0.06] p-[1.4cqw]">
            <p className="text-[1.1cqw] text-white/60">Today</p>
            {[
              ["Grade 10 Maths", "8:00"],
              ["A/L Physics", "10:30"],
              ["Grade 8 English", "1:00"],
              ["A/L Chemistry", "3:30"],
              ["Grade 11 Science", "5:00"],
            ].map(([k, v]) => (
              <p
                key={k}
                className="flex justify-between border-b border-white/5 pb-[0.5cqw] text-[1.05cqw]"
              >
                <span>{k}</span>
                <span className="text-[#3CCF6E]">{v}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function InstituteMobile() {
  const rows: [string, boolean][] = [
    ["Nimal P.", true],
    ["Tharushi K.", true],
    ["Kavindu S.", true],
    ["Dinithi R.", false],
    ["Sahan M.", true],
    ["Ishara W.", true],
  ];
  return (
    <div className="flex h-full w-full flex-col gap-[4cqw] bg-[#0f1838] p-[7cqw] pt-[16cqw] text-[5cqw] text-white/80">
      <p className="text-[5.5cqw] font-semibold text-[#D4AF37]">Institute MS</p>
      <p className="text-[6.5cqw] font-semibold text-white">Attendance</p>
      {rows.map(([n, ok]) => (
        <p
          key={n}
          className="flex justify-between rounded-[2.5cqw] bg-white/[0.06] px-[4cqw] py-[3cqw]"
        >
          <span>{n}</span>
          <span className={ok ? "text-[#3CCF6E]" : "text-[#FF6B6B]"}>
            {ok ? "Present" : "Absent"}
          </span>
        </p>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Better Butter Bakery                                                */
/* ------------------------------------------------------------------ */

const bakes: [string, string, string][] = [
  ["Butter croissant", "Rs 350", "linear-gradient(135deg,#F6D98B,#E2B04A)"],
  ["Chocolate bun", "Rs 280", "linear-gradient(135deg,#F3DFAE,#D9B26B)"],
  ["Fish bun", "Rs 220", "linear-gradient(135deg,#F7E2A8,#E8BE62)"],
  ["Sandwich bread", "Rs 480", "linear-gradient(135deg,#F2DDB5,#D4A867)"],
  ["Cheese puff", "Rs 260", "linear-gradient(135deg,#FBE7A3,#EFC55A)"],
  ["Butter cake slice", "Rs 320", "linear-gradient(135deg,#F7E5AE,#E7C068)"],
  ["Sausage roll", "Rs 300", "linear-gradient(135deg,#E9C9A0,#B9875A)"],
  ["Iced coffee", "Rs 450", "linear-gradient(135deg,#C8A07A,#7E5636)"],
];

function ButterDesktop() {
  return (
    <div className="flex h-full w-full flex-col bg-[#FBF4E2] text-[1.2cqw] text-[#3B2A12]">
      <div className="flex items-center justify-between bg-[#5B3A1A] px-[2cqw] py-[1.2cqw] text-[1.2cqw] text-[#FBEFD0]">
        <span className="font-semibold">Better Butter · POS</span>
        <span className="text-[#FBEFD0]/70">Counter 1 · Shift A</span>
      </div>
      <div className="flex flex-1 gap-[1.5cqw] p-[1.8cqw]">
        <div className="flex flex-[2.2] flex-col gap-[1.2cqw]">
          <div className="flex gap-[0.8cqw]">
            {["All", "Breads", "Cakes", "Drinks"].map((c, i) => (
              <span
                key={c}
                className={`rounded-full px-[1.2cqw] py-[0.4cqw] text-[1cqw] ${
                  i === 0 ? "bg-[#5B3A1A] text-white" : "bg-[#EFE2BF]"
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="grid flex-1 grid-cols-4 gap-[1.1cqw]">
            {bakes.map(([n, p, g]) => (
              <div
                key={n}
                className="flex flex-col rounded-[0.8cqw] bg-white p-[0.8cqw] shadow-[0_0.3cqw_0.8cqw_rgba(91,58,26,0.12)]"
              >
                <span className="flex-1 rounded-[0.5cqw]" style={{ background: g }} />
                <span className="mt-[0.6cqw] text-[1cqw] font-semibold">{n}</span>
                <span className="text-[0.9cqw] text-[#8A6A3A]">{p}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-1 flex-col rounded-[0.8cqw] bg-white p-[1.4cqw]">
          <p className="text-[1.2cqw] font-semibold">Current order</p>
          {[
            ["2 × Butter croissant", "700"],
            ["1 × Fish bun", "220"],
            ["1 × Sandwich bread", "480"],
            ["2 × Cheese puff", "520"],
          ].map(([k, v]) => (
            <p key={k} className="mt-[0.7cqw] flex justify-between text-[1cqw] text-[#6B5330]">
              <span>{k}</span>
              <span>{v}</span>
            </p>
          ))}
          <p className="mt-auto flex justify-between text-[1.4cqw] font-semibold">
            <span>Total</span>
            <span>Rs 1,920</span>
          </p>
          <span className="mt-[1cqw] rounded-full bg-[#F2C14E] py-[0.8cqw] text-center text-[1.1cqw] font-semibold">
            Charge
          </span>
        </div>
      </div>
    </div>
  );
}

function ButterMobile() {
  return (
    <div className="flex h-full w-full flex-col gap-[4cqw] bg-[#FBF4E2] p-[7cqw] pt-[16cqw] text-[4.6cqw] text-[#3B2A12]">
      <p className="text-[5cqw] font-semibold text-[#8A5A1F]">Better Butter</p>
      <p className="text-[7.5cqw] leading-[1.05] font-semibold">
        Fresh from the oven, every morning.
      </p>
      {bakes.slice(0, 3).map(([n, p, g]) => (
        <div key={n} className="flex items-center gap-[3cqw] rounded-[3cqw] bg-white p-[2.5cqw]">
          <span className="h-[11cqw] w-[11cqw] rounded-[2cqw]" style={{ background: g }} />
          <span className="flex-1">
            <span className="block font-semibold">{n}</span>
            <span className="text-[#8A6A3A]">{p}</span>
          </span>
        </div>
      ))}
      <span className="mt-auto rounded-full bg-[#F2C14E] py-[3cqw] text-center font-semibold">
        Order now
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Hot Box                                                             */
/* ------------------------------------------------------------------ */

const boxes: [string, string][] = [
  ["Chicken Hot Box", "Rs 1,450"],
  ["Devilled Fish Box", "Rs 1,650"],
  ["Veggie Box", "Rs 1,100"],
  ["Mixed Grill Box", "Rs 1,950"],
];

function Sphere({ className }: { className: string }) {
  return (
    <span
      className={`rounded-full ${className}`}
      style={{
        background: "radial-gradient(circle at 35% 30%,#FFB36B,#E4572E 45%,#8A2410 85%)",
        boxShadow: "0 0 6cqw rgba(228,87,46,0.45)",
      }}
    />
  );
}

function HotBoxDesktop() {
  return (
    <div className="flex h-full w-full flex-col bg-[#161010] text-[1.2cqw] text-white/80">
      <div className="flex items-center justify-between px-[2.2cqw] py-[1.4cqw]">
        <span className="text-[1.4cqw] font-extrabold tracking-wide text-white">
          HOT<span className="text-[#E4572E]">BOX</span>
        </span>
        <span className="flex gap-[1.6cqw] text-white/55">
          <span>Menu</span>
          <span>Boxes</span>
          <span>Track order</span>
        </span>
        <span className="rounded-full bg-[#E4572E] px-[1.2cqw] py-[0.4cqw] text-[1cqw] text-white">
          Order now
        </span>
      </div>
      <div className="relative flex flex-1 items-center px-[2.2cqw]">
        <div className="w-[55%]">
          <p className="text-[3.6cqw] leading-[1] font-extrabold text-white">Hot boxes,</p>
          <p className="text-[3.6cqw] leading-[1.05] font-extrabold text-[#E4572E]">
            delivered hot.
          </p>
          <p className="mt-[1cqw] w-[80%] text-[1.05cqw] text-white/50">
            Rice, curry and grill boxes cooked to order. Pick up or delivery.
          </p>
          <span className="mt-[1.4cqw] inline-block rounded-full bg-[#E4572E] px-[1.6cqw] py-[0.6cqw] text-[1.05cqw] font-semibold text-white">
            Build your box
          </span>
        </div>
        <Sphere className="absolute top-[8%] right-[8%] h-[20cqw] w-[20cqw]" />
      </div>
      <div className="grid grid-cols-4 gap-[1.2cqw] p-[2.2cqw] pt-0">
        {boxes.map(([n, p]) => (
          <div key={n} className="rounded-[0.8cqw] bg-white/[0.05] p-[0.8cqw]">
            <span className="block h-[4cqw] rounded-[0.5cqw] bg-gradient-to-b from-[#F0703F] to-[#B83A18]" />
            <span className="mt-[0.6cqw] block text-[1cqw] font-semibold text-white">{n}</span>
            <span className="text-[0.9cqw] text-white/45">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HotBoxMobile() {
  return (
    <div className="flex h-full w-full flex-col gap-[4cqw] bg-[#161010] p-[7cqw] pt-[16cqw] text-[4.6cqw] text-white/80">
      <span className="text-[5.5cqw] font-extrabold text-white">
        HOT<span className="text-[#E4572E]">BOX</span>
      </span>
      <Sphere className="mx-auto h-[40cqw] w-[40cqw]" />
      <p className="text-[5.5cqw] font-semibold text-white">Your box</p>
      {["Rice and curry", "Devilled chicken", "Extra gravy"].map((n) => (
        <p key={n} className="rounded-[2.5cqw] bg-white/[0.06] px-[4cqw] py-[2.6cqw]">
          {n}
        </p>
      ))}
      <span className="mt-auto rounded-full bg-[#E4572E] py-[3cqw] text-center font-semibold text-white">
        Checkout
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Lucky PAW                                                           */
/* ------------------------------------------------------------------ */

const pets: [string, string, string][] = [
  ["Rope toy", "Rs 850", "#F5C25B"],
  ["Puppy food 2kg", "Rs 3,200", "#E79B72"],
  ["Cat scratcher", "Rs 4,400", "#9FD3CC"],
  ["Bird swing", "Rs 950", "#EE9A9A"],
];

function PawDesktop() {
  return (
    <div className="flex h-full w-full flex-col bg-[#F6EFE2] text-[1.2cqw] text-[#1F3B38]">
      <div className="flex items-center justify-between px-[2.2cqw] py-[1.4cqw]">
        <span className="text-[1.4cqw] font-bold">
          Lucky <span className="text-[#2BB3A3]">PAW</span>
        </span>
        <span className="flex gap-[1.6cqw] text-[#1F3B38]/60">
          <span>Shop</span>
          <span>Food</span>
          <span>Events</span>
          <span>Cart (2)</span>
        </span>
      </div>
      <div className="mx-[2.2cqw] flex items-center justify-between rounded-[1.2cqw] bg-[#2BB3A3] px-[2.4cqw] py-[2cqw]">
        <p className="w-[60%] text-[2.6cqw] leading-[1.05] font-bold text-white">
          Everything your pet needs, in one place.
        </p>
        <span className="h-[7cqw] w-[7cqw] rounded-full bg-[#F3F0E2]" />
      </div>
      <div className="flex gap-[0.8cqw] px-[2.2cqw] pt-[1.6cqw]">
        {["All", "Dogs", "Cats", "Birds", "Fish"].map((c, i) => (
          <span
            key={c}
            className={`rounded-full px-[1.2cqw] py-[0.4cqw] text-[1cqw] ${
              i === 0 ? "bg-[#1F3B38] text-white" : "bg-[#E8DDC8]"
            }`}
          >
            {c}
          </span>
        ))}
      </div>
      <div className="grid flex-1 grid-cols-4 gap-[1.2cqw] p-[2.2cqw] pt-[1.4cqw]">
        {pets.map(([n, p, c]) => (
          <div key={n} className="flex flex-col rounded-[0.8cqw] bg-white p-[0.8cqw]">
            <span className="flex-1 rounded-[0.5cqw]" style={{ background: c }} />
            <span className="mt-[0.6cqw] text-[1cqw] font-semibold">{n}</span>
            <span className="text-[0.9cqw] text-[#2BB3A3]">{p}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function PawMobile() {
  return (
    <div className="flex h-full w-full flex-col gap-[4cqw] bg-[#F6EFE2] p-[7cqw] pt-[16cqw] text-[4.6cqw] text-[#1F3B38]">
      <span className="text-[5.5cqw] font-bold">
        Lucky <span className="text-[#2BB3A3]">PAW</span>
      </span>
      {pets.slice(0, 3).map(([n, p, c]) => (
        <div key={n} className="rounded-[3cqw] bg-white p-[2.5cqw]">
          <span className="block h-[16cqw] rounded-[2cqw]" style={{ background: c }} />
          <span className="mt-[1.5cqw] block font-semibold">{n}</span>
          <span className="text-[#2BB3A3]">{p}</span>
        </div>
      ))}
      <span className="mt-auto rounded-full bg-[#2BB3A3] py-[3cqw] text-center font-semibold text-white">
        Add to cart
      </span>
    </div>
  );
}

const desktop: Record<string, ComponentType> = {
  tuition: InstituteDesktop,
  "better-butter": ButterDesktop,
  "hot-box": HotBoxDesktop,
  "lucky-paw": PawDesktop,
};

const mobile: Record<string, ComponentType> = {
  tuition: InstituteMobile,
  "better-butter": ButterMobile,
  "hot-box": HotBoxMobile,
  "lucky-paw": PawMobile,
};

/** Laptop screen for a project (16:10). Returns null for unknown projects. */
export function ProjectDesktopScreen({ slug }: ScreenProps) {
  const Screen = desktop[slug];
  return Screen ? <Screen /> : null;
}

/** Phone screen for a project. Returns null for unknown projects. */
export function ProjectMobileScreen({ slug }: ScreenProps) {
  const Screen = mobile[slug];
  return Screen ? <Screen /> : null;
}

export function hasProjectScreens(slug: string) {
  return slug in desktop;
}