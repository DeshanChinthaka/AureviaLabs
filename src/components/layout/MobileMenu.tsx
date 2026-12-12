"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { getLenis } from "@/lib/lenis";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "./ThemeToggle";

/** Full screen menu for phones. */
export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="bg-bg/97 fixed inset-0 z-40 flex flex-col px-6 pt-28 pb-10 backdrop-blur-xl md:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="glow-gold pointer-events-none absolute top-10 -right-20 h-72 w-72" />
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {site.nav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <Link
                  ref={i === 0 ? firstLink : undefined}
                  href={item.href}
                  onClick={onClose}
                  className="display text-fg hover:text-gold flex items-baseline gap-4 py-2 text-5xl"
                >
                  <span className="eyebrow text-gold">0{i + 1}</span>
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>
          <div className="mt-auto flex items-center justify-between gap-4">
            <Button href="/#contact" onClick={onClose} size="lg">
              Start a project
            </Button>
            <ThemeToggle />
          </div>
          <p className="text-muted mt-6 text-sm">{site.email}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
