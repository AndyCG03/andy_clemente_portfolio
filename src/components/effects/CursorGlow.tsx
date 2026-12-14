"use client";

import { m as motion, useMotionValue, useSpring } from "motion/react";
import { useEffect } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

const SIZE = 900;

/**
 * Soft brand-colored light that trails the cursor (fine pointers only).
 * A fixed-size layer moved with transforms — composited on the GPU, no full-screen repaints.
 */
export function CursorGlow() {
  const enabled = useMediaQuery("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  const x = useSpring(useMotionValue(-SIZE), { stiffness: 120, damping: 25 });
  const y = useSpring(useMotionValue(-SIZE), { stiffness: 120, damping: 25 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX - SIZE / 2);
      y.set(e.clientY - SIZE / 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, x, y]);

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-30 rounded-full will-change-transform"
      style={{
        x,
        y,
        width: SIZE,
        height: SIZE,
        background: "radial-gradient(circle, rgb(75 226 119 / 0.06), transparent 60%)",
      }}
    />
  );
}
