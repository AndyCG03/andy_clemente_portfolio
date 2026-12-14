"use client";

import { m as motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Direction the element travels from. */
  from?: "up" | "left" | "right" | "none";
  distance?: number;
  once?: boolean;
  as?: "div" | "li";
};

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/** Fade + slide when the element enters the viewport (transform/opacity only — compositor-friendly). */
export function Reveal({ delay = 0, from = "up", distance = 28, once = true, as = "div", children, ...rest }: RevealProps) {
  const Comp = (as === "li" ? motion.li : motion.div) as typeof motion.div;
  const reduce = useReducedMotion();
  const offset = reduce ? 0 : distance;
  const initial = {
    opacity: 0,
    x: from === "left" ? -offset : from === "right" ? offset : 0,
    y: from === "up" ? offset : 0,
  };

  return (
    <Comp
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
