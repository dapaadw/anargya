"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import Link from "next/link";
import { type MouseEvent as ReactMouseEvent, useMemo, useRef, useState } from "react";
import { SkillIcon } from "@/components/SkillIcon";
import { SKILL_CARDS, type SkillCardItem } from "@/data/profile";
import { PROJECTS, type ProjectSlug } from "@/data/projects";

const PROJECT_LABELS: Record<ProjectSlug, string> = {
  "bem-fh-unand": "BEM FH UNAND",
  "sipas-malang": "SIPAS-Malang",
  "pelitadesa-ai": "PelitaDesa AI",
  "debian-homelab": "Debian Homelab",
};

interface SpaceNode {
  x: number;
  y: number;
  ampX: number;
  ampY: number;
  dur: number;
  delay: number;
}

const SPACE_HOME: SpaceNode[] = [
  { x: 13, y: 16, ampX: 6, ampY: 8, dur: 6.8, delay: 0.0 },
  { x: 37, y: 14, ampX: 7, ampY: 6, dur: 7.4, delay: 0.5 },
  { x: 63, y: 17, ampX: 6, ampY: 7, dur: 6.5, delay: 1.1 },
  { x: 86, y: 14, ampX: 5, ampY: 8, dur: 7.8, delay: 0.3 },
  { x: 21, y: 38, ampX: 8, ampY: 6, dur: 7.1, delay: 0.8 },
  { x: 47, y: 36, ampX: 6, ampY: 8, dur: 6.4, delay: 1.4 },
  { x: 71, y: 45, ampX: 7, ampY: 7, dur: 7.6, delay: 0.2 },
  { x: 89, y: 31, ampX: 5, ampY: 6, dur: 6.9, delay: 0.9 },
  { x: 12, y: 63, ampX: 6, ampY: 7, dur: 7.5, delay: 1.2 },
  { x: 36, y: 60, ampX: 7, ampY: 6, dur: 6.6, delay: 0.4 },
  { x: 60, y: 64, ampX: 6, ampY: 8, dur: 7.2, delay: 1.0 },
  { x: 83, y: 61, ampX: 7, ampY: 6, dur: 6.7, delay: 0.6 },
  { x: 20, y: 85, ampX: 7, ampY: 5, dur: 7.9, delay: 0.1 },
  { x: 44, y: 83, ampX: 6, ampY: 6, dur: 6.3, delay: 0.7 },
  { x: 68, y: 86, ampX: 8, ampY: 5, dur: 7.3, delay: 1.3 },
  { x: 88, y: 84, ampX: 5, ampY: 6, dur: 6.8, delay: 0.5 },
];

const STARFIELD = [
  { x: 6, y: 12, size: 1.5, opacity: 0.28 },
  { x: 14, y: 27, size: 2, opacity: 0.4 },
  { x: 22, y: 8, size: 1, opacity: 0.22 },
  { x: 29, y: 48, size: 1.5, opacity: 0.3 },
  { x: 34, y: 22, size: 1, opacity: 0.25 },
  { x: 41, y: 74, size: 2, opacity: 0.35 },
  { x: 48, y: 15, size: 1.5, opacity: 0.28 },
  { x: 54, y: 52, size: 1, opacity: 0.2 },
  { x: 59, y: 88, size: 1.5, opacity: 0.32 },
  { x: 65, y: 28, size: 2, opacity: 0.38 },
  { x: 72, y: 10, size: 1, opacity: 0.25 },
  { x: 78, y: 68, size: 1.5, opacity: 0.3 },
  { x: 84, y: 24, size: 1, opacity: 0.24 },
  { x: 91, y: 46, size: 2, opacity: 0.36 },
  { x: 95, y: 79, size: 1.5, opacity: 0.28 },
  { x: 9, y: 78, size: 2, opacity: 0.34 },
  { x: 17, y: 52, size: 1, opacity: 0.2 },
  { x: 26, y: 90, size: 1.5, opacity: 0.26 },
  { x: 38, y: 64, size: 1, opacity: 0.22 },
  { x: 45, y: 42, size: 1.5, opacity: 0.24 },
  { x: 52, y: 78, size: 2, opacity: 0.35 },
  { x: 61, y: 44, size: 1, opacity: 0.2 },
  { x: 69, y: 74, size: 1.5, opacity: 0.28 },
  { x: 76, y: 50, size: 1, opacity: 0.22 },
  { x: 81, y: 14, size: 1.5, opacity: 0.3 },
  { x: 88, y: 68, size: 1, opacity: 0.24 },
  { x: 93, y: 18, size: 1.5, opacity: 0.32 },
  { x: 4, y: 44, size: 1.5, opacity: 0.3 },
  { x: 31, y: 76, size: 2, opacity: 0.33 },
  { x: 56, y: 24, size: 1, opacity: 0.26 },
  { x: 74, y: 92, size: 1.5, opacity: 0.28 },
  { x: 11, y: 92, size: 1, opacity: 0.22 },
] as const;

function pushOutward(home: SpaceNode, minRadius: number): { x: number; y: number } {
  const dx = home.x - 50;
  const dy = home.y - 50;
  const dist = Math.hypot(dx, dy) || 1;
  const nx = dx / dist;
  const ny = dy / dist;
  const targetDist = Math.max(dist + 12, minRadius);
  return {
    x: Math.min(91, Math.max(9, 50 + nx * targetDist)),
    y: Math.min(90, Math.max(10, 50 + ny * targetDist * 0.85)),
  };
}

interface ComputedSkillPosition {
  x: number;
  y: number;
  scale: number;
  opacity: number;
  highlighted: boolean;
  dimmed: boolean;
  zIndex: number;
}

export function SkillsShowcase() {
  const [selectedProject, setSelectedProject] = useState<ProjectSlug | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, { stiffness: 90, damping: 24 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 90, damping: 24 });

  const activeSkillName = hoveredSkill ?? selectedSkill;
  const activeSkillObj = activeSkillName
    ? SKILL_CARDS.find((s) => s.name === activeSkillName) ?? null
    : null;
  const selectedProjectObj = selectedProject
    ? PROJECTS.find((p) => p.slug === selectedProject) ?? null
    : null;

  const matchingIndices = useMemo(() => {
    if (!selectedProject) return [];
    return SKILL_CARDS.reduce<number[]>((acc, skill, idx) => {
      if (skill.projects?.includes(selectedProject)) acc.push(idx);
      return acc;
    }, []);
  }, [selectedProject]);

  const skillLayouts = useMemo<ComputedSkillPosition[]>(() => {
    return SKILL_CARDS.map((skill, idx) => {
      const home = SPACE_HOME[idx] ?? { x: 50, y: 50, ampX: 6, ampY: 6, dur: 7, delay: 0 };

      if (selectedProject) {
        const matchRank = matchingIndices.indexOf(idx);
        const isMatch = matchRank !== -1;

        if (isMatch) {
          const totalMatches = matchingIndices.length;
          let x = 50;
          let y = 50;
          if (totalMatches === 1) {
            x = 50;
            y = 50;
          } else if (totalMatches === 2) {
            x = matchRank === 0 ? 27 : 73;
            y = 50;
          } else {
            const angle = -Math.PI / 2 + (matchRank / totalMatches) * Math.PI * 2;
            const rx = totalMatches >= 5 ? 26 : 23;
            const ry = totalMatches >= 5 ? 31 : 27;
            x = 50 + Math.cos(angle) * rx;
            y = 50 + Math.sin(angle) * ry;
          }
          const isSkillFocused = activeSkillName === skill.name;
          return {
            x,
            y,
            scale: isSkillFocused ? 1.12 : 1.06,
            opacity: 1,
            highlighted: true,
            dimmed: false,
            zIndex: isSkillFocused ? 30 : 20,
          };
        }

        const outer = pushOutward(home, 42);
        return {
          x: outer.x,
          y: outer.y,
          scale: 0.86,
          opacity: 0.22,
          highlighted: false,
          dimmed: true,
          zIndex: 5,
        };
      }

      if (selectedSkill) {
        if (skill.name === selectedSkill) {
          return {
            x: 50,
            y: 50,
            scale: 1.12,
            opacity: 1,
            highlighted: true,
            dimmed: false,
            zIndex: 30,
          };
        }

        const outer = pushOutward(home, 36);
        return {
          x: outer.x,
          y: outer.y,
          scale: 0.9,
          opacity: 0.3,
          highlighted: false,
          dimmed: true,
          zIndex: 5,
        };
      }

      const isHovered = hoveredSkill === skill.name;
      return {
        x: home.x,
        y: home.y,
        scale: isHovered ? 1.07 : 1,
        opacity: 1,
        highlighted: isHovered,
        dimmed: false,
        zIndex: isHovered ? 25 : 10,
      };
    });
  }, [selectedProject, selectedSkill, hoveredSkill, activeSkillName, matchingIndices]);

  function handleSelectProject(slug: ProjectSlug | null) {
    const next = slug === selectedProject ? null : slug;
    setSelectedProject(next);
    if (next && selectedSkill) {
      const match = SKILL_CARDS.find((s) => s.name === selectedSkill);
      if (!match?.projects?.includes(next)) {
        setSelectedSkill(null);
      }
    }
  }

  function handleStageMouseMove(e: ReactMouseEvent<HTMLDivElement>) {
    if (shouldReduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawParallaxX.set(nx * -28);
    rawParallaxY.set(ny * -20);
  }

  function handleStageMouseLeave() {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  }

  function renderSkillBadge(skill: SkillCardItem, highlighted: boolean) {
    const hasProjects = Boolean(skill.projects && skill.projects.length > 0);
    return (
      <>
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[10px] font-medium transition-colors ${
            highlighted
              ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
              : "border-[var(--border)] bg-[var(--bg)] text-[var(--fg)]"
          }`}
          aria-hidden="true"
        >
          <SkillIcon name={skill.name} className="h-3.5 w-3.5" />
        </span>
        <span className="whitespace-nowrap text-xs font-semibold tracking-tight text-[var(--fg)] sm:text-[13px]">
          {skill.name}
        </span>
        {hasProjects && (
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
              highlighted ? "bg-[var(--fg)]" : "bg-[var(--fg-subtle)]"
            }`}
          />
        )}
      </>
    );
  }

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-t border-[var(--border)] py-20 md:py-28"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="display-section-title text-[var(--fg)]">Skills</h2>
          <p className="mt-3 font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
            ({SKILL_CARDS.length}) Core Technologies
          </p>
        </div>
      </div>

      {/* Project Filter Chips */}
      <div
        role="group"
        aria-label="Filter skills by project"
        className="mt-8 flex flex-wrap items-center gap-2"
      >
        <button
          type="button"
          onClick={() => {
            setSelectedProject(null);
            setSelectedSkill(null);
          }}
          aria-pressed={selectedProject === null && selectedSkill === null}
          className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
            selectedProject === null
              ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
          }`}
        >
          All Skills
        </button>

        {PROJECTS.map((project) => {
          const isSelected = selectedProject === project.slug;
          return (
            <button
              key={project.slug}
              type="button"
              onClick={() => handleSelectProject(project.slug)}
              aria-pressed={isSelected}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                isSelected
                  ? "border-[var(--fg)] bg-[var(--fg)] text-[var(--bg)]"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
            >
              {PROJECT_LABELS[project.slug]}
            </button>
          );
        })}
      </div>

      {/* Desktop Zero-Gravity Floating Space Constellation */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        onClick={() => {
          setSelectedProject(null);
          setSelectedSkill(null);
        }}
        className="relative mt-6 hidden h-[460px] w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)]/45 md:block"
      >
        {/* Subtle Parallax Starfield */}
        <motion.div
          aria-hidden="true"
          style={shouldReduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
          className="pointer-events-none absolute -inset-6"
        >
          {STARFIELD.map((star, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[var(--fg)]"
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
              }}
            />
          ))}
        </motion.div>

        {/* Orbital Radar Rings & Constellation Lines */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <ellipse
            cx="50"
            cy="50"
            rx="26"
            ry="31"
            fill="none"
            stroke="var(--border)"
            strokeDasharray="1.5 2.5"
            vectorEffect="non-scaling-stroke"
            opacity="0.55"
          />
          <ellipse
            cx="50"
            cy="50"
            rx="41"
            ry="44"
            fill="none"
            stroke="var(--border)"
            vectorEffect="non-scaling-stroke"
            opacity="0.35"
          />

          <AnimatePresence>
            {selectedProject && matchingIndices.length > 0 && (
              <motion.g
                key={`${selectedProject}-lines`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: shouldReduceMotion ? 0.01 : 0.35 }}
              >
                {matchingIndices.map((idx, posRank) => {
                  const pt = skillLayouts[idx];
                  const nextIdx =
                    matchingIndices[(posRank + 1) % matchingIndices.length];
                  const nextPt = skillLayouts[nextIdx];
                  return (
                    <g key={idx}>
                      <line
                        x1="50"
                        y1="50"
                        x2={pt.x}
                        y2={pt.y}
                        stroke="var(--border-strong)"
                        strokeWidth="1.2"
                        vectorEffect="non-scaling-stroke"
                        opacity="0.85"
                      />
                      {matchingIndices.length >= 3 && (
                        <line
                          x1={pt.x}
                          y1={pt.y}
                          x2={nextPt.x}
                          y2={nextPt.y}
                          stroke="var(--border)"
                          strokeWidth="1"
                          vectorEffect="non-scaling-stroke"
                          opacity="0.6"
                        />
                      )}
                    </g>
                  );
                })}
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {/* Center Project Core Hub */}
        <AnimatePresence>
          {selectedProject && selectedProjectObj && (
            <motion.div
              key={`${selectedProject}-hub`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.82 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.3 }}
              className="absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
              onClick={(e) => e.stopPropagation()}
            >
              <Link
                href={`/projects/${selectedProject}`}
                className="flex flex-col items-center rounded-2xl border border-[var(--fg)] bg-[var(--bg)]/95 px-5 py-2.5 text-center shadow-[0_6px_24px_rgba(17,17,17,0.12)] backdrop-blur-md transition-transform hover:scale-105 dark:shadow-[0_0_32px_rgba(255,255,255,0.14)]"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)]">
                  {matchingIndices.length} Skills · Case Study ↗
                </span>
                <span className="mt-0.5 whitespace-nowrap text-xs font-semibold tracking-tight text-[var(--fg)]">
                  {PROJECT_LABELS[selectedProject]}
                </span>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Skill Pills */}
        {SKILL_CARDS.map((skill, idx) => {
          const layout = skillLayouts[idx];
          const home = SPACE_HOME[idx] ?? {
            x: 50,
            y: 50,
            ampX: 6,
            ampY: 6,
            dur: 7,
            delay: 0,
          };
          const driftFactor = layout.highlighted ? 0.28 : 1;
          const dx = home.ampX * driftFactor;
          const dy = home.ampY * driftFactor;

          return (
            <motion.div
              key={skill.name}
              initial={false}
              animate={{
                left: `${layout.x}%`,
                top: `${layout.y}%`,
                scale: layout.scale,
                opacity: layout.opacity,
              }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 115, damping: 20, mass: 0.9 }
              }
              style={{ zIndex: layout.zIndex }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                animate={
                  shouldReduceMotion
                    ? undefined
                    : {
                        x: [-dx, dx, -dx],
                        y: [-dy, dy, -dy],
                      }
                }
                transition={
                  shouldReduceMotion
                    ? undefined
                    : {
                        duration: home.dur,
                        delay: home.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }
                }
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredSkill(skill.name)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedSkill((prev) =>
                      prev === skill.name ? null : skill.name,
                    );
                  }}
                  aria-pressed={selectedSkill === skill.name}
                  className={`flex items-center gap-2.5 rounded-full border px-3.5 py-2 backdrop-blur-md transition-colors duration-200 ${
                    layout.highlighted
                      ? "border-[var(--fg)] bg-[var(--surface-hover)] shadow-[0_4px_20px_rgba(17,17,17,0.12)] dark:shadow-[0_0_24px_rgba(255,255,255,0.16)]"
                      : "border-[var(--border-strong)] bg-[var(--surface)]/90 hover:border-[var(--fg)] hover:bg-[var(--surface-hover)]"
                  }`}
                >
                  {renderSkillBadge(skill, layout.highlighted)}
                </button>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile Compact Grid Fallback */}
      <div className="mt-6 grid grid-cols-2 gap-3 md:hidden">
        {SKILL_CARDS.map((skill) => {
          const matchesProject = selectedProject
            ? Boolean(skill.projects?.includes(selectedProject))
            : true;
          const isActiveSkill = activeSkillName === skill.name;
          const highlighted = isActiveSkill || Boolean(selectedProject && matchesProject);

          return (
            <button
              key={skill.name}
              type="button"
              onClick={() =>
                setSelectedSkill((prev) => (prev === skill.name ? null : skill.name))
              }
              aria-pressed={selectedSkill === skill.name}
              className={`flex items-center gap-2.5 rounded-xl border p-3.5 text-left transition-all duration-200 ${
                highlighted
                  ? "border-[var(--fg)] bg-[var(--surface-hover)] opacity-100"
                  : selectedProject && !matchesProject
                    ? "border-[var(--border)] bg-[var(--surface)] opacity-30"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
              }`}
            >
              {renderSkillBadge(skill, highlighted)}
            </button>
          );
        })}
      </div>

      {/* Interactive Project-Link Detail Bar (reserved height prevents layout shift) */}
      <div aria-live="polite" className="mt-5 min-h-[60px]">
        <AnimatePresence mode="wait">
          {(activeSkillObj || selectedProjectObj) && (
            <motion.div
              key={activeSkillObj ? `skill-${activeSkillObj.name}` : `proj-${selectedProjectObj?.slug}`}
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.2, ease: "easeOut" }}
              className="flex min-h-[56px] flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5"
            >
              {activeSkillObj ? (
                <>
                  <div className="flex flex-wrap items-center gap-2.5 text-sm">
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--fg)]">
                      {activeSkillObj.name}
                    </span>
                    {activeSkillObj.usageNote && (
                      <span className="text-xs text-[var(--fg-muted)]">
                        · {activeSkillObj.usageNote}
                      </span>
                    )}
                  </div>

                  {activeSkillObj.projects && activeSkillObj.projects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-subtle)]">
                        Used in:
                      </span>
                      {activeSkillObj.projects.map((slug) => (
                        <Link
                          key={slug}
                          href={`/projects/${slug}`}
                          className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                        >
                          {PROJECT_LABELS[slug]} →
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : selectedProjectObj ? (
                <>
                  <p className="font-mono text-xs text-[var(--fg-muted)]">
                    Showing <span className="text-[var(--fg)]">{matchingIndices.length}</span>{" "}
                    skills used in{" "}
                    <span className="text-[var(--fg)]">
                      {PROJECT_LABELS[selectedProjectObj.slug]}
                    </span>
                  </p>
                  <Link
                    href={`/projects/${selectedProjectObj.slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 font-mono text-[11px] text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)]"
                  >
                    View case study →
                  </Link>
                </>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
