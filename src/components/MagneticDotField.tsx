"use client";

import { useEffect, useRef } from "react";

interface Dot {
  ox: number;
  oy: number;
  dx: number;
  dy: number;
  vx: number;
  vy: number;
  energy: number;
  row: number;
  col: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  alpha: number;
}

const GRID_SIZE = 15;

export function MagneticDotField() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots: Dot[] = [];
    const ripples: Ripple[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    function buildGrid() {
      dots = [];
      const pad = Math.min(width, height) * 0.08;
      const spanX = Math.max(width - pad * 2, 1);
      const spanY = Math.max(height - pad * 2, 1);

      for (let r = 0; r < GRID_SIZE; r++) {
        for (let c = 0; c < GRID_SIZE; c++) {
          const ox = pad + (c / (GRID_SIZE - 1)) * spanX;
          const oy = pad + (r / (GRID_SIZE - 1)) * spanY;
          dots.push({
            ox,
            oy,
            dx: 0,
            dy: 0,
            vx: 0,
            vy: 0,
            energy: 0,
            row: r,
            col: c,
          });
        }
      }
    }

    function resize() {
      if (!container || !canvas || !ctx) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildGrid();
      if (reducedMotion) {
        drawStatic();
      }
    }

    function drawStatic() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.classList.contains("dark");
      const rgb = isDark ? "244, 244, 244" : "17, 17, 17";
      ctx.fillStyle = `rgba(${rgb}, ${isDark ? 0.32 : 0.42})`;
      for (const dot of dots) {
        ctx.beginPath();
        ctx.arc(dot.ox, dot.oy, 1.75, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function tick(now: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const rgb = isDark ? "244, 244, 244" : "17, 17, 17";
      const t = now * 0.0012;

      // Update ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 5.5;
        rp.alpha = Math.max(0, 1 - rp.r / rp.maxR);
        if (rp.r >= rp.maxR) {
          ripples.splice(i, 1);
        }
      }

      // Physics step for each dot
      const influenceR = 115;
      const stiffness = 0.08;
      const damping = 0.82;

      for (const dot of dots) {
        // Subtle ambient harmonic drift
        const ambX = Math.sin(t + dot.row * 0.45 + dot.col * 0.25) * 1.4;
        const ambY = Math.cos(t * 0.9 + dot.col * 0.45 + dot.row * 0.2) * 1.4;

        let targetEnergy = 0;

        // Magnetic pointer repulsion
        if (pointer.active) {
          const px = dot.ox + dot.dx - pointer.x;
          const py = dot.oy + dot.dy - pointer.y;
          const dist = Math.hypot(px, py);
          if (dist < influenceR && dist > 0.001) {
            const strength = 1 - dist / influenceR;
            const force = strength * strength * 4.4;
            dot.vx += (px / dist) * force;
            dot.vy += (py / dist) * force;
            targetEnergy = Math.max(targetEnergy, strength);
          }
        }

        // Click ripple wave impulse
        for (const rp of ripples) {
          const rx = dot.ox - rp.x;
          const ry = dot.oy - rp.y;
          const dist = Math.hypot(rx, ry);
          const band = 32;
          const delta = Math.abs(dist - rp.r);
          if (delta < band && dist > 0.001) {
            const wave = (1 - delta / band) * rp.alpha;
            dot.vx += (rx / dist) * wave * 3.2;
            dot.vy += (ry / dist) * wave * 3.2;
            targetEnergy = Math.max(targetEnergy, wave * 0.95);
          }
        }

        // Spring return to home + ambient position
        dot.vx += (ambX - dot.dx) * stiffness;
        dot.vy += (ambY - dot.dy) * stiffness;
        dot.vx *= damping;
        dot.vy *= damping;
        dot.dx += dot.vx;
        dot.dy += dot.vy;
        dot.energy += (targetEnergy - dot.energy) * 0.18;
      }

      // Faint hairline connections between adjacent energized dots
      ctx.lineWidth = 0.75;
      for (let i = 0; i < dots.length; i++) {
        const a = dots[i];
        if (a.energy <= 0.25) continue;

        // Right neighbor
        if (a.col < GRID_SIZE - 1) {
          const b = dots[i + 1];
          if (b.energy > 0.25) {
            const lineAlpha = Math.min(a.energy, b.energy) * 0.42;
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.ox + a.dx, a.oy + a.dy);
            ctx.lineTo(b.ox + b.dx, b.oy + b.dy);
            ctx.stroke();
          }
        }

        // Bottom neighbor
        if (a.row < GRID_SIZE - 1) {
          const c = dots[i + GRID_SIZE];
          if (c.energy > 0.25) {
            const lineAlpha = Math.min(a.energy, c.energy) * 0.42;
            ctx.strokeStyle = `rgba(${rgb}, ${lineAlpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.ox + a.dx, a.oy + a.dy);
            ctx.lineTo(c.ox + c.dx, c.oy + c.dy);
            ctx.stroke();
          }
        }
      }

      // Draw click ripple rings faintly
      for (const rp of ripples) {
        ctx.strokeStyle = `rgba(${rgb}, ${(rp.alpha * 0.16).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw dots
      const baseAlpha = isDark ? 0.26 : 0.36;
      for (const dot of dots) {
        const radius = 1.6 + dot.energy * 1.8;
        const alpha = Math.min(1, baseAlpha + dot.energy * 0.68);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.ox + dot.dx, dot.oy + dot.dy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    }

    function handlePointerMove(event: PointerEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!canvas || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      ripples.push({
        x,
        y,
        r: 0,
        maxR: Math.max(width, height) * 0.9,
        alpha: 1,
      });
    }

    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    if (!reducedMotion) {
      canvas.addEventListener("pointermove", handlePointerMove);
      canvas.addEventListener("pointerleave", handlePointerLeave);
      canvas.addEventListener("pointerdown", handlePointerDown);
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      observer.disconnect();
      canvas.removeEventListener("pointermove", handlePointerMove);
      canvas.removeEventListener("pointerleave", handlePointerLeave);
      canvas.removeEventListener("pointerdown", handlePointerDown);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[440px] overflow-hidden"
      style={{
        maskImage: "radial-gradient(circle at center, black 56%, transparent 98%)",
        WebkitMaskImage: "radial-gradient(circle at center, black 56%, transparent 98%)",
      }}
    >
      <canvas
        ref={canvasRef}
        aria-label="Interactive monochrome magnetic dot-matrix field"
        className="h-full w-full cursor-crosshair touch-none"
      />
    </div>
  );
}
