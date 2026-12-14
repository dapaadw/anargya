"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "contact", label: "Contact", href: "/#contact" },
] as const;

export function Header() {
  const pathname = usePathname();
  const [activeId, setActiveId] = useState<string>("about");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const clickLockRef = useRef<{ id: string; until: number } | null>(null);

  const morphTransition = shouldReduceMotion
    ? { duration: 0.01 }
    : { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const };

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setScrolled(scrollY > 48);

      if (pathname.startsWith("/projects")) {
        setActiveId("projects");
        return;
      }

      if (clickLockRef.current && performance.now() < clickLockRef.current.until) {
        return;
      }
      clickLockRef.current = null;

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveId("contact");
        return;
      }

      const triggerY = scrollY + Math.min(260, window.innerHeight * 0.32);
      let currentId = "about";

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const docTop = el.getBoundingClientRect().top + scrollY;
        if (docTop <= triggerY) {
          currentId = item.id;
        }
      }

      setActiveId(currentId);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateNavState);
      }
    };

    const clearLock = () => {
      clickLockRef.current = null;
    };

    updateNavState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    window.addEventListener("wheel", clearLock, { passive: true });
    window.addEventListener("touchstart", clearLock, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("wheel", clearLock);
      window.removeEventListener("touchstart", clearLock);
    };
  }, [pathname]);

  function handleNavClick(id: string) {
    clickLockRef.current = { id, until: performance.now() + 1000 };
    setActiveId(id);
    setMenuOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Full-width top backdrop & bottom hairline that smoothly fades out on scroll */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={morphTransition}
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-16 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md"
      />

      {/* Constant page-aligned wrapper (matches .container-swiss margins, never jumps) */}
      <div className="mx-auto w-full px-[clamp(20px,5vw,56px)]">
        {/* Morphing bar: pure px transitions driven by Framer Motion */}
        <motion.div
          initial={false}
          animate={{
            y: scrolled ? 16 : 0,
            maxWidth: scrolled ? 940 : 1280,
            height: scrolled ? 52 : 64,
            paddingLeft: scrolled ? 20 : 0,
            paddingRight: scrolled ? 20 : 0,
          }}
          transition={morphTransition}
          className="relative z-10 isolate mx-auto flex w-full items-center justify-between gap-4"
        >
          {/* Floating pill surface (always mounted with backdrop-blur-md, zero layer flash) */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{
              opacity: scrolled ? 1 : 0,
              scale: scrolled ? 1 : 0.985,
            }}
            transition={morphTransition}
            className="pointer-events-none absolute inset-0 z-0 rounded-full border border-[var(--border-strong)] bg-[var(--bg)]/85 shadow-lg backdrop-blur-md"
          />
        <Link
          href="/"
          onClick={() => handleNavClick("about")}
          className="relative z-10 font-mono text-sm font-semibold tracking-tight text-[var(--fg)] transition-opacity hover:opacity-75"
        >
          Anargya
        </Link>

        {/* Desktop scrollspy nav */}
        <nav aria-label="Primary" className="relative z-10 hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "text-[var(--fg)]"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.01 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 z-0"
                  >
                    <span
                      className={`block h-full w-full rounded-full border border-[var(--border-strong)] bg-[var(--surface)] transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        scrolled
                          ? "opacity-100 [transform:scale(1)]"
                          : "opacity-0 [transform:scale(0.94)]"
                      }`}
                    />
                  </motion.span>
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="relative z-10 flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 items-center rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-[11px] font-medium uppercase tracking-wider text-[var(--fg)] transition-colors hover:border-[var(--border-strong)] md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
        </motion.div>

        {/* Mobile dropdown */}
        <AnimatePresence initial={false}>
          {menuOpen && (
            <motion.nav
              key="mobile-nav"
              aria-label="Mobile"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -8 }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, height: "auto", y: 0 }
              }
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, y: -8 }
              }
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : {
                      height: { duration: 0.34, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.24, ease: "easeOut" },
                      y: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              className={`mx-auto overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg)]/95 shadow-xl backdrop-blur-md md:hidden ${
                scrolled ? "mt-6 max-w-[940px]" : "mt-2 max-w-[1280px]"
              }`}
            >
              <ul className="flex flex-col gap-2 p-4">
                {NAV_LINKS.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={() => handleNavClick(item.id)}
                      className={`block rounded-lg px-3 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                        activeId === item.id
                          ? "bg-[var(--surface)] text-[var(--fg)]"
                          : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
