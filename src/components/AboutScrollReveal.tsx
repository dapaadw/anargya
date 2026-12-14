"use client";

import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { PROFILE } from "@/data/profile";

export function AboutScrollReveal() {
  const trackRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [isSettled, setIsSettled] = useState(false);

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ["start 85%", "end end"],
  });

  const progress = useSpring(rawProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.35,
  });

  useMotionValueEvent(progress, "change", (latest) => {
    const nextSettled = latest >= 0.74;
    setIsSettled((prev) => (prev === nextSettled ? prev : nextSettled));
  });

  // Phase 1 (0.00 -> 0.30): Appear from bottom-center
  const portraitY = useTransform(progress, [0, 0.3], [220, 0]);
  const portraitOpacity = useTransform(progress, [0, 0.16], [0, 1]);
  const portraitScale = useTransform(progress, [0, 0.3, 0.72], [0.92, 0.96, 1]);

  // Phase 2 (0.30 -> 0.72): Flip 0deg -> 180deg while gliding from literal center to left
  const portraitRotateY = useTransform(progress, [0.3, 0.72], [0, 180]);
  const portraitLeft = useTransform(progress, [0.3, 0.72], ["50%", "0%"]);
  const portraitX = useTransform(progress, [0.3, 0.72], ["-50%", "0%"]);

  // Phase 3 (0.58 -> 0.84): Simplified bio appears on right (desktop) / below (mobile)
  const bioOpacity = useTransform(progress, [0.58, 0.84], [0, 1]);
  const bioX = useTransform(progress, [0.58, 0.84], [32, 0]);
  const mobileCardY = useTransform(progress, [0, 0.28, 0.72], [110, 44, 0]);
  const mobileBioY = useTransform(progress, [0.58, 0.84], [24, 0]);

  const flipCardFaces = (
    <>
      {/* Front Face: Swiss Typographic "IT Undergraduate" Card */}
      <div
        style={{
          backfaceVisibility: "hidden",
          backgroundImage:
            "radial-gradient(var(--grid-dot) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-7 lg:p-8 ${
          isSettled ? "hidden" : ""
        }`}
      >
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--fg-subtle)] lg:pb-4">
          <span>01 / PROFILE</span>
          <span>UB &apos;28</span>
        </div>

        <div className="my-auto py-3 lg:py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--fg-subtle)] lg:text-[11px]">
            {PROFILE.name}
          </p>
          <p className="mt-2.5 text-3xl font-semibold leading-[0.98] tracking-[-0.035em] text-[var(--fg)] sm:text-4xl lg:mt-3 lg:text-[2.65rem]">
            IT
            <br />
            <span className="font-editorial italic font-normal">Undergraduate</span>
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-subtle)] lg:pt-4">
          <span>MALANG, ID</span>
          <span>SCROLL ↻</span>
        </div>
      </div>

      {/* Back Face: Full Color */}
      <div
        style={
          isSettled
            ? undefined
            : {
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }
        }
        className="absolute inset-0 overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)]"
      >
        <Image
          src="/images/portrait.jpg"
          alt={PROFILE.name}
          fill
          sizes="(max-width: 1024px) 260px, 370px"
          quality={90}
          loading="eager"
          className="object-cover object-[50%_68%]"
        />
      </div>
    </>
  );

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
        workflows, and DevOps-driven infrastructure.
      </p>

      <p className="font-mono text-xs uppercase tracking-widest text-[var(--fg-muted)]">
        {PROFILE.location} · UB IT &apos;28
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
      className={
        shouldReduceMotion
          ? "relative scroll-mt-24 border-t border-[var(--border)]"
          : "relative h-[190vh] scroll-mt-24 border-t border-[var(--border)] lg:h-[200vh]"
      }
    >
      <div
        className={
          shouldReduceMotion
            ? "py-20 lg:py-16"
            : "sticky top-0 flex min-h-screen items-center pt-20 pb-10 lg:py-16"
        }
      >
        {shouldReduceMotion ? (
          <div className="mx-auto flex w-full max-w-[920px] flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-14">
            <div className="w-full max-w-[360px] shrink-0 lg:w-[clamp(300px,28vw,370px)]">
              <div className="relative aspect-[0.877] w-full overflow-hidden rounded-[24px] border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl">
                <Image
                  src="/images/portrait.jpg"
                  alt={PROFILE.name}
                  fill
                  sizes="(max-width: 1024px) 360px, 370px"
                  quality={90}
                  loading="eager"
                  className="object-cover object-[50%_68%]"
                />
              </div>
            </div>
            <div className="w-full">{bioContent}</div>
          </div>
        ) : (
          <>
            {/* Mobile scroll-scrubbed portrait flip + bio */}
            <div className="mx-auto flex w-full max-w-[440px] flex-col items-center gap-6 lg:hidden">
              <motion.div
                style={{
                  y: mobileCardY,
                  perspective: isSettled ? undefined : "1200px",
                }}
                className="w-[min(68vw,260px)]"
              >
                <motion.div
                  style={{
                    opacity: portraitOpacity,
                    scale: portraitScale,
                    rotateY: isSettled ? 0 : portraitRotateY,
                    transformStyle: isSettled ? undefined : "preserve-3d",
                  }}
                  className="relative aspect-[0.877] w-full rounded-[24px] shadow-2xl"
                >
                  {flipCardFaces}
                </motion.div>
              </motion.div>

              <motion.div
                style={{ opacity: bioOpacity, y: mobileBioY }}
                className="w-full"
              >
                {bioContent}
              </motion.div>
            </div>

            {/* Desktop 3-stage scroll-scrubbed portrait (Bottom Literal Center -> Flip + Slide Left -> Bio Reveal) */}
            <div className="relative mx-auto hidden w-full max-w-[920px] items-center lg:flex lg:min-h-[460px]">
              <motion.div
                style={{
                  left: portraitLeft,
                  x: portraitX,
                  perspective: isSettled ? undefined : "1200px",
                }}
                className="absolute top-1/2 z-10 w-[clamp(300px,28vw,370px)] -translate-y-1/2"
              >
                <motion.div
                  style={{
                    y: portraitY,
                    opacity: portraitOpacity,
                    scale: portraitScale,
                    rotateY: isSettled ? 0 : portraitRotateY,
                    transformStyle: isSettled ? undefined : "preserve-3d",
                  }}
                  className="relative aspect-[0.877] w-full rounded-[24px] shadow-2xl"
                >
                  {flipCardFaces}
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
