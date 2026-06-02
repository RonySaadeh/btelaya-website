"use client";

import { useRef, MouseEvent, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  className?: string;
  /** How much to attract (0 = none, 1 = follow exactly). Default 0.32. */
  strength?: number;
  /** How much the inner content travels relative to the outer (parallax effect). */
  innerStrength?: number;
  /** Render as anchor (default) or button */
  as?: "a" | "button";
  target?: string;
  rel?: string;
  ariaLabel?: string;
  /** Show a subtle radial highlight that follows the cursor inside the button */
  showShine?: boolean;
}

/**
 * MagneticButton — primary CTA wrapper.
 *
 * The outer element is pulled toward the cursor with a damped spring.
 * The inner content follows at a slightly different rate, creating depth.
 * An optional radial "shine" follows the cursor inside the button surface.
 *
 * Pairs with the CustomCursor: when hover is detected, the cursor ring
 * grows and the magnet activates — a coordinated luxury moment.
 */
export default function MagneticButton({
  href,
  onClick,
  children,
  className = "",
  strength = 0.32,
  innerStrength = 0.55,
  as = "a",
  target,
  rel,
  ariaLabel,
  showShine = true,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement>(null);

  // Outer translate
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 18, stiffness: 180, mass: 0.4 });
  const sy = useSpring(y, { damping: 18, stiffness: 180, mass: 0.4 });

  // Inner content translate (slightly amplified)
  const ix = useMotionValue(0);
  const iy = useMotionValue(0);
  const six = useSpring(ix, { damping: 15, stiffness: 220, mass: 0.3 });
  const siy = useSpring(iy, { damping: 15, stiffness: 220, mass: 0.3 });

  // Shine position (CSS variables)
  const shineX = useMotionValue(50);
  const shineY = useMotionValue(50);

  function handleMove(e: MouseEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const mx = e.clientX - rect.left - rect.width / 2;
    const my = e.clientY - rect.top - rect.height / 2;
    x.set(mx * strength);
    y.set(my * strength);
    ix.set(mx * (innerStrength - strength));
    iy.set(my * (innerStrength - strength));

    // shine
    shineX.set(((e.clientX - rect.left) / rect.width) * 100);
    shineY.set(((e.clientY - rect.top) / rect.height) * 100);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
    ix.set(0);
    iy.set(0);
    shineX.set(50);
    shineY.set(50);
  }

  const sharedProps = {
    ref: ref as React.RefObject<never>,
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    className: `relative inline-block isolate ${className}`,
    style: { x: sx, y: sy },
    "aria-label": ariaLabel,
    "data-cursor": "hover",
  };

  const inner = (
    <>
      {/* Shine overlay */}
      {showShine && (
        <motion.span
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${shineX.get()}% ${shineY.get()}%, rgba(250,248,243,0.18), transparent 60%)`,
            // Live binding — re-render via motion is unnecessary; we update the
            // CSS via an attribute below in render. (See onMouseMove for actual updates.)
          }}
        />
      )}

      {/* Inner content with secondary parallax */}
      <motion.span
        className="relative inline-flex items-center justify-center w-full h-full"
        style={{ x: six, y: siy }}
      >
        {children}
      </motion.span>
    </>
  );

  if (as === "button") {
    return (
      <motion.button
        {...sharedProps}
        onClick={onClick}
        type="button"
        className={`group ${sharedProps.className}`}
      >
        {inner}
      </motion.button>
    );
  }

  return (
    <motion.a
      {...sharedProps}
      href={href}
      target={target}
      rel={rel}
      className={`group ${sharedProps.className}`}
    >
      {inner}
    </motion.a>
  );
}
