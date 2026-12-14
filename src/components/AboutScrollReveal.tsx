"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { PROFILE } from "@/data/profile";

export function AboutScrollReveal() {
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start 85%", "end end"],
  });

  const progress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  // Phase 1 (0.00 -> 0.30): Appear from bottom-center in grayscale
  const portraitY = useTransform(progress, [0, 0.3], [220, 0]);
  const portraitOpacity = useTransform(progress, [0, 0.16], [0, 1]);
  const portraitScale = useTransform(progress, [0, 0.3, 0.72], [0.76, 0.86, 1]);

  // Phase 2 (0.30 -> 0.72): Flip 0deg -> 180deg while gliding from literal center to left
  const portraitRotateY = useTransform(progress, [0.3, 0.72], [0, 180]);
  const portraitLeft = useTransform(progress, [0.3, 0.72], ["50%", "0%"]);
  const portraitX = useTransform(progress, [0.3, 0.72], ["-50%", "0%"]);

  // Phase 3 (0.58 -> 0.84): Simplified bio appears on right
  const bioOpacity = useTransform(progress, [0.58, 0.84], [0, 1]);
  const bioX = useTransform(progress, [0.58, 0.84], [32, 0]);

  const bioContent = (
    <div className="space-y-6">
      <h2
        className="font-semibold tracking-[-0.03em] text-[var(--fg)]"
        style={{
          fontSize: "clamp(3rem, 5.5vw, 4.75rem)",
          lineHeight: 0.96,
        }}
      >
        Hey!
      </h2>

      <p className="max-w-[34ch] text-xl font-medium leading-snug tracking-[-0.02em] text-[var(--fg)] sm:text-2xl">
        I&apos;m Daffa, an Information Technology student building full-stack web platforms, AI
        workflows, and Debian Linux systems.
      </p>

      <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
        {PROFILE.location} · UB IT &apos;28 · DSA Teaching Assistant
      </p>

      <div className="pt-2">
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 text-sm font-medium text-[var(--fg)]"
        >
          <span>View Resume</span>
          <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] transition-colors">
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-[var(--fg)] transition-transform duration-300 ease-out group-hover:scale-150"
            />
            <span className="relative z-10 font-mono text-xs text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--bg)]">
              ↗
            </span>
          </span>
        </a>
      </div>
    </div>
  );

  return (
    <section
      ref={trackRef}
      id="about-story"
      className="relative scroll-mt-24 border-t border-[var(--border)] lg:h-[200vh]"
    >
      <div className="py-20 lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:py-16">
        {shouldReduceMotion ? (
          <div className="mx-auto flex w-full max-w-[920px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-14">
            <div className="w-full max-w-[360px] shrink-0 lg:w-[clamp(300px,28vw,370px)]">
              <div className="aspect-[0.877] w-full overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl">
                <img
                  src="/images/portrait.jpg"
                  alt={PROFILE.name}
                  className="h-full w-full object-cover object-[50%_68%]"
                />
              </div>
            </div>
            <div className="w-full">{bioContent}</div>
          </div>
        ) : (
          <>
            {/* Mobile static full-color portrait + bio */}
            <div className="grid w-full grid-cols-1 items-center gap-12 lg:hidden">
              <div className="flex justify-center">
                <div className="aspect-[0.877] w-full max-w-[360px] overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl">
                  <img
                    src="/images/portrait.jpg"
                    alt={PROFILE.name}
                    className="h-full w-full object-cover object-[50%_68%]"
                  />
                </div>
              </div>
              <div>{bioContent}</div>
            </div>

            {/* Desktop 3-stage scroll-scrubbed portrait (Bottom Literal Center -> Flip + Slide Left -> Bio Reveal) */}
            <div className="relative mx-auto hidden w-full max-w-[920px] items-center lg:flex lg:min-h-[460px]">
              <motion.div
                style={{
                  left: portraitLeft,
                  x: portraitX,
                  perspective: "1200px",
                }}
                className="absolute top-1/2 z-10 w-[clamp(300px,28vw,370px)] -translate-y-1/2"
              >
                <motion.div
                  style={{
                    y: portraitY,
                    opacity: portraitOpacity,
                    scale: portraitScale,
                    rotateY: portraitRotateY,
                    transformStyle: "preserve-3d",
                  }}
                  className="relative aspect-[0.877] w-full rounded-[24px] shadow-2xl"
                >
                  {/* Front Face: Grayscale */}
                  <div
                    style={{ backfaceVisibility: "hidden" }}
                    className="absolute inset-0 overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]"
                  >
                    <img
                      src="/images/portrait.jpg"
                      alt={`${PROFILE.name} monochrome portrait`}
                      className="h-full w-full object-cover object-[50%_68%] grayscale contrast-[1.08]"
                    />
                  </div>

                  {/* Back Face: Full Color */}
                  <div
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className="absolute inset-0 overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]"
                  >
                    <img
                      src="/images/portrait.jpg"
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-[50%_68%]"
                    />
                  </div>
                </motion.div>
              </motion.div>

              <motion.div
                style={{ opacity: bioOpacity, x: bioX }}
                className="w-full pl-[calc(clamp(300px,28vw,370px)+3.5rem)]"
              >
                {bioContent}
              </motion.div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
