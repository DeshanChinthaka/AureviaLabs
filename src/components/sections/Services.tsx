"use client";

import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { services, type Service } from "@/data/services";
import { SELECT_SERVICE_EVENT } from "@/lib/events";
import { getLenis, scrollToId } from "@/lib/lenis";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

/**
 * Six cards hang from a gold rail like a clothing rack. Hovering a card lifts
 * it on its hook and updates the line underneath. Click opens a detail panel.
 */
export function Services() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Service | null>(null);
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const shown = services[active];
  const closePanel = useCallback(() => setOpen(null), []);

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-pad relative overflow-hidden"
    >
      <div className="container-site relative">
        <div className="grid gap-6 md:grid-cols-2 md:items-end">
          <div>
            <p className="eyebrow text-gold">What we do</p>
            <SplitTextReveal
              id="services-title"
              className="display text-fg mt-4 text-[44px] leading-[1.02] md:text-[60px]"
            >
              Six ways we help a business grow online.
            </SplitTextReveal>
          </div>
          <Reveal>
            <p className="text-muted max-w-sm text-base md:justify-self-end md:text-[17px]">
              From a quick prototype to a full system with POS, stock and reports. Hover a card to
              see what it includes.
            </p>
          </Reveal>
        </div>

        {/* The rail and its cards */}
        <Reveal className="relative mt-14 md:mt-20">
          <div
            className="via-gold/70 absolute top-0 right-[4%] left-[4%] hidden h-px bg-gradient-to-r from-transparent to-transparent md:block"
            aria-hidden="true"
          />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6 md:gap-3">
            {services.map((s, i) => {
              const isActive = active === i;
              const Icon = s.icon;
              return (
                <li key={s.slug} className="relative">
                  {/* Hook: a small ring on the rail and a thread down to the card */}
                  <div className="hidden flex-col items-center md:flex" aria-hidden="true">
                    <span
                      className={`-mt-[5px] h-[10px] w-[10px] rounded-full border transition-colors duration-500 ${
                        isActive ? "border-gold bg-gold/30" : "border-gold/50 bg-bg"
                      }`}
                    />
                    <motion.span
                      className="bg-gold/50 w-px"
                      animate={{ height: isActive && !reduced ? 12 : 26 }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    />
                  </div>
                  <motion.button
                    type="button"
                    onMouseEnter={() => canHover && setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => {
                      setActive(i);
                      setOpen(s);
                    }}
                    aria-haspopup="dialog"
                    animate={
                      reduced ? undefined : { y: isActive ? -14 : 0, scale: isActive ? 1.04 : 1 }
                    }
                    transition={{ type: "spring", stiffness: 260, damping: 24 }}
                    className={`rounded-card relative flex h-[170px] w-full flex-col justify-between overflow-hidden border p-4 text-left transition-[background-color,border-color,box-shadow] duration-500 md:h-[200px] lg:h-[220px] ${
                      isActive
                        ? "border-gold bg-surface-2 z-10 shadow-[0_24px_50px_-24px_var(--gold)]"
                        : "border-line bg-surface/70"
                    }`}
                  >
                    <span className="display text-muted text-lg">0{i + 1}</span>
                    <span>
                      <Icon
                        className={`h-6 w-6 transition-colors duration-500 ${isActive ? "text-gold" : "text-muted"}`}
                        strokeWidth={1.6}
                      />
                      <span
                        className={`mt-3 block text-[15px] leading-tight font-semibold transition-colors duration-500 ${
                          isActive ? "text-fg" : "text-muted"
                        }`}
                      >
                        {s.title}
                      </span>
                    </span>
                  </motion.button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* The line under the rack */}
        <div
          className="mt-10 flex min-h-[64px] flex-col gap-3 md:flex-row md:items-center md:gap-6"
          aria-live="polite"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={shown.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col gap-3 md:flex-row md:items-center md:gap-6"
            >
              <span className="eyebrow text-gold shrink-0 text-[11px]">
                0{active + 1} {shown.title}
              </span>
              <span className="bg-line hidden h-px w-12 shrink-0 md:block" aria-hidden="true" />
              <span className="display text-fg text-2xl md:text-[26px]">{shown.line}</span>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <ServicePanel service={open} onClose={closePanel} />
    </section>
  );
}

function ServicePanel({ service, onClose }: { service: Service | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!service) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [service, onClose]);

  function startProject() {
    if (!service) return;
    window.dispatchEvent(new CustomEvent(SELECT_SERVICE_EVENT, { detail: service.title }));
    onClose();
    requestAnimationFrame(() => scrollToId("contact"));
  }

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            aria-label="Close details"
            tabIndex={-1}
            onClick={onClose}
            className="bg-bg/70 absolute inset-0 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-panel-title"
            className="border-line bg-surface relative w-full max-w-lg rounded-t-[24px] border p-8 shadow-2xl md:rounded-[24px]"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="border-line text-muted hover:border-gold hover:text-gold absolute top-5 right-5 grid h-10 w-10 place-items-center rounded-full border"
            >
              <X className="h-5 w-5" />
            </button>
            <service.icon className="text-gold h-8 w-8" />
            <h3 id="service-panel-title" className="display text-fg mt-5 text-4xl">
              {service.title}
            </h3>
            <p className="text-muted mt-3">{service.line}</p>
            <ul className="mt-6 space-y-3">
              {service.details.map((d) => (
                <li key={d} className="text-fg flex gap-3">
                  <Check className="text-gold mt-1 h-4 w-4 shrink-0" />
                  {d}
                </li>
              ))}
            </ul>
            <Button onClick={startProject} className="mt-8 w-full" size="lg">
              Enquire about {service.title}
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
