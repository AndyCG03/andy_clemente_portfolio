"use client";

import { m as motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

/** Each word brightens as the paragraph scrolls through the viewport. */
export function ScrollWords({ text, className = "", highlight = [] }: { text: string; className?: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        const clean = word.replace(/[.,—]/g, "").toLowerCase();
        const accent = highlight.some((h) => clean === h.toLowerCase());
        return (
          <Word key={`${word}-${i}`} progress={scrollYProgress} range={[start, end]} accent={accent}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({ children, progress, range, accent }: { children: string; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span aria-hidden className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={accent ? "text-gradient" : undefined}>
        {children}
      </motion.span>
    </span>
  );
}
