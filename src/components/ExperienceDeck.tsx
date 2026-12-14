"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { EXPERIENCE, type ExperienceItem } from "@/data/profile";

const CARD_SURFACE_CLASS =
  "relative overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 shadow-[0_-12px_40px_-16px_rgb(0_0_0/0.35),0_24px_48px_-24px_rgb(0_0_0/0.45)] sm:p-7";

function ExperienceCardBody({
  entry,
  index,
}: {
  entry: ExperienceItem;
  index: number;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
        <span>
          {String(index + 1).padStart(2, "0")} · {entry.organization}
        </span>
        <span>{entry.period}</span>
      </div>

      <h3 className="font-editorial mt-2.5 text-2xl font-medium tracking-tight text-[var(--fg)] sm:text-[1.7rem]">
        {entry.role}
      </h3>

      <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">{entry.location}</p>

      <ul className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
        {entry.highlights.map((bullet) => (
          <li key={bullet} className="flex gap-2.5">
            <span className="mt-0.5 text-[var(--fg-subtle)]" aria-hidden="true">
              ✦
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

export function ExperienceDeck() {
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const progress = useSpring(rawProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.3,
  });

  // Phase 1 (0.00 -> 0.18): Stacked first (Card 02 tucked behind Card 01, peeking 24px)
  // Phase 2 (0.18 -> 0.78): Opens smoothly downward as user scrolls toward Skills
  // Phase 3 (0.78 -> 1.00): Holds open, then unpins into Skills
  const card2Y = useTransform(progress, [0, 0.18, 0.78], ["-100%", "-100%", "0%"]);
  const card2Scale = useTransform(progress, [0, 0.18, 0.78], [0.95, 0.95, 1]);
  const card2RotateX = useTransform(progress, [0, 0.18, 0.78], [-3, -3, 0]);
  const card2ShadeOpacity = useTransform(progress, [0, 0.18, 0.78], [0.38, 0.38, 0]);

  return (
    <section
      ref={trackRef}
      id="experience"
      className="relative scroll-mt-24 border-t border-[var(--border)] lg:h-[185vh]"
    >
      <div className="py-20 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display-section-title text-[var(--fg)]">Experience</h2>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
            ({String(EXPERIENCE.length).padStart(2, "0")}) Roles
          </p>
        </div>

        <div className="mx-auto mt-10 w-full max-w-[920px]">
          {shouldReduceMotion ? (
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((entry, idx) => (
                <div key={entry.role} className={CARD_SURFACE_CLASS}>
                  <ExperienceCardBody entry={entry} index={idx} />
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Mobile static open cards */}
              <div className="flex flex-col gap-6 lg:hidden">
                {EXPERIENCE.map((entry, idx) => (
                  <div key={entry.role} className={CARD_SURFACE_CLASS}>
                    <ExperienceCardBody entry={entry} index={idx} />
                  </div>
                ))}
              </div>

              {/* Desktop stack-first, scroll-to-open deck */}
              <div
                className="hidden lg:flex lg:flex-col lg:gap-6"
                style={{ perspective: "1200px" }}
              >
                <div className={`z-20 ${CARD_SURFACE_CLASS}`}>
                  <ExperienceCardBody entry={EXPERIENCE[0]} index={0} />
                </div>

                <motion.div
                  style={{
                    y: card2Y,
                    scale: card2Scale,
                    rotateX: card2RotateX,
                    transformOrigin: "50% 100%",
                  }}
                  className={`z-10 ${CARD_SURFACE_CLASS}`}
                >
                  <ExperienceCardBody entry={EXPERIENCE[1]} index={1} />
                  <motion.span
                    aria-hidden="true"
                    style={{ opacity: card2ShadeOpacity }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] bg-black"
                  />
                </motion.div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
