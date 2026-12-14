"use client";

import { motion, useReducedMotion } from "motion/react";
import { PROFILE } from "@/data/profile";
import { MagneticDotField } from "./MagneticDotField";

export function HeroInteractive() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="about" className="scroll-mt-24 pb-20 pt-28 sm:pb-28 sm:pt-36">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Left: Left-Aligned Swiss Typography */}
        <div className="lg:col-span-7">
          <motion.h1
            {...fadeUp(0)}
            className="font-bold uppercase tracking-[-0.04em] text-[var(--fg)]"
            style={{
              fontSize: "clamp(2.35rem, 5.2vw, 4.6rem)",
              lineHeight: 0.9,
            }}
          >
            {PROFILE.name}
          </motion.h1>

          {/* Hairline + 3-part metadata strip */}
          <motion.div
            {...fadeUp(0.08)}
            className="mt-6 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--fg-muted)] sm:grid-cols-3"
          >
            <p>{PROFILE.headline}</p>
            <p className="sm:text-center">{PROFILE.location}</p>
            <p className="sm:text-right">
              B.CS IT · {PROFILE.expectedGraduation}
            </p>
          </motion.div>

          {/* Editorial bracketed statement */}
          <motion.p
            {...fadeUp(0.16)}
            className="mt-10 max-w-[30ch] font-medium tracking-[-0.02em] text-[var(--fg)]"
            style={{
              fontSize: "clamp(1.28rem, 2.3vw, 1.95rem)",
              lineHeight: 1.28,
            }}
          >
            [Building{" "}
            <span className="font-editorial italic font-normal">full-stack web platforms</span>,{" "}
            <span className="font-editorial italic font-normal">AI workflows</span>, and{" "}
            <span className="font-editorial italic font-normal">Linux systems</span> with clarity
            and precision.]
          </motion.p>

          {/* CTA row */}
          <motion.div
            {...fadeUp(0.24)}
            className="mt-9 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-widest"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-[var(--fg)]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--status-green)" }}
                aria-hidden="true"
              />
              Open to work
            </span>

            <a
              href="/cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[var(--border-strong)] pb-0.5 text-[var(--fg)] transition-opacity hover:opacity-70"
            >
              Resume ↗
            </a>

            <a
              href="#contact"
              className="border-b border-[var(--border-strong)] pb-0.5 text-[var(--fg)] transition-opacity hover:opacity-70"
            >
              Contact
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-[var(--border-strong)] pb-0.5 text-[var(--fg)] transition-opacity hover:opacity-70"
            >
              GitHub ↗
            </a>
          </motion.div>
        </div>

        {/* Right: Frameless Magnetic Dot-Matrix Field */}
        <motion.div {...fadeUp(0.18)} className="lg:col-span-5">
          <MagneticDotField />
        </motion.div>
      </div>
    </section>
  );
}
