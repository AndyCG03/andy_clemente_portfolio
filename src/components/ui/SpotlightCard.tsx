"use client";

import { m as motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  /** Spotlight radius in px */
  radius?: number;
};

/**
 * Card with a cursor-following glow on both the surface and the border.
 * Pure CSS gradients driven by motion values — no re-renders on mousemove.
 */
export function SpotlightCard({ children, className = "", radius = 380 }: SpotlightCardProps) {
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  }
  function onLeave() {
    x.set(-1000);
    y.set(-1000);
  }

  const surface = useMotionTemplate`radial-gradient(${radius}px circle at ${x}px ${y}px, rgb(75 226 119 / 0.09), transparent 65%)`;
  const border = useMotionTemplate`radial-gradient(${radius * 0.7}px circle at ${x}px ${y}px, rgb(75 226 119 / 0.55), transparent 60%)`;

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`group relative rounded-2xl bg-ink-800/80 ghost-border ${className}`}
    >
      {/* glowing border (masked to a 1px ring) */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: border,
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: 1,
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: surface }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
