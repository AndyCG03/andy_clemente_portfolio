"use client";
import { useState, useEffect } from "react";
import { TbSun, TbMoon, TbMenu, TbX, TbArrowRight } from "react-icons/tb";
import { useI18n } from "@/i18n/I18nProvider";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import cota from "@/assets/cota.json";
export const SECTION_IDS = [
  "projects",
  "about",
  "experience",
  "stack",
  "contact",
] as const;
export function Navbar({ archive }: { archive: boolean }) {
  const { dict, locale } = useI18n(),
    es = locale === "es";
  const [open, set] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const home = es ? "/es" : "/";
  useEffect(() => {
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  // Full-screen drawer: freeze the page behind it and close it if the layout grows to desktop.
  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const wide = matchMedia("(min-width: 971px)");
    const onWide = () => wide.matches && set(false);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = overflow;
      wide.removeEventListener("change", onWide);
    };
  }, [open]);
  function toggle() {
    const el = document.documentElement;
    el.dataset.theme = el.dataset.theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("cota-theme", el.dataset.theme);
    } catch {}
  }
  return (
    <header className="navC">
      <nav className="wrap">
        <a
          className="signature"
          href={archive ? home : "#top"}
          onClick={() => set(false)}
        >
          <svg viewBox="-1 -1 94 58" width="46" aria-hidden>
            <path d={cota.mark} fill="currentColor" fillRule="evenodd" />
          </svg>
          Andy Clemente
        </a>
        <div className={"links " + (open ? "expanded" : "")} id="site-menu">
          {SECTION_IDS.map((id) => (
            <a
              key={id}
              href={(archive && id !== "projects" ? home : "") + "#" + id}
              aria-current={active === id ? "location" : undefined}
              onClick={() => set(false)}
            >
              {dict.nav[id]}
              <TbArrowRight className="navArrow" aria-hidden />
            </a>
          ))}
        </div>
        <div className="switches">
          <a
            href={
              archive ? (es ? "/projects" : "/es/proyectos") : es ? "/" : "/es"
            }
            hrefLang={es ? "en" : "es"}
            className="langC"
            aria-label={es ? "View in English" : "Ver en español"}
          >
            {es ? "EN" : "ES"}
          </a>
          <button
            onClick={toggle}
            aria-label={es ? "Cambiar tema" : "Toggle theme"}
          >
            <TbSun />
            <TbMoon />
          </button>
          <button
            className="menuC"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => set(!open)}
          >
            {open ? <TbX /> : <TbMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
