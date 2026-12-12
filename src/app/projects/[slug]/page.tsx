import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { getNextProject, getProject, projects } from "@/data/projects";
import { LayeredBuild } from "@/components/motion/LayeredBuild";
import { Reveal } from "@/components/motion/Reveal";
import { SplitTextReveal } from "@/components/motion/SplitTextReveal";
import { Button } from "@/components/ui/Button";
import { Laptop } from "@/components/ui/DeviceMockup";
import { ProjectDesktopScreen } from "@/components/projects/ProjectScreens";
import { StatusPill } from "@/components/ui/StatusPill";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    openGraph: { title: project.name, description: project.description },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = getNextProject(slug);
  const p = project.palette;

  const vars = {
    "--project-bg-dark": p.bg.dark,
    "--project-bg-light": p.bg.light,
    "--project-accent": p.accent,
    "--project-on-accent": p.onAccent,
    "--project-glow": p.glow,
    "--project-accent-text-light": p.accentTextLight,
  } as CSSProperties;

  // Until real screenshots are added, the gallery shows the drawn screen once
  const gallery = project.screenshots.desktop.length ? project.screenshots.desktop : [undefined];

  return (
    <article className="project-theme bg-project-bg" style={vars}>
      {/* Header */}
      <header className="relative overflow-hidden pt-36 pb-10 md:pt-44">
        <div className="container-site relative">
          <Link
            href="/#work"
            className="eyebrow text-muted hover:text-project-text inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> All work
          </Link>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <StatusPill status={project.status} />
            <span className="eyebrow text-muted">{p.name}</span>
          </div>
          <SplitTextReveal
            as="h1"
            trigger="load"
            className="display text-fg mt-6 max-w-5xl text-[48px] md:text-[96px]"
          >
            {project.name}
          </SplitTextReveal>
          <Reveal>
            <p className="text-muted mt-6 max-w-2xl text-xl">{project.description}</p>
            {project.liveUrl && (
              <Button href={project.liveUrl} variant="project" className="mt-8">
                Visit live site <ArrowUpRight className="h-4 w-4" />
              </Button>
            )}
          </Reveal>
        </div>
      </header>

      <LayeredBuild project={project} />

      {/* Problem and solution */}
      <section className="section-pad">
        <div className="container-site grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-project-text">The problem</p>
            <p className="display text-fg mt-4 text-3xl md:text-4xl">{project.problem}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-project-text">What we built</p>
            <p className="display text-fg mt-4 text-3xl md:text-4xl">{project.solution}</p>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section className="pb-24 md:pb-36">
        <div className="container-site">
          <SplitTextReveal className="display text-fg text-4xl md:text-6xl">
            Main features
          </SplitTextReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {project.features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.08}>
                <div className="rounded-card border-fg/10 bg-surface/70 h-full border p-6">
                  <span className="bg-project-accent text-project-on-accent grid h-10 w-10 place-items-center rounded-full">
                    <Check className="h-5 w-5" />
                  </span>
                  <h3 className="text-fg mt-5 text-xl font-semibold">{f.title}</h3>
                  <p className="text-muted mt-2">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshots */}
      <section className="pb-24 md:pb-36">
        <div className="container-site">
          <p className="eyebrow text-project-text">Screens</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {gallery.map((src, i) => (
              <Reveal key={i} delay={i * 0.06} className={i === 0 ? "md:col-span-2" : ""}>
                {src ? (
                  <Laptop
                    src={src}
                    alt={`${project.name} screen ${i + 1}`}
                    sizes="(min-width: 1280px) 1200px, 95vw"
                  />
                ) : (
                  <div className="rounded-card border-fg/10 @container aspect-[16/9.1] overflow-hidden border">
                    <ProjectDesktopScreen slug={project.slug} />
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="border-fg/10 border-t">
        <Link href={`/projects/${next.slug}`} className="group block py-20 md:py-28">
          <div className="container-site flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-muted">Next project</p>
              <p className="display text-fg group-hover:text-gold mt-3 text-5xl transition-colors md:text-8xl">
                {next.name}
              </p>
            </div>
            <span className="bg-gold text-on-gold grid h-16 w-16 shrink-0 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-45 md:h-24 md:w-24">
              <ArrowUpRight className="h-7 w-7 md:h-10 md:w-10" />
            </span>
          </div>
        </Link>
      </section>
    </article>
  );
}
