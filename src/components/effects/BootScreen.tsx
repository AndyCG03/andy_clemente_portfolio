import cota from "@/assets/cota.json";

/**
 * Brief first-visit loader (~0.6s). Pure CSS: the page is fully rendered underneath,
 * the overlay never intercepts clicks and is hidden on repeat visits (html[data-booted])
 * and for reduced motion — so it costs nothing for SEO or accessibility.
 */
export function BootScreen() {
  return (
    <div className="loaderC" aria-hidden>
      <div>
        <svg viewBox="-1 -1 94 58">
          <path d={cota.mark} stroke="#fff" strokeWidth=".6" fillRule="evenodd" pathLength={1} />
        </svg>
        <span />
      </div>
    </div>
  );
}
