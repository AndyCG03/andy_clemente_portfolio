"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { TbArrowLeft, TbArrowRight } from "react-icons/tb";

export function Rail({
  titleId,
  title,
  children,
  pin = false,
}: {
  titleId?: string;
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
    let current = el.scrollLeft;
    // Sticky offset: under the header when the panel fits, otherwise high enough that
    // its bottom stays on screen (long Spanish copy, short landscape screens).
    let pinTop = 100;
    // Eased follow: the rail glides toward the scroll-driven target instead of
    // jumping 1:1, and the card closest to the reading line is marked active.
    function render() {
      frame = 0;
      if (!box || !el) return;
      const max = el.scrollWidth - el.clientWidth;
      const target = box.dataset.pin
        ? Math.max(0, Math.min(max, pinTop - box.getBoundingClientRect().top))
        : el.scrollLeft;
      if (box.dataset.pin) {
        current += (target - current) * (reduce.matches ? 1 : 0.16);
        if (Math.abs(target - current) < 0.5) current = target;
        el.scrollLeft = current;
      } else current = target;
      box.style.setProperty("--p", max > 0 ? String(current / max) : "0");
      const edge = el.getBoundingClientRect().left + el.clientWidth * 0.35;
      let best: Element | null = null;
      let dist = Infinity;
      for (const card of el.children) {
        const d = Math.abs(card.getBoundingClientRect().left - edge + 40);
        if (d < dist) {
          dist = d;
          best = card;
        }
      }
      for (const card of el.children) card.toggleAttribute("data-active", card === best);
      if (current !== target) frame = requestAnimationFrame(render);
    }
    function scroll() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function measure() {
      if (!inner || !box || !el) return;
      const distance = el.scrollWidth - el.clientWidth;
      const nav = document.querySelector(".navC")?.getBoundingClientRect().height ?? 82;
      pinTop = Math.min(nav + 18, window.innerHeight - inner.offsetHeight - 12);
      if (!reduce.matches && distance > 0 && pinTop > -inner.offsetHeight / 3) {
        box.dataset.pin = "yes";
        box.style.setProperty("--pin-top", pinTop + "px");
        box.dataset.top = String(pinTop);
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
    el.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scroll);
      el.removeEventListener("scroll", scroll);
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
        top: window.scrollY + box.getBoundingClientRect().top - Number(box.dataset.top || 100) + target,
      });
    else el.scrollTo({ left: target });
  }
  return (
    <div className={pin ? "journey" : "credentials"} ref={stage}>
      <div ref={panel} className="railPanel">
        <div className="railHead">
          <h2 id={titleId ?? (pin ? "career" : "certifications")}>{title}</h2>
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
                {n < 0 ? <TbArrowLeft aria-hidden /> : <TbArrowRight aria-hidden />}
              </button>
            ))}
          </div>
        </div>
        {pin && (
          <div className="railProgress" aria-hidden>
            <span />
          </div>
        )}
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
