"use client";

import { LazyMotion } from "motion/react";
import type { ReactNode } from "react";

// Animation features (incl. layout animations) load in a separate chunk after hydration,
// keeping them off the critical path.
const loadFeatures = () => import("motion/react").then((mod) => mod.domMax);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
