"use client";

import { useState } from "react";
import { m, useReducedMotion } from "motion/react";

// Each family shares control points so the lines can interpolate without a jump.
function trace(i: number, mode: number, bend: number) {
  const t = (i - 11) / 11;
  const crest = [58, 15, 35][mode] + bend;
  const spread = [20, 48, 33][mode];
  const a = 50 - crest + t * spread;
  const b = 50 + crest + t * spread;
  const x = 100 + t * [25, 8, -30][mode];
  return `M 6 50 C 45 ${a} 48 ${a} ${x} 50 S 153 ${b} 194 50`;
}

export function Rhythm({ es }: { es: boolean }) {
  const [mode, setMode] = useState(0);
  const [bend, setBend] = useState(0);
  const reduce = useReducedMotion();
  const label = es ? "Cambiar la onda" : "Change waveform";
  return (
    <button
      type="button"
      className="signatureWave heroIn"
      title={label}
      aria-label={label}
      onClick={() => setMode((mode + 1) % 3)}
      onPointerMove={(event) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        setBend(Math.round(16 * ((event.clientX - rect.left) / rect.width - 0.5)));
      }}
      onPointerLeave={() => setBend(0)}
    >
      <svg viewBox="0 0 200 100" fill="none" stroke="currentColor" aria-hidden>
        {Array.from({ length: 23 }, (_, i) => (
          <m.path key={i} initial={false} strokeWidth=".85"
            animate={{ d: trace(i, mode, reduce ? 0 : bend) }}
            transition={{ duration: reduce ? 0 : 0.52, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>
    </button>
  );
}
