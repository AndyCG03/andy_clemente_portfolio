"use client";
import { useI18n } from "@/i18n/I18nProvider";
import { profile } from "@/content/profile";
import cota from "@/assets/cota.json";
import { TbArrowDown, TbDownload } from "react-icons/tb";
export function Hero() {
  const { dict, locale } = useI18n(),
    es = locale === "es";
  return (
    <section className="wrap heroC">
      <div>
        <h1>
          Andy <br />
          Clemente
        </h1>
        <div className="rhythm">
          {es ? "Ingeniería con ritmo." : "Engineering with rhythm."}
        </div>
        <p>
          {es
            ? "Diseño y desarrollo aplicaciones, juegos y herramientas de IA."
            : "I design and build apps, games and AI tools."}
        </p>
        <div className="actions">
          <a className="pill" href="#projects">
            {es ? "Ver proyectos" : "View projects"}
            <TbArrowDown />
          </a>
          <a download href={profile.cv}>
            {dict.hero.ctaCv}
            <TbDownload />
          </a>
        </div>
      </div>
      <svg
        className="drawing"
        viewBox="0 0 600 460"
        aria-hidden
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--dx",
            ((e.clientX - r.left) / r.width - 0.5) * 20 + "px",
          );
          e.currentTarget.style.setProperty(
            "--dy",
            ((e.clientY - r.top) / r.height - 0.5) * 14 + "px",
          );
        }}
        onPointerLeave={(e) => {
          e.currentTarget.style.cssText = "";
        }}
      >
        <defs>
          <pattern
            id="dots"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="16" cy="16" r="1" fill="currentColor" opacity=".34" />
          </pattern>
        </defs>
        <rect width="600" height="460" fill="url(#dots)" />
        <g className="draft">
          <g className="echoC">
            {Array.from({ length: 12 }, (_, i) => (
              <path
                key={i}
                transform={
                  "translate(" +
                  (62 + i * 2.9) +
                  " " +
                  (86 - i * 2.5) +
                  ") scale(5.26)"
                }
                fill="none"
                stroke="currentColor"
                strokeWidth=".14"
                d={cota.mark}
              />
            ))}
          </g>
          <path
            d="M60 12V448M540 12V448M6 85H594M6 375H594"
            stroke="currentColor"
            opacity=".43"
          />
          <path
            d={cota.mark}
            transform="translate(62 86) scale(5.26)"
            fill="currentColor"
            fillRule="evenodd"
          />
          {[60, 540].flatMap((x) =>
            [85, 375].map((y) => (
              <path
                key={x + "-" + y}
                transform={"translate(" + x + " " + y + ")"}
                d="M-10 0H10M0 -10V10"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            )),
          )}
        </g>
      </svg>
    </section>
  );
}
