"use client";

import { useEffect, useRef } from "react";

/**
 * AmbientCanvas — the signature atmospheric layer.
 *
 * Generates a slow, drifting cloud of fine luminous particles across the
 * entire viewport. Particles drift upward with subtle horizontal jitter,
 * gently repel the cursor, and re-wrap at edges. Respects prefers-reduced-motion.
 * Reduces particle count on coarse pointers (touch).
 *
 * Renders as a fixed, pointer-events-none, low-z layer behind content but
 * above section backgrounds.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  base: number; // base opacity
  phase: number; // for sine-driven opacity flicker
};

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const isMobile = window.innerWidth < 720;

    // Particle count tuned for performance.
    const PARTICLE_COUNT = isCoarse || isMobile ? 36 : 90;

    const particles: Particle[] = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let dpr = 1;
    let width = 0;
    let height = 0;
    let lastT = performance.now();

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = width + "px";
      canvas!.style.height = height + "px";
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function spawn(p: Particle) {
      p.x = Math.random() * width;
      p.y = Math.random() * height;
      p.vx = (Math.random() - 0.5) * 0.06;
      p.vy = -Math.random() * 0.18 - 0.04; // upward
      p.r = Math.random() * 2.2 + 0.7;
      p.base = Math.random() * 0.35 + 0.18;
      p.phase = Math.random() * Math.PI * 2;
    }

    function init() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p: Particle = {
          x: 0, y: 0, vx: 0, vy: 0, r: 0, base: 0, phase: 0,
        };
        spawn(p);
        // distribute over the viewport on init
        p.y = Math.random() * height;
        particles.push(p);
      }
    }

    function step(t: number) {
      const dt = Math.min((t - lastT) / 16.667, 2.5); // frames at 60fps
      lastT = t;

      ctx!.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // base motion
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.phase += 0.012 * dt;

        // gentle horizontal drift
        p.vx += Math.sin(p.phase * 0.4) * 0.0008 * dt;
        p.vx *= 0.992;

        // cursor repulsion (very subtle)
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 12000) {
          const dist = Math.sqrt(dist2);
          const force = (110 - dist) / 110;
          if (force > 0) {
            p.x += (dx / (dist + 0.001)) * force * 0.9;
            p.y += (dy / (dist + 0.001)) * force * 0.9;
          }
        }

        // wrap
        if (p.x < -8) p.x = width + 8;
        else if (p.x > width + 8) p.x = -8;
        if (p.y < -8) {
          // respawn at the bottom for the upward drift effect
          p.x = Math.random() * width;
          p.y = height + 6;
          p.vy = -Math.random() * 0.18 - 0.04;
        } else if (p.y > height + 8) {
          p.y = -8;
        }

        // breathing opacity
        const o = p.base * (0.7 + Math.sin(p.phase) * 0.3);

        // glow — warm tan, visible on light AND dark backgrounds
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        const grad = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 8);
        grad.addColorStop(0, `rgba(196, 168, 130, ${o * 1.2})`);
        grad.addColorStop(0.35, `rgba(196, 168, 130, ${o * 0.5})`);
        grad.addColorStop(1, "rgba(196, 168, 130, 0)");
        ctx!.fillStyle = grad;
        ctx!.fill();

        // crisp warm center
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 0.7, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(196, 168, 130, ${Math.min(o * 1.8, 0.85)})`;
        ctx!.fill();
      }

      rafRef.current = requestAnimationFrame(step);
    }

    function onMouse(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function onLeave() {
      mouseX = -9999;
      mouseY = -9999;
    }

    resize();
    init();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouse, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[3]"
      aria-hidden
    />
  );
}
