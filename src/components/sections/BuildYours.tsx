"use client";

import { AppWindow, Check, Globe, ReceiptText, Smartphone, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SELECT_SERVICE_EVENT, type SelectServiceDetail } from "@/lib/events";
import { scrollToId } from "@/lib/lenis";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Reveal } from "@/components/motion/Reveal";

type Kind = {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Name of the first module tile */
  core: string;
  /** Matching option in the contact form's service list */
  service: string;
  /** Rough timeline in weeks with no extra features */
  weeks: [number, number];
};

const KINDS: Kind[] = [
  {
    id: "website",
    label: "Business website",
    icon: Globe,
    core: "Site core",
    service: "Website design",
    weeks: [2, 3],
  },
  {
    id: "web-app",
    label: "Web application",
    icon: AppWindow,
    core: "Web core",
    service: "Web applications",
    weeks: [5, 6],
  },
  {
    id: "pos",
    label: "POS system",
    icon: ReceiptText,
    core: "POS core",
    service: "POS systems",
    weeks: [4, 5],
  },
  {
    id: "mobile",
    label: "Mobile app",
    icon: Smartphone,
    core: "App core",
    service: "Mobile apps",
    weeks: [6, 8],
  },
];

const FEATURES = [
  "Online ordering",
  "Payments",
  "Admin dashboard",
  "Stock management",
  "Customer accounts",
  "Reports",
  "WhatsApp alerts",
  "Multiple branches",
];

const LOOKS = ["Clean and minimal", "Bold and colourful", "Premium dark"];

/** Dot colours for the module tiles, in the order they are added */
const DOTS = [
  "#E5484D",
  "#3CCF6E",
  "#6F7DFF",
  "#D4AF37",
  "#E6C873",
  "#2BB3A3",
  "#F08A4B",
  "#B48CFF",
];

/**
 * Pick a type, features and a look; a live summary shows the modules,
 * a rough timeline, and sends the brief to the contact form.
 */
export function BuildYours() {
  const [kindId, setKindId] = useState("pos");
  const [features, setFeatures] = useState<string[]>([]);
  const [look, setLook] = useState(LOOKS[2]);
  const reduced = useReducedMotion();

  const kind = KINDS.find((k) => k.id === kindId)!;
  const extra = features.length;
  const low = kind.weeks[0] + Math.round(extra * 0.6);
  const high = kind.weeks[1] + Math.ceil(extra * 0.8);
  const modules = 1 + extra;

  function toggle(f: string) {
    setFeatures((list) => (list.includes(f) ? list.filter((x) => x !== f) : [...list, f]));
  }

  function send() {
    const message = [
      `I would like a ${kind.label.toLowerCase()}.`,
      extra ? `Features: ${features.join(", ")}.` : "No extra features yet.",
      `Look and feel: ${look.toLowerCase()}.`,
      `Your rough guide said ${low} to ${high} weeks.`,
    ].join(" ");
    const detail: SelectServiceDetail = { service: kind.service, message };
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail }));
    scrollToId("contact");
  }

  return (
    <section id="build" aria-labelledby="build-title" className="section-pad relative">
      <div className="container-site">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-gold">Build your project</p>
            <SplitTextReveal
              id="build-title"
              className="display text-fg mt-4 text-[44px] leading-[1.02] md:text-[60px]"
            >
              Pick the pieces. We will build the rest.
            </SplitTextReveal>
          </div>
          <Reveal>
            <p className="text-muted max-w-sm text-base md:justify-self-end md:text-[17px]">
              Choose what you need and watch your system take shape. Send it to us and we will reply
              with a plan.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          {/* Choices */}
          <Reveal className="space-y-9">
            <fieldset>
              <legend className="eyebrow text-gold text-[11px]">1 · What are we building?</legend>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {KINDS.map((k) => {
                  const on = k.id === kindId;
                  return (
                    <button
                      key={k.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setKindId(k.id)}
                      className={`rounded-card flex h-[112px] flex-col justify-between border p-4 text-left transition-[border-color,background-color,box-shadow] duration-300 ${
                        on
                          ? "border-gold bg-surface-2 shadow-[0_18px_40px_-24px_var(--gold)]"
                          : "border-line bg-surface/70 hover:border-gold/50"
                      }`}
                    >
                      <k.icon
                        className={`h-5 w-5 ${on ? "text-gold" : "text-muted"}`}
                        strokeWidth={1.6}
                      />
                      <span className="text-fg text-sm leading-tight font-semibold">{k.label}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow text-gold text-[11px]">2 · Features</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {FEATURES.map((f) => (
                  <Chip key={f} on={features.includes(f)} onClick={() => toggle(f)}>
                    {f}
                  </Chip>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="eyebrow text-gold text-[11px]">3 · Look and feel</legend>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {LOOKS.map((l) => (
                  <Chip key={l} on={look === l} onClick={() => setLook(l)}>
                    {l}
                  </Chip>
                ))}
              </div>
            </fieldset>
          </Reveal>

          {/* Live summary */}
          <Reveal delay={0.1}>
            <div className="border-line bg-surface-2 relative overflow-hidden rounded-[22px] border p-6 md:p-7 lg:sticky lg:top-28">
              <div
                className="glow-gold pointer-events-none absolute -top-24 -right-24 h-64 w-64 opacity-60"
                aria-hidden="true"
              />
              <p className="eyebrow text-gold relative text-[11px]">Your project</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={kind.id}
                  className="display text-fg relative mt-2 text-[32px] leading-tight"
                  initial={{ opacity: 0, y: reduced ? 0 : 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: reduced ? 0 : -8 }}
                  transition={{ duration: 0.25 }}
                >
                  {kind.label}
                </motion.p>
              </AnimatePresence>
              <p className="text-muted relative text-sm">{look} look</p>

              <div className="relative mt-5 grid min-h-[132px] grid-cols-3 content-start gap-2.5 sm:grid-cols-4">
                <AnimatePresence initial={false}>
                  {[kind.core, ...features].map((m, i) => (
                    <motion.div
                      key={i === 0 ? "core" : m}
                      layout={!reduced}
                      initial={{ opacity: 0, scale: reduced ? 1 : 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reduced ? 1 : 0.7 }}
                      transition={{ type: "spring", stiffness: 380, damping: 26 }}
                      className="border-line bg-bg/50 flex h-[58px] flex-col justify-between rounded-xl border p-2.5"
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-[3px]"
                        style={{
                          background:
                            i === 0
                              ? "var(--gold)"
                              : DOTS[(FEATURES.indexOf(m) + DOTS.length) % DOTS.length],
                        }}
                      />
                      <span className="text-fg text-[11px] leading-tight">{m}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="border-line relative mt-5 flex items-end justify-between border-t pt-5">
                <div>
                  <p className="eyebrow text-muted text-[10px]">Rough timeline</p>
                  <p className="display text-fg mt-1 text-[34px] leading-none" aria-live="polite">
                    {low} to {high} weeks
                  </p>
                </div>
                <div className="text-right">
                  <p className="eyebrow text-muted text-[10px]">Modules</p>
                  <p className="display text-fg mt-1 text-[34px] leading-none">{modules}</p>
                </div>
              </div>
              <p className="border-live/40 bg-live/10 text-live relative mt-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium">
                <Check className="h-3 w-3" /> Testing included in every build
              </p>

              <button
                type="button"
                onClick={send}
                className="bg-gold text-on-gold hover:bg-gold-soft relative mt-6 h-12 w-full rounded-full text-sm font-semibold transition-colors"
              >
                Send this to us
              </button>
              <p className="text-muted relative mt-3 text-center text-[11px]">
                A rough guide only. We confirm scope after a short call.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`h-10 rounded-full border px-4 text-[13px] font-medium transition-[background-color,border-color,color] duration-300 ${
        on
          ? "border-gold bg-gold text-on-gold"
          : "border-line bg-surface/60 text-fg hover:border-gold/60"
      }`}
    >
      {children}
    </button>
  );
}
