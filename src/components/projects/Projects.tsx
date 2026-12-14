"use client";

import { useRef } from "react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { gsap, useGSAP, initReveals, prefersReducedMotion } from "@/lib/gsap";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import type { Project } from "@/types";

function ProjectCover({ project, flip }: { project: Project; flip: boolean }) {
  const hue = project.coverHue;
  return (
    <div
      className="project-cover group relative aspect-[4/3] overflow-hidden bg-charcoal"
      style={{
        background: `radial-gradient(circle at ${flip ? "78%" : "22%"} 25%, hsl(${hue} 90% 55% / 0.5), transparent 55%), radial-gradient(circle at ${flip ? "18%" : "82%"} 85%, hsl(${(hue + 60) % 360} 85% 50% / 0.35), transparent 55%), linear-gradient(150deg, #17171a, #0c0c0e)`,
      }}
      aria-label={`${project.index} — ${project.category.en}`}
      role="img"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 47px, rgba(244,241,234,0.5) 48px), repeating-linear-gradient(90deg, transparent, transparent 47px, rgba(244,241,234,0.5) 48px)",
        }}
      />
      <span
        aria-hidden="true"
        className="text-outline absolute bottom-2 right-5 select-none font-display text-[7rem] font-bold leading-none opacity-60 md:text-[10rem]"
      >
        {project.index}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/25 backdrop-blur-[1px] transition-transform duration-700 ease-out group-hover:scale-125"
      />
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLanguage();
  const linkCls =
    "inline-flex items-center gap-2 rounded-full border border-bone/25 px-5 py-2.5 text-sm font-medium transition-colors hover:border-accent hover:text-accent";
  const disabledCls =
    "inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-bone/20 px-5 py-2.5 text-sm text-muted";

  return (
    <div className="mt-7 flex flex-wrap gap-3">
      {project.demoUrl ? (
        <a href={project.demoUrl} className={linkCls}>
          {t.work.liveDemo}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <span className={disabledCls} aria-label={`${t.work.liveDemo}: ${t.work.unavailable}`}>
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          {t.work.liveDemo} · {t.work.unavailable}
        </span>
      )}
      {project.repoUrl ? (
        <a href={project.repoUrl} target="_blank" rel="noreferrer" className={linkCls}>
          <Github className="h-4 w-4" aria-hidden="true" />
          {t.work.repository}
        </a>
      ) : (
        <span className={disabledCls} aria-label={`${t.work.repository}: ${t.work.unavailable}`}>
          <Github className="h-4 w-4" aria-hidden="true" />
          {t.work.repository} · {t.work.unavailable}
        </span>
      )}
    </div>
  );
}

export function Projects() {
  const { t, L } = useLanguage();
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initReveals(scope.current!);
      if (prefersReducedMotion()) return;
      gsap.utils.toArray<HTMLElement>(".project-cover").forEach((cover) => {
        gsap.fromTo(
          cover,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.25,
            ease: "power4.inOut",
            scrollTrigger: { trigger: cover, start: "top 85%", once: true },
          }
        );
      });
    },
    { scope }
  );

  return (
    <section id="work" ref={scope} className="scroll-mt-24 px-5 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <SectionHeading index="03" label={t.work.label} heading={t.work.heading} note={t.work.note} />

        <div className="flex flex-col gap-28 md:gap-36">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            return (
              <article
                key={project.id}
                className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
                  <ProjectCover project={project} flip={flip} />
                </div>
                <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
                  <div data-reveal>
                    <p className="flex flex-wrap items-center gap-3 text-[0.72rem] font-medium uppercase tracking-[0.28em] text-muted">
                      <span className="text-accent">({project.index})</span>
                      <span>{L(project.category)}</span>
                      <span aria-hidden="true">—</span>
                      <span>{project.year}</span>
                    </p>
                    <h3 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl">
                      {L(project.title)}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted">{L(project.description)}</p>

                    <dl className="mt-6 flex flex-col gap-2 text-sm">
                      <div className="flex gap-3">
                        <dt className="w-20 shrink-0 uppercase tracking-widest text-muted">{t.work.role}</dt>
                        <dd className="text-bone/90">{L(project.role)}</dd>
                      </div>
                    </dl>

                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {project.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-surface px-3.5 py-1 text-xs font-medium text-bone/85"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    <span
                      className={`mt-6 inline-block px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${
                        project.kind === "conceptual"
                          ? "bg-accent text-ink"
                          : "border border-dashed border-bone/35 text-muted"
                      }`}
                    >
                      {project.kind === "conceptual" ? t.work.conceptualBadge : t.work.placeholderBadge}
                    </span>

                    <ProjectLinks project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
