"use client";

import { useRef } from "react";
import type { Project } from "@/data/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { Laptop, Phone } from "@/components/ui/DeviceMockup";
import { ProjectDesktopScreen, ProjectMobileScreen } from "@/components/projects/ProjectScreens";

/**
 * Layered build up for project pages: the laptop slides in first, then the phone,
 * then the floating feature cards, one layer per scroll step.
 */
export function LayeredBuild({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");

  useGSAP(
    () => {
      if (reduced) return;
      const layers = {
        laptop: "[data-layer='laptop']",
        phone: "[data-layer='phone']",
        cards: gsap.utils.toArray<HTMLElement>("[data-layer='card']"),
      };

      if (!desktop) {
        // Phones and tablets: simple reveals, never block scrolling
        [layers.laptop, layers.phone, ...layers.cards].forEach((el) =>
          gsap.from(el, {
            y: 50,
            autoAlpha: 0,
            duration: 0.9,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          }),
        );
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: "power3.out", duration: 1 },
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "+=160%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
        },
      });
      tl.from(layers.laptop, { y: 160, autoAlpha: 0, scale: 0.92 })
        .from(layers.phone, { x: 160, autoAlpha: 0, rotate: 6 }, "+=0.1")
        .from(layers.cards, { y: 60, autoAlpha: 0, stagger: 0.35 }, "+=0.1")
        .to({}, { duration: 0.4 });
    },
    { dependencies: [reduced, desktop], scope: ref, revertOnUpdate: true },
  );

  const shots = project.screenshots;
  const positions = [
    "lg:left-0 lg:top-[8%]",
    "lg:right-0 lg:top-[38%]",
    "lg:left-[6%] lg:bottom-[2%]",
  ];

  return (
    <div ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden py-16">
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[100px]"
        style={{ background: "radial-gradient(closest-side, var(--project-glow), transparent)" }}
      />
      <div className="container-site relative">
        <div className="relative mx-auto max-w-[860px] lg:px-24">
          <div data-layer="laptop">
            <Laptop
              src={shots.desktop[0]}
              screen={<ProjectDesktopScreen slug={project.slug} />}
              alt={`${project.name} dashboard`}
              label={project.name}
              priority
            />
          </div>
          <div data-layer="phone" className="absolute right-0 -bottom-8 w-[24%] lg:right-16">
            <Phone
              src={shots.mobile}
              screen={<ProjectMobileScreen slug={project.slug} />}
              alt={`${project.name} on a phone`}
              label={project.name.split(" ")[0]}
            />
          </div>
        </div>
        <ul className="mt-16 grid gap-4 sm:grid-cols-3 lg:mt-0">
          {project.features.map((f, i) => (
            <li
              key={f.title}
              data-layer="card"
              className={`rounded-card border-fg/10 bg-surface/85 border p-5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)] backdrop-blur-md lg:absolute lg:w-[260px] ${positions[i % positions.length]}`}
            >
              <p className="eyebrow text-project-text">Feature 0{i + 1}</p>
              <p className="text-fg mt-2 font-semibold">{f.title}</p>
              <p className="text-muted mt-1 text-sm">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
