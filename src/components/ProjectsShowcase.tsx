"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PROJECTS, type Project } from "@/data/projects";

function VisualProjectCard({
  project,
  index,
  reversed,
}: {
  project: Project;
  index: number;
  reversed: boolean;
}) {
  const numeral = String(index + 1).padStart(2, "0");
  const isN8n = project.slug === "pelitadesa-ai";
  const isSipas = project.slug === "sipas-malang";

  return (
    <div className="relative py-4">
      {/* Giant Outlined Background Numeral */}
      <span
        aria-hidden="true"
        className={`text-outline-mono pointer-events-none absolute top-0 z-0 select-none font-mono font-bold leading-none opacity-45 ${
          reversed ? "left-2 sm:left-6" : "right-2 sm:right-6"
        }`}
      >
        <span style={{ fontSize: "clamp(5.5rem, 15vw, 11.5rem)" }}>{numeral}</span>
      </span>

      <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-0">
        {/* Media Frame */}
        <div className={`lg:col-span-7 ${reversed ? "lg:order-2" : "lg:order-1"}`}>
          <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-xl">
            <div
              className={`relative aspect-[16/10] w-full overflow-hidden ${
                isN8n ? "bg-[#181818]" : isSipas ? "bg-[#f7faf8]" : ""
              }`}
            >
              {project.image && (
                <Image
                  src={project.image}
                  alt={project.imageAlt ?? project.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 760px"
                  quality={90}
                  className={
                    isN8n || isSipas ? "object-contain p-2" : "object-cover object-top"
                  }
                />
              )}
            </div>
          </div>
        </div>

        {/* Overlapping Frosted Info Card */}
        <div
          className={`relative z-20 lg:col-span-5 ${
            reversed ? "lg:order-1 lg:-mr-10" : "lg:order-2 lg:-ml-10"
          }`}
        >
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/92 p-6 shadow-2xl backdrop-blur-xl transition-colors hover:border-[var(--fg)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
              <span>
                {numeral} · {project.category} · {project.role}
              </span>
              <span>{project.period}</span>
            </div>

            <h3 className="font-editorial mt-3 text-2xl font-medium tracking-tight text-[var(--fg)]">
              {project.title}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--fg-muted)]">
              {project.summary}
            </p>

            <ul className="mt-4 space-y-1.5 border-t border-[var(--border)] pt-3.5 text-xs leading-relaxed text-[var(--fg-muted)]">
              {project.highlights.slice(0, 2).map((point) => (
                <li key={point} className="flex gap-2">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-subtle)]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4 font-mono text-xs">
              <Link
                href={`/projects/${project.slug}`}
                className="font-medium text-[var(--fg)] transition-transform hover:translate-x-1"
              >
                Read case study →
              </Link>
              <div className="flex items-center gap-4">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] underline underline-offset-4 transition-colors hover:text-[var(--fg)]"
                  >
                    GitHub ↗
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--fg-muted)] underline underline-offset-4 transition-colors hover:text-[var(--fg)]"
                  >
                    Live Site ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PlainProjectCard({ project, index }: { project: Project; index: number }) {
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] sm:p-8"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="max-w-[68ch]">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
            <span>{numeral}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.role}</span>
            <span>·</span>
            <span>{project.period}</span>
          </div>

          <h3 className="font-editorial mt-2 text-2xl font-medium tracking-tight text-[var(--fg)]">
            {project.title}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-[var(--fg-muted)]">{project.summary}</p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
          <span className="font-mono text-xs font-medium text-[var(--fg)] transition-transform group-hover:translate-x-1">
            Read details →
          </span>
        </div>
      </div>
    </Link>
  );
}

export function ProjectsShowcase() {
  const [showAll, setShowAll] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const initialProjects = PROJECTS.slice(0, 2);
  const extraProjects = PROJECTS.slice(2);

  return (
    <section id="projects" className="scroll-mt-24 border-t border-[var(--border)] py-20 md:py-28">
      <div className="flex flex-col gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="display-section-title text-[var(--fg)]">Projects</h2>
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
          ({String(PROJECTS.length).padStart(2, "0")}) Selected
        </p>
      </div>

      {/* Initial 2 Projects (Non-Scroll Alternating Showcase) */}
      <div className="mt-12 space-y-14">
        {initialProjects.map((project, index) =>
          project.image ? (
            <VisualProjectCard
              key={project.slug}
              project={project}
              index={index}
              reversed={index % 2 === 1}
            />
          ) : (
            <PlainProjectCard key={project.slug} project={project} index={index} />
          ),
        )}
      </div>

      {/* Slow-Expand Remaining Projects */}
      <AnimatePresence initial={false}>
        {showAll && extraProjects.length > 0 && (
          <motion.div
            key="extra-projects"
            initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{
              height: {
                duration: shouldReduceMotion ? 0 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              },
              opacity: {
                duration: shouldReduceMotion ? 0 : 0.6,
                ease: "easeOut",
              },
            }}
            className="overflow-hidden"
          >
            <div className="space-y-14 pb-2 pt-14">
              {extraProjects.map((project, idx) => {
                const actualIndex = idx + 2;
                return (
                  <motion.div
                    key={project.slug}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.65,
                      delay: shouldReduceMotion ? 0 : 0.14 + idx * 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {project.image ? (
                      <VisualProjectCard
                        project={project}
                        index={actualIndex}
                        reversed={actualIndex % 2 === 1}
                      />
                    ) : (
                      <PlainProjectCard project={project} index={actualIndex} />
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {PROJECTS.length > 2 && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
          >
            {showAll
              ? "Show fewer projects"
              : `View all projects (${PROJECTS.length})`}
          </button>
        </div>
      )}
    </section>
  );
}
