"use client";
import { useEffect } from "react";

const SELECTOR = [
  "main .blockC > h2",
  "main .blockC > article",
  "main .aboutC > div > *",
  "main .aboutC > svg",
  "main .eduC > *",
  "main .railHead",
  "main .rail > article",
  "main .projectsC .heading",
  "main #contact > *",
  "main .caseRow > *",
  "main .caseShots figure",
  "main .caseAsk > *",
].join(",");

/**
 * Fades sections in as they enter the viewport. Only elements that start below the
 * fold are hidden, so nothing visible on load flickers and crawlers still get the
 * full content in the HTML.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fold = window.innerHeight;
    const items = [...document.querySelectorAll<HTMLElement>(SELECTOR)].filter(
      (el) => el.getBoundingClientRect().top > fold,
    );
    const io = new IntersectionObserver(
      (entries) => {
        let n = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.style.setProperty("--rd", Math.min(n++, 5) * 70 + "ms");
          el.classList.add("rvIn");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    for (const el of items) {
      el.classList.add("rv");
      io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return null;
}
