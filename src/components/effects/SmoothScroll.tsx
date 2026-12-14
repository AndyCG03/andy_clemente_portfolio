"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/** Inertial scrolling + smooth in-page anchor navigation (offset for the floating navbar). */
export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={{ lerp: 0.1, anchors: { offset: -80 } }}>
      {children}
    </ReactLenis>
  );
}
