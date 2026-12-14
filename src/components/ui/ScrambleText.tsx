"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const GLYPHS = "!<>-_\\/[]{}—=+*^?#01";

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** ms before the decode starts once visible */
  delay?: number;
  /** total decode duration in ms */
  duration?: number;
  as?: "span" | "h1" | "h2" | "p";
};

/**
 * "Decrypt" effect: characters resolve left-to-right from random glyphs.
 * Renders the final text for SSR / reduced motion / screen readers.
 */
export function ScrambleText({ text, className, delay = 0, duration = 900, as: Tag = "span" }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!inView || reduce) return;
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const resolved = Math.floor(progress * text.length);
      let next = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        next += i < resolved || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      setOutput(next);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    const timeout = setTimeout(() => (frame = requestAnimationFrame(tick)), delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [inView, reduce, text, delay, duration]);

  return (
    <Tag ref={ref as never} className={className} aria-label={text}>
      <span aria-hidden="true">{reduce ? text : output}</span>
    </Tag>
  );
}
