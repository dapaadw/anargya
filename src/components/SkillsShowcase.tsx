"use client";

import { useState } from "react";
import { SKILL_CARDS } from "@/data/profile";

const MARQUEE_ROWS = [
  {
    direction: "marquee-left",
    duration: "26s",
    items: [
      { label: "Next.js", outlined: false },
      { label: "React.js", outlined: true },
      { label: "TypeScript", outlined: false },
      { label: "Prisma ORM", outlined: true },
      { label: "PostgreSQL", outlined: false },
      { label: "JavaScript", outlined: true },
    ],
  },
  {
    direction: "marquee-right",
    duration: "30s",
    items: [
      { label: "Debian Linux", outlined: true },
      { label: "Docker", outlined: false },
      { label: "Docker Compose", outlined: true },
      { label: "Express.js", outlined: false },
      { label: "Laravel", outlined: true },
      { label: "Vercel", outlined: false },
    ],
  },
  {
    direction: "marquee-left",
    duration: "28s",
    items: [
      { label: "n8n", outlined: false },
      { label: "Pinecone", outlined: true },
      { label: "WhatsApp API", outlined: false },
      { label: "Java", outlined: true },
      { label: "PHP", outlined: false },
      { label: "MySQL & Git", outlined: true },
    ],
  },
] as const;

export function SkillsShowcase() {
  const [mode, setMode] = useState<"marquee" | "grid">("marquee");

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

        {/* Marquee / Grid Toggle */}
        <div
          role="group"
          aria-label="Skills display mode"
          className="inline-flex self-start rounded-full border border-[var(--border-strong)] bg-[var(--surface)] p-1 sm:self-auto"
        >
          <button
            type="button"
            onClick={() => setMode("marquee")}
            aria-pressed={mode === "marquee"}
            className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              mode === "marquee"
                ? "bg-[var(--fg)] text-[var(--bg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            Marquee
          </button>
          <button
            type="button"
            onClick={() => setMode("grid")}
            aria-pressed={mode === "grid"}
            className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
              mode === "grid"
                ? "bg-[var(--fg)] text-[var(--bg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
            }`}
          >
            Grid
          </button>
        </div>
      </div>

      {mode === "marquee" ? (
        <div className="mt-12 space-y-5">
          {MARQUEE_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="marquee-row py-1">
              <div
                className={`marquee-track ${row.direction}`}
                style={{ "--marquee-dur": row.duration } as React.CSSProperties}
              >
                {[0, 1].map((dup) => (
                  <div
                    key={dup}
                    aria-hidden={dup === 1}
                    className="flex shrink-0 items-center gap-6 pr-6"
                  >
                    {row.items.map((item) => (
                      <div key={`${dup}-${item.label}`} className="flex items-center gap-6">
                        <span
                          className={`select-none text-3xl font-bold uppercase tracking-tight sm:text-5xl ${
                            item.outlined ? "text-outline-mono" : "text-[var(--fg)]"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="text-sm text-[var(--fg-subtle)]" aria-hidden="true">
                          ✦
                        </span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {SKILL_CARDS.map((skill) => (
            <div
              key={skill.name}
              className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <span
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] font-mono text-xs font-medium text-[var(--fg)]"
                aria-hidden="true"
              >
                {skill.code}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[var(--fg)]">{skill.name}</p>
                <p className="truncate text-xs text-[var(--fg-muted)]">{skill.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
