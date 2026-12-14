"use client";

import { motion, type PanInfo, useReducedMotion } from "motion/react";
import { type KeyboardEvent, useState } from "react";
import { EXPERIENCE, type ExperienceItem } from "@/data/profile";

function ExperienceCardBody({
  entry,
  index,
}: {
  entry: ExperienceItem;
  index: number;
}) {
  return (
    <div className="flex h-full flex-col justify-between">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--fg-subtle)]">
          <span>
            {String(index + 1).padStart(2, "0")} · {entry.organization}
          </span>
          <span>{entry.period}</span>
        </div>

        <h3 className="font-editorial mt-3 text-2xl font-medium tracking-tight text-[var(--fg)] sm:text-[1.75rem]">
          {entry.role}
        </h3>

        <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">{entry.location}</p>
      </div>

      <ul className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-5 text-sm leading-relaxed text-[var(--fg-muted)]">
        {entry.highlights.map((bullet) => (
          <li key={bullet} className="flex gap-2.5">
            <span
              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-subtle)]"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceDeck() {
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const total = EXPERIENCE.length;

  function goPrev() {
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }

  function goNext() {
    setActiveIndex((prev) => Math.min(total - 1, prev + 1));
  }

  function handleDragEnd(
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) {
    if (info.offset.x < -50 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 300) {
      goPrev();
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  }

  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-[var(--border)] py-20 md:py-28"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="display-section-title text-[var(--fg)]">Experience</h2>
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-subtle)]">
          ({String(total).padStart(2, "0")}) Roles
        </p>
      </div>

      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Experience"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        className="mt-12 focus-visible:outline-none"
      >
        {/* Centered focus stage with subtle side peek */}
        <div className="relative overflow-x-clip py-6 md:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="relative mx-auto grid w-[88%] max-w-[720px] items-stretch sm:w-[82%] lg:w-full">
            {EXPERIENCE.map((entry, idx) => {
              const offset = idx - activeIndex;
              const isActive = offset === 0;

              return (
                <motion.article
                  key={entry.role}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={{
                    x: `${offset * 98}%`,
                    scale: isActive ? 1 : 0.9,
                    opacity: isActive ? 1 : 0.42,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.01 }
                      : { type: "spring", stiffness: 260, damping: 28 }
                  }
                  drag={isActive ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={isActive ? handleDragEnd : undefined}
                  onClick={() => {
                    if (!isActive) setActiveIndex(idx);
                  }}
                  style={{ zIndex: isActive ? 20 : 10 }}
                  className={`col-start-1 row-start-1 select-none rounded-[24px] border bg-[var(--surface)] p-6 shadow-sm transition-colors dark:shadow-2xl sm:p-8 ${
                    isActive
                      ? "cursor-grab border-[var(--border-strong)] active:cursor-grabbing"
                      : "cursor-pointer border-[var(--border)] hover:opacity-65"
                  }`}
                >
                  <ExperienceCardBody entry={entry} index={idx} />
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Manual Controls */}
        <div className="mt-8 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={goPrev}
            disabled={activeIndex === 0}
            aria-label="Previous experience"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--border-strong)] disabled:hover:bg-[var(--surface)] disabled:hover:text-[var(--fg)]"
          >
            ←
          </button>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose role">
              {EXPERIENCE.map((entry, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={entry.role}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-label={`Show ${entry.role}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      selected
                        ? "w-8 bg-[var(--fg)]"
                        : "w-2 bg-[var(--border-strong)] hover:bg-[var(--fg-muted)]"
                    }`}
                  />
                );
              })}
            </div>
            <span className="font-mono text-xs text-[var(--fg-subtle)]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={activeIndex === total - 1}
            aria-label="Next experience"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] font-mono text-sm text-[var(--fg)] transition-colors hover:border-[var(--fg)] hover:bg-[var(--fg)] hover:text-[var(--bg)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--border-strong)] disabled:hover:bg-[var(--surface)] disabled:hover:text-[var(--fg)]"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
