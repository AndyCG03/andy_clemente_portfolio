"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useI18n } from "@/i18n/I18nProvider";

export function Rail({
  title,
  children,
  pin = false,
}: {
  title: string;
  children: ReactNode;
  pin?: boolean;
}) {
  const { locale } = useI18n();
  const es = locale === "es";
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = track.current,
      box = stage.current,
      inner = panel.current;
    if (!pin || !el || !box || !inner) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function render() {
      frame = 0;
      if (!box || !el || !box.dataset.pin) return;
      el.scrollLeft = Math.max(
        0,
        Math.min(
          el.scrollWidth - el.clientWidth,
          100 - box.getBoundingClientRect().top,
        ),
      );
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function measure() {
      if (!inner || !box || !el) return;
      const distance = el.scrollWidth - el.clientWidth;
      if (
        !reduce.matches &&
        inner.offsetHeight + 116 < window.innerHeight &&
        distance > 0
      ) {
        box.dataset.pin = "yes";
        box.style.height = inner.offsetHeight + distance + "px";
      } else {
        delete box.dataset.pin;
        box.style.height = "";
      }
      scroll();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(inner);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
    };
  }, [pin]);
  function step(dir: number) {
    const el = track.current,
      box = stage.current;
    if (!el || !box) return;
    const target = Math.max(
      0,
      Math.min(
        el.scrollWidth - el.clientWidth,
        el.scrollLeft +
          dir * (el.children[0].getBoundingClientRect().width + 24),
      ),
    );
    if (box.dataset.pin)
      window.scrollTo({
        top: window.scrollY + box.getBoundingClientRect().top - 100 + target,
      });
    else el.scrollTo({ left: target });
  }
  return (
    <div className={pin ? "journey" : "credentials"} ref={stage}>
      <div ref={panel} className="railPanel">
        <div className="railHead">
          <h2 id={pin ? "career" : "certifications"}>{title}</h2>
          <div>
            {[-1, 1].map((n) => (
              <button
                key={n}
                aria-label={
                  title +
                  " · " +
                  (n < 0
                    ? es
                      ? "Anterior"
                      : "Previous"
                    : es
                      ? "Siguiente"
                      : "Next")
                }
                onClick={() => step(n)}
              >
                {n < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>
        <div
          className="rail"
          ref={track}
          role="region"
          aria-label={title}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              step(e.key === "ArrowRight" ? 1 : -1);
            }
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
