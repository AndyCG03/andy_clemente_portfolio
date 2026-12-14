"use client";
import { useEffect, useRef, type CSSProperties } from "react";
import cota from "@/assets/cota.json";

const ECHOES = 12;

/**
 * The hero "cota" drawing: the mark is traced, then filled, while its echoes cascade in.
 * Plays once when it scrolls into view; the pointer nudges it slightly.
 */
export function CotaMark({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.in = "";
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      className={"drawing cotaMark " + className}
      viewBox="0 0 600 460"
      aria-hidden
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--dx", ((e.clientX - r.left) / r.width - 0.5) * 20 + "px");
        e.currentTarget.style.setProperty("--dy", ((e.clientY - r.top) / r.height - 0.5) * 14 + "px");
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty("--dx");
        e.currentTarget.style.removeProperty("--dy");
      }}
    >
      <defs>
        <path id="cotaContour" d={cota.mark} />
        <pattern id="cotaDots" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="16" cy="16" r="1" fill="currentColor" opacity=".34" />
        </pattern>
      </defs>
      <rect width="600" height="460" fill="url(#cotaDots)" />
      <g className="draft">
        <path className="cotaGrid" d="M60 12V448M540 12V448M6 85H594M6 375H594" stroke="currentColor" opacity=".43" pathLength={1} />
        <g className="echoC">
          {Array.from({ length: ECHOES }, (_, i) => (
            <use
              key={i}
              style={{ "--e": ECHOES - i } as CSSProperties}
              transform={"translate(" + (62 + i * 2.9) + " " + (86 - i * 2.5) + ") scale(5.26)"}
              fill="none"
              stroke="currentColor"
              strokeWidth=".14"
              href="#cotaContour"
            />
          ))}
        </g>
        <path
          className="cotaStroke"
          d={cota.mark}
          transform="translate(62 86) scale(5.26)"
          fill="none"
          stroke="currentColor"
          strokeWidth=".35"
          pathLength={1}
        />
        <use className="cotaFill" href="#cotaContour" transform="translate(62 86) scale(5.26)" fill="currentColor" fillRule="evenodd" />
        {[60, 540].flatMap((x) =>
          [85, 375].map((y) => (
            <path
              key={x + "-" + y}
              className="cotaCross"
              transform={"translate(" + x + " " + y + ")"}
              d="M-10 0H10M0 -10V10"
              stroke="currentColor"
              strokeWidth="1.8"
            />
          )),
        )}
      </g>
    </svg>
  );
}
